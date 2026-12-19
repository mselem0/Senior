import Cocoa
import Foundation

// Renders the Senior macOS squircle iconset: Nile-teal card with a graduation cap over </> code brackets.
guard CommandLine.arguments.count >= 2 else {
  fputs("Usage: generate_icon <iconset-dir> [web-dir]\n", stderr)
  exit(1)
}

let outDir = URL(fileURLWithPath: CommandLine.arguments[1], isDirectory: true)
try FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)

func rgb(_ r: CGFloat, _ g: CGFloat, _ b: CGFloat, _ a: CGFloat = 1) -> CGColor {
  NSColor(calibratedRed: r / 255, green: g / 255, blue: b / 255, alpha: a).cgColor
}

func renderIcon(px: Int, fullBleed: Bool = false) -> Data? {
  let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil, pixelsWide: px, pixelsHigh: px, bitsPerSample: 8, samplesPerPixel: 4,
    hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0
  )!
  rep.size = NSSize(width: px, height: px)
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  guard let ctx = NSGraphicsContext.current?.cgContext else {
    NSGraphicsContext.restoreGraphicsState()
    return nil
  }
  let space = CGColorSpaceCreateDeviceRGB()
  let s = CGFloat(px)
  let inset = fullBleed ? 0 : s * 0.082
  let card = CGRect(x: inset, y: inset, width: s - inset * 2, height: s - inset * 2)
  let corner = fullBleed ? 0 : card.width * 0.225
  let cardPath = CGPath(roundedRect: card, cornerWidth: corner, cornerHeight: corner, transform: nil)

  // Soft drop shadow under the card (skipped for full-bleed web icons).
  if !fullBleed {
    ctx.saveGState()
    ctx.setShadow(offset: CGSize(width: 0, height: -s * 0.018), blur: s * 0.04, color: NSColor(calibratedWhite: 0, alpha: 0.35).cgColor)
    ctx.addPath(cardPath)
    ctx.setFillColor(rgb(15, 20, 32))
    ctx.fillPath()
    ctx.restoreGState()
  }

  // Deep Nile-teal background gradient.
  ctx.saveGState()
  ctx.addPath(cardPath)
  ctx.clip()
  if let bg = CGGradient(colorsSpace: space, colors: [rgb(18, 74, 84), rgb(5, 28, 38)] as CFArray, locations: [0, 1]) {
    ctx.drawLinearGradient(bg, start: CGPoint(x: card.midX, y: card.maxY), end: CGPoint(x: card.midX, y: card.minY), options: [])
  }
  if let sheen = CGGradient(colorsSpace: space, colors: [rgb(255, 255, 255, 0.10), rgb(255, 255, 255, 0)] as CFArray, locations: [0, 1]) {
    ctx.drawLinearGradient(sheen, start: CGPoint(x: card.midX, y: card.maxY), end: CGPoint(x: card.midX, y: card.midY), options: [])
  }

  let area = card.insetBy(dx: card.width * 0.19, dy: card.height * 0.19)
  let w = area.width
  let cx = area.midX

  // Graduation cap (the student) in gold.
  let capY = area.maxY - w * 0.17
  let hw = w * 0.46, hh = w * 0.18
  let band = CGMutablePath()
  band.move(to: CGPoint(x: cx - hw * 0.52, y: capY - hh * 0.5))
  band.addLine(to: CGPoint(x: cx - hw * 0.52, y: capY - hh * 1.45))
  band.addQuadCurve(to: CGPoint(x: cx + hw * 0.52, y: capY - hh * 1.45), control: CGPoint(x: cx, y: capY - hh * 2.2))
  band.addLine(to: CGPoint(x: cx + hw * 0.52, y: capY - hh * 0.5))
  band.closeSubpath()
  ctx.addPath(band)
  ctx.setFillColor(rgb(196, 140, 40))
  ctx.fillPath()
  let board = CGMutablePath()
  board.move(to: CGPoint(x: cx - hw, y: capY))
  board.addLine(to: CGPoint(x: cx, y: capY + hh))
  board.addLine(to: CGPoint(x: cx + hw, y: capY))
  board.addLine(to: CGPoint(x: cx, y: capY - hh))
  board.closeSubpath()
  ctx.saveGState()
  ctx.addPath(board)
  ctx.clip()
  if let g = CGGradient(colorsSpace: space, colors: [rgb(255, 226, 120), rgb(240, 175, 55)] as CFArray, locations: [0, 1]) {
    ctx.drawLinearGradient(g, start: CGPoint(x: cx, y: capY + hh), end: CGPoint(x: cx, y: capY - hh), options: [])
  }
  ctx.restoreGState()
  // Tassel.
  ctx.setStrokeColor(rgb(255, 214, 102))
  ctx.setLineWidth(max(1, s * 0.012))
  ctx.setLineCap(.round)
  ctx.move(to: CGPoint(x: cx + hw * 0.78, y: capY - hh * 0.1))
  ctx.addLine(to: CGPoint(x: cx + hw * 0.78, y: capY - hh * 1.7))
  ctx.strokePath()
  ctx.setFillColor(rgb(255, 214, 102))
  let tr = w * 0.028
  ctx.fillEllipse(in: CGRect(x: cx + hw * 0.78 - tr, y: capY - hh * 1.7 - tr * 1.6, width: tr * 2, height: tr * 2.6))

  // Code brackets </> (the engineer).
  let by = area.minY + w * 0.25
  ctx.setLineCap(.round)
  ctx.setLineJoin(.round)
  ctx.setLineWidth(max(2, s * 0.062))
  ctx.setStrokeColor(rgb(255, 255, 255))
  ctx.move(to: CGPoint(x: cx - w * 0.20, y: by + w * 0.18))
  ctx.addLine(to: CGPoint(x: cx - w * 0.42, y: by))
  ctx.addLine(to: CGPoint(x: cx - w * 0.20, y: by - w * 0.18))
  ctx.move(to: CGPoint(x: cx + w * 0.20, y: by + w * 0.18))
  ctx.addLine(to: CGPoint(x: cx + w * 0.42, y: by))
  ctx.addLine(to: CGPoint(x: cx + w * 0.20, y: by - w * 0.18))
  ctx.strokePath()
  ctx.setStrokeColor(rgb(94, 234, 212))
  ctx.move(to: CGPoint(x: cx + w * 0.075, y: by + w * 0.15))
  ctx.addLine(to: CGPoint(x: cx - w * 0.075, y: by - w * 0.21))
  ctx.strokePath()
  ctx.restoreGState()

  // Fine rim light.
  ctx.addPath(cardPath)
  ctx.setStrokeColor(rgb(255, 255, 255, 0.10))
  ctx.setLineWidth(max(1, s * 0.008))
  ctx.strokePath()

  NSGraphicsContext.restoreGraphicsState()
  return rep.representation(using: .png, properties: [:])
}

let specs: [(String, Int)] = [
  ("icon_16x16.png", 16), ("icon_16x16@2x.png", 32),
  ("icon_32x32.png", 32), ("icon_32x32@2x.png", 64),
  ("icon_128x128.png", 128), ("icon_128x128@2x.png", 256),
  ("icon_256x256.png", 256), ("icon_256x256@2x.png", 512),
  ("icon_512x512.png", 512), ("icon_512x512@2x.png", 1024),
]
for (name, px) in specs {
  guard let data = renderIcon(px: px) else { fputs("Failed to render \(name)\n", stderr); exit(1) }
  try data.write(to: outDir.appendingPathComponent(name))
}

// Optional: PWA / web icons (full-bleed so the OS applies its own mask).
if CommandLine.arguments.count >= 3 {
  let webDir = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
  for (name, px, bleed) in [("icon-180.png", 180, true), ("icon-192.png", 192, true), ("icon-512.png", 512, true), ("icon-maskable-512.png", 512, true)] {
    guard let data = renderIcon(px: px, fullBleed: bleed) else { exit(1) }
    try data.write(to: webDir.appendingPathComponent(name))
  }
}
