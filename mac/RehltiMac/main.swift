import Cocoa
import WebKit

// MARK: - Local Tracker Server Lifecycle Manager

final class ServerManager {
  private var process: Process?
  private(set) var port: Int = 8765
  private(set) var ownsProcess: Bool = false

  func resolveRepoURL() -> URL? {
    let fm = FileManager.default
    var candidates: [String] = []
    if let plistPath = Bundle.main.object(forInfoDictionaryKey: "RehltiRepoPath") as? String, !plistPath.isEmpty {
      candidates.append(plistPath)
    }
    if let envPath = ProcessInfo.processInfo.environment["REHLTI_REPO"], !envPath.isEmpty {
      candidates.append(envPath)
    }
    candidates.append(NSHomeDirectory() + "/Documents/GitHub/CS-Roadmap-Books")

    for c in candidates {
      let url = URL(fileURLWithPath: c, isDirectory: true)
      if fm.fileExists(atPath: url.appendingPathComponent("tracker/server.py").path) {
        return url
      }
    }
    return nil
  }

  private func findPythonExecutable() -> URL? {
    let paths = [
      "/opt/homebrew/bin/python3",
      "/usr/local/bin/python3",
      "/usr/bin/python3",
    ]
    let fm = FileManager.default
    for p in paths where fm.isExecutableFile(atPath: p) {
      return URL(fileURLWithPath: p)
    }
    return nil
  }

  private func isRehltiServerHealthy(port: Int) -> Bool {
    guard let url = URL(string: "http://127.0.0.1:\(port)/api/state") else { return false }
    var req = URLRequest(url: url, timeoutInterval: 1.5)
    req.cachePolicy = .reloadIgnoringLocalAndRemoteCacheData
    let sem = DispatchSemaphore(value: 0)
    var ok = false
    URLSession.shared.dataTask(with: req) { data, resp, _ in
      if let http = resp as? HTTPURLResponse, http.statusCode == 200,
         let data,
         let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
         obj.keys.contains("rev") {
        ok = true
      }
      sem.signal()
    }.resume()
    _ = sem.wait(timeout: .now() + 1.8)
    return ok
  }

  private func pickPort(preferred: Int = 8765) -> Int {
    if isPortBindable(preferred) { return preferred }
    for p in 8766...8790 where isPortBindable(p) { return p }
    return 0
  }

  private func isPortBindable(_ port: Int) -> Bool {
    let fd = socket(AF_INET, SOCK_STREAM, 0)
    guard fd >= 0 else { return false }
    defer { close(fd) }
    var addr = sockaddr_in()
    addr.sin_len = UInt8(MemoryLayout<sockaddr_in>.size)
    addr.sin_family = sa_family_t(AF_INET)
    addr.sin_port = in_port_t(port).bigEndian
    addr.sin_addr = in_addr(s_addr: inet_addr("127.0.0.1"))
    let res = withUnsafePointer(to: &addr) {
      $0.withMemoryRebound(to: sockaddr.self, capacity: 1) {
        Darwin.bind(fd, $0, socklen_t(MemoryLayout<sockaddr_in>.size))
      }
    }
    return res == 0
  }

