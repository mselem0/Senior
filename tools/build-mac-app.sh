#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MAC_DIR="$REPO_ROOT/mac"
SRC_MAIN="$MAC_DIR/RehltiMac/main.swift"
SRC_ICON="$MAC_DIR/RehltiMac/generate_icon.swift"
PLIST_TMPL="$MAC_DIR/Info.plist.template"

if [[ "${1:-}" == "--build-web" || ! -f "$REPO_ROOT/app/dist/index.html" ]]; then
  echo "Building frontend bundle..."
  npm --prefix "$REPO_ROOT/app" run build
fi

INSTALL_DIR="/Applications"
if [[ ! -w "$INSTALL_DIR" ]]; then
  INSTALL_DIR="$HOME/Applications"
  mkdir -p "$INSTALL_DIR"
fi
APP_BUNDLE="$INSTALL_DIR/Senior.app"

ARCH="$(uname -m)"
TARGET="${ARCH}-apple-macosx13.0"

TMP_WORK="$(mktemp -d "${TMPDIR:-/tmp}/rehlti-mac.XXXXXX")"
trap 'rm -rf "$TMP_WORK"' EXIT

STAGE_APP="$TMP_WORK/Senior.app"
mkdir -p "$STAGE_APP/Contents/MacOS" "$STAGE_APP/Contents/Resources"

echo "Generating macOS AppIcon..."
ICONSET="$TMP_WORK/AppIcon.iconset"
swift "$SRC_ICON" "$ICONSET" "$REPO_ROOT/app/public"
iconutil -c icns "$ICONSET" -o "$STAGE_APP/Contents/Resources/AppIcon.icns"

echo "Compiling Senior ($TARGET)..."
swiftc -O -target "$TARGET" -framework Cocoa -framework WebKit "$SRC_MAIN" -o "$STAGE_APP/Contents/MacOS/Senior"

echo "Writing Info.plist..."
REPO_ESC="${REPO_ROOT//&/\\&}"
sed "s|__REPO_PATH__|$REPO_ESC|g" "$PLIST_TMPL" > "$STAGE_APP/Contents/Info.plist"
plutil -lint "$STAGE_APP/Contents/Info.plist" >/dev/null

echo "Signing $APP_BUNDLE..."
codesign --force --deep --sign - "$STAGE_APP"
codesign --verify --deep --strict "$STAGE_APP"

rm -rf "$APP_BUNDLE"
mv "$STAGE_APP" "$APP_BUNDLE"

echo "Installed: $APP_BUNDLE"