  func ensureRunning(repoURL: URL, completion: @escaping (Result<Int, Error>) -> Void) {
    DispatchQueue.global(qos: .userInitiated).async {
      if self.isRehltiServerHealthy(port: 8765) {
        self.port = 8765
        self.ownsProcess = false
        DispatchQueue.main.async { completion(.success(8765)) }
        return
      }

      guard let python = self.findPythonExecutable() else {
        DispatchQueue.main.async {
          completion(.failure(NSError(domain: "RehltiMac", code: 1, userInfo: [NSLocalizedDescriptionKey: "Python 3 was not found on this Mac (/opt/homebrew/bin/python3 or /usr/bin/python3)."])))
        }
        return
      }

      let targetPort = self.pickPort(preferred: 8765)
      if targetPort == 0 {
        DispatchQueue.main.async {
          completion(.failure(NSError(domain: "RehltiMac", code: 2, userInfo: [NSLocalizedDescriptionKey: "Could not find an available local port (8765–8790)."])))
        }
        return
      }

      let serverScript = repoURL.appendingPathComponent("tracker/server.py").path
      let logPath = "/tmp/rehlti-mac-server.log"
      FileManager.default.createFile(atPath: logPath, contents: nil)
      let logHandle = FileHandle(forWritingAtPath: logPath)

      let proc = Process()
      proc.executableURL = python
      proc.arguments = [serverScript, String(targetPort)]
      proc.currentDirectoryURL = repoURL
      var env = ProcessInfo.processInfo.environment
      let home = NSHomeDirectory()
      let extraBins = [home + "/.local/bin", "/opt/homebrew/bin", "/usr/local/bin"]
      let oldPath = env["PATH"] ?? "/usr/bin:/bin:/usr/sbin:/sbin"
      env["PATH"] = (extraBins + [oldPath]).joined(separator: ":")
      proc.environment = env
      if let logHandle {
        proc.standardOutput = logHandle
        proc.standardError = logHandle
      } else {
        proc.standardOutput = Pipe()
        proc.standardError = Pipe()
      }

      do {
        try proc.run()
      } catch {
        DispatchQueue.main.async { completion(.failure(error)) }
        return
      }

      self.process = proc
      self.port = targetPort
      self.ownsProcess = true

      let deadline = Date().addingTimeInterval(10.0)
      while Date() < deadline {
        if !proc.isRunning {
          DispatchQueue.main.async {
            completion(.failure(NSError(domain: "RehltiMac", code: 3, userInfo: [NSLocalizedDescriptionKey: "tracker/server.py exited unexpectedly. See /tmp/rehlti-mac-server.log."])))
          }
          return
        }
        if self.isRehltiServerHealthy(port: targetPort) {
          DispatchQueue.main.async { completion(.success(targetPort)) }
          return
        }
        Thread.sleep(forTimeInterval: 0.06)
      }

      DispatchQueue.main.async {
        completion(.failure(NSError(domain: "RehltiMac", code: 4, userInfo: [NSLocalizedDescriptionKey: "Timed out waiting for local study server on port \(targetPort)."])))
      }
    }
  }

  func stopIfOwned() {
    guard ownsProcess, let proc = process, proc.isRunning else { return }
    proc.terminate()
    proc.waitUntilExit()
    process = nil
    ownsProcess = false
  }
}

// MARK: - Main Window Controller & WebKit Delegates

@MainActor
final class RehltiWindowController: NSWindowController, NSWindowDelegate, WKNavigationDelegate, WKUIDelegate, WKDownloadDelegate, WKScriptMessageHandler {
  private let webView: WKWebView
  private let basePort: Int

  init(port: Int) {
    self.basePort = port

    let config = WKWebViewConfiguration()
    config.websiteDataStore = .default()
    config.preferences.setValue(true, forKey: "developerExtrasEnabled")

    let uc = WKUserContentController()
    // Mark native Mac shell and intercept synthetic Blob <a download> exports cleanly.
    let macInitJS = """
      window.__REHLTI_MAC__ = true;
      document.documentElement.classList.add('is-mac');
      document.addEventListener('click', function(ev) {
        var a = ev.target && ev.target.closest ? ev.target.closest('a[download]') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (!href.startsWith('blob:')) return;
        ev.preventDefault();
        var fname = a.getAttribute('download') || 'rehlti-export';
        fetch(href).then(function(r) { return r.arrayBuffer(); }).then(function(buf) {
          var bytes = new Uint8Array(buf);
          var bin = '';
          for (var i = 0; i < bytes.length; i += 0x8000) {
            bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
          }
          window.webkit.messageHandlers.rehltiDownload.postMessage({ filename: fname, data: btoa(bin) });
        }).catch(function() {});
      }, true);
    """
    uc.addUserScript(WKUserScript(source: macInitJS, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    config.userContentController = uc

    let wv = WKWebView(frame: .zero, configuration: config)
    wv.allowsBackForwardNavigationGestures = true
    wv.setValue(false, forKey: "drawsBackground")
    self.webView = wv

    let win = NSWindow(
      contentRect: NSRect(x: 0, y: 0, width: 1440, height: 900),
      styleMask: [.titled, .closable, .miniaturizable, .resizable],
      backing: .buffered,
      defer: false
    )
    win.minSize = NSSize(width: 900, height: 600)
    win.title = "Senior"
    win.isReleasedWhenClosed = false
    win.setFrameAutosaveName("RehltiMainWindow")
    win.center()
    if !win.setFrameUsingName("RehltiMainWindow") {
      win.center()
    }

    super.init(window: win)

    uc.add(self, name: "rehltiDownload")
    win.delegate = self
    wv.navigationDelegate = self
    wv.uiDelegate = self
    win.contentView = wv

    loadApp()
  }

  required init?(coder: NSCoder) { fatalError("init(coder:) not implemented") }

  func loadApp(hard: Bool = false) {
    guard let url = URL(string: "http://localhost:\(basePort)/app/") else { return }
    let policy: URLRequest.CachePolicy = hard
      ? .reloadIgnoringLocalAndRemoteCacheData
      : .reloadIgnoringLocalCacheData
    webView.load(URLRequest(url: url, cachePolicy: policy))
  }

  func reload() { webView.reload() }
  func hardReload() { webView.reloadFromOrigin() }
  func zoomIn() { webView.pageZoom = min(2.0, webView.pageZoom + 0.1) }
  func zoomOut() { webView.pageZoom = max(0.6, webView.pageZoom - 0.1) }
  func zoomReset() { webView.pageZoom = 1.0 }
  func openDevTools() {
    // Triggers Web Inspector when developerExtrasEnabled is set
    if let insp = webView.value(forKey: "_inspector") as? NSObject {
      insp.perform(Selector(("show")))
    }
  }

  // MARK: Blob Download Bridge
  func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
    guard message.name == "rehltiDownload",
          let body = message.body as? [String: Any],
          let filename = body["filename"] as? String,
          let b64 = body["data"] as? String,
          let data = Data(base64Encoded: b64),
          let win = window else { return }

    let panel = NSSavePanel()
    panel.nameFieldStringValue = filename
    panel.directoryURL = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask).first
    panel.beginSheetModal(for: win) { resp in
      guard resp == .OK, let dest = panel.url else { return }
      try? data.write(to: dest)
    }
  }

  // MARK: Navigation Policy & External Links
  private func isLocalAppURL(_ url: URL) -> Bool {
    guard let host = url.host?.lowercased() else { return false }
    return host == "localhost" || host == "127.0.0.1"
  }

  func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
    if navigationAction.shouldPerformDownload {
      decisionHandler(.download)
      return
    }
    if let url = navigationAction.request.url {
      let host = url.host?.lowercased() ?? ""
      let isSubframe = (navigationAction.targetFrame?.isMainFrame == false)
      let isEmbedHost = host == "youtube-nocookie.com" || host.hasSuffix(".youtube-nocookie.com")
        || host == "youtube.com" || host.hasSuffix(".youtube.com")
        || host == "googlevideo.com" || host.hasSuffix(".googlevideo.com")
        || host == "ytimg.com" || host.hasSuffix(".ytimg.com")
      if isSubframe && isEmbedHost {
        decisionHandler(.allow)
        return
      }
      if navigationAction.targetFrame == nil {
        if isLocalAppURL(url) {
          webView.load(URLRequest(url: url))
        } else {
          NSWorkspace.shared.open(url)
        }
        decisionHandler(.cancel)
        return
      }
      if !isLocalAppURL(url) && ["http", "https", "mailto"].contains(url.scheme?.lowercased() ?? "") {
        NSWorkspace.shared.open(url)
        decisionHandler(.cancel)
        return
      }
    }
    decisionHandler(.allow)
  }

  func webView(_ webView: WKWebView, decidePolicyFor navigationResponse: WKNavigationResponse, decisionHandler: @escaping (WKNavigationResponsePolicy) -> Void) {
    if !navigationResponse.canShowMIMEType {
      decisionHandler(.download)
    } else {
      decisionHandler(.allow)
    }
  }

  func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
    if let url = navigationAction.request.url {
      if isLocalAppURL(url) {
        webView.load(URLRequest(url: url))
      } else {
        NSWorkspace.shared.open(url)
      }
    }
    return nil
  }

  // MARK: WKDownloadDelegate
  func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) {
    download.delegate = self
  }
  func webView(_ webView: WKWebView, navigationResponse: WKNavigationResponse, didBecome download: WKDownload) {
    download.delegate = self
  }

  func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String, completionHandler: @escaping (URL?) -> Void) {
    guard let win = window else {
      completionHandler(nil)
      return
    }
    let panel = NSSavePanel()
    panel.nameFieldStringValue = suggestedFilename
    panel.directoryURL = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask).first
    panel.beginSheetModal(for: win) { resp in
      if resp == .OK, let dest = panel.url {
        try? FileManager.default.removeItem(at: dest)
        completionHandler(dest)
      } else {
        completionHandler(nil)
      }
    }
  }

  // MARK: JS Dialogs & File Upload
  func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
    let alert = NSAlert()
    alert.messageText = "Senior"
    alert.informativeText = message
    alert.addButton(withTitle: "OK")
    if let win = window {
      alert.beginSheetModal(for: win) { _ in completionHandler() }
    } else {
      alert.runModal()
      completionHandler()
    }
  }

  func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
    let alert = NSAlert()
    alert.messageText = "Confirm"
    alert.informativeText = message
    alert.addButton(withTitle: "OK")
    alert.addButton(withTitle: "Cancel")
    if let win = window {
      alert.beginSheetModal(for: win) { resp in completionHandler(resp == .alertFirstButtonReturn) }
    } else {
      completionHandler(alert.runModal() == .alertFirstButtonReturn)
    }
  }

  func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
    let alert = NSAlert()
    alert.messageText = "Senior"
    alert.informativeText = prompt
    let field = NSTextField(frame: NSRect(x: 0, y: 0, width: 280, height: 24))
    field.stringValue = defaultText ?? ""
    alert.accessoryView = field
    alert.addButton(withTitle: "OK")
    alert.addButton(withTitle: "Cancel")
    if let win = window {
      alert.beginSheetModal(for: win) { resp in
        completionHandler(resp == .alertFirstButtonReturn ? field.stringValue : nil)
      }
    } else {
      completionHandler(alert.runModal() == .alertFirstButtonReturn ? field.stringValue : nil)
    }
  }

  func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) {
    let panel = NSOpenPanel()
    panel.allowsMultipleSelection = parameters.allowsMultipleSelection
    panel.canChooseDirectories = false
    panel.canChooseFiles = true
    if let win = window {
      panel.beginSheetModal(for: win) { resp in completionHandler(resp == .OK ? panel.urls : nil) }
    } else {
      completionHandler(panel.runModal() == .OK ? panel.urls : nil)
    }
  }

  func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin, initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType, decisionHandler: @escaping (WKPermissionDecision) -> Void) {
    if isLocalAppURL(URL(string: "http://\(origin.host)") ?? URL(string: "http://invalid")!) {
      decisionHandler(.grant)
    } else {
      decisionHandler(.prompt)
    }
  }
}

// MARK: - Application Delegate & Cocoa Menu Bar

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate {
  private let server = ServerManager()
  private var controller: RehltiWindowController?

  func applicationDidFinishLaunching(_ notification: Notification) {
    buildMenuBar()

    guard let repoURL = server.resolveRepoURL() ?? pickRepoInteractively() else {
      NSApp.terminate(nil)
      return
    }

    server.ensureRunning(repoURL: repoURL) { [weak self] result in
      guard let self else { return }
      switch result {
      case .success(let port):
        let wc = RehltiWindowController(port: port)
        self.controller = wc
        wc.showWindow(nil)
        NSApp.activate(ignoringOtherApps: true)
      case .failure(let err):
        let alert = NSAlert()
        alert.alertStyle = .critical
        alert.messageText = "Could not start Senior"
        alert.informativeText = err.localizedDescription
        alert.addButton(withTitle: "Quit")
        alert.runModal()
        NSApp.terminate(nil)
      }
    }
  }

  func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
    if !flag {
      controller?.showWindow(nil)
    }
    return true
  }

  func applicationWillTerminate(_ notification: Notification) {
    server.stopIfOwned()
  }

  private func pickRepoInteractively() -> URL? {
    let panel = NSOpenPanel()
    panel.message = "Select your CS-Roadmap-Books folder"
    panel.canChooseFiles = false
    panel.canChooseDirectories = true
    panel.allowsMultipleSelection = false
    guard panel.runModal() == .OK, let url = panel.url else { return nil }
    guard FileManager.default.fileExists(atPath: url.appendingPathComponent("tracker/server.py").path) else { return nil }
    return url
  }

  @objc private func actReload(_ sender: Any?) { controller?.reload() }
  @objc private func actHardReload(_ sender: Any?) { controller?.hardReload() }
  @objc private func actZoomIn(_ sender: Any?) { controller?.zoomIn() }
  @objc private func actZoomOut(_ sender: Any?) { controller?.zoomOut() }
  @objc private func actZoomReset(_ sender: Any?) { controller?.zoomReset() }
  @objc private func actInspector(_ sender: Any?) { controller?.openDevTools() }

  private func buildMenuBar() {
    let main = NSMenu()

    // App Menu
    let appItem = NSMenuItem()
    main.addItem(appItem)
    let appMenu = NSMenu()
    appItem.submenu = appMenu
    appMenu.addItem(withTitle: "About Senior", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
    appMenu.addItem(.separator())
    appMenu.addItem(withTitle: "Hide Senior", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
    let hideOthers = appMenu.addItem(withTitle: "Hide Others", action: #selector(NSApplication.hideOtherApplications(_:)), keyEquivalent: "h")
    hideOthers.keyEquivalentModifierMask = [.command, .option]
    appMenu.addItem(withTitle: "Show All", action: #selector(NSApplication.unhideAllApplications(_:)), keyEquivalent: "")
    appMenu.addItem(.separator())
    appMenu.addItem(withTitle: "Quit Senior", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")

    // Edit Menu (enables Cmd+C/V/X/A/Z in WebKit inputs)
    let editItem = NSMenuItem()
    main.addItem(editItem)
    let editMenu = NSMenu(title: "Edit")
    editItem.submenu = editMenu
    editMenu.addItem(withTitle: "Undo", action: Selector(("undo:")), keyEquivalent: "z")
    let redo = editMenu.addItem(withTitle: "Redo", action: Selector(("redo:")), keyEquivalent: "Z")
    redo.keyEquivalentModifierMask = [.command, .shift]
    editMenu.addItem(.separator())
    editMenu.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
    editMenu.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
    editMenu.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
    editMenu.addItem(withTitle: "Delete", action: #selector(NSText.delete(_:)), keyEquivalent: "")
    editMenu.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")

    // View Menu
    let viewItem = NSMenuItem()
    main.addItem(viewItem)
    let viewMenu = NSMenu(title: "View")
    viewItem.submenu = viewMenu
    viewMenu.addItem(withTitle: "Reload", action: #selector(actReload(_:)), keyEquivalent: "r")
    let hard = viewMenu.addItem(withTitle: "Force Reload", action: #selector(actHardReload(_:)), keyEquivalent: "R")
    hard.keyEquivalentModifierMask = [.command, .shift]
    viewMenu.addItem(.separator())
    viewMenu.addItem(withTitle: "Actual Size", action: #selector(actZoomReset(_:)), keyEquivalent: "0")
    viewMenu.addItem(withTitle: "Zoom In", action: #selector(actZoomIn(_:)), keyEquivalent: "=")
    viewMenu.addItem(withTitle: "Zoom Out", action: #selector(actZoomOut(_:)), keyEquivalent: "-")
    viewMenu.addItem(.separator())
    let insp = viewMenu.addItem(withTitle: "Developer Inspector", action: #selector(actInspector(_:)), keyEquivalent: "i")
    insp.keyEquivalentModifierMask = [.command, .option]
    let fs = viewMenu.addItem(withTitle: "Toggle Full Screen", action: #selector(NSWindow.toggleFullScreen(_:)), keyEquivalent: "f")
    fs.keyEquivalentModifierMask = [.command, .control]

    // Window Menu
    let winItem = NSMenuItem()
    main.addItem(winItem)
    let winMenu = NSMenu(title: "Window")
    winItem.submenu = winMenu
    winMenu.addItem(withTitle: "Minimize", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
    winMenu.addItem(withTitle: "Zoom", action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
    winMenu.addItem(withTitle: "Close Window", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")

    NSApp.mainMenu = main
    NSApp.windowsMenu = winMenu
  }
}

MainActor.assumeIsolated {
  let app = NSApplication.shared
  app.setActivationPolicy(.regular)
  let delegate = AppDelegate()
  app.delegate = delegate
  app.run()
}
