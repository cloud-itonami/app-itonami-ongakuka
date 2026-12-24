#!/bin/sh
# Build the Android APK for this classification-series app, for arm64 devices and x86_64 PCs:
# a debug APK, or with --release the unsigned release APK (signed on the release host, never here).
# Requires: Android SDK + NDK 27, JDK 21, Rust targets aarch64-linux-android and x86_64-linux-android.
set -eu
mode=debug; apk_name=app-universal-debug.apk
if [ "${1:-}" = "--release" ]; then mode=release; apk_name=app-universal-release-unsigned.apk; fi
root=$(cd "$(dirname "$0")/.." && pwd)
: "${ANDROID_HOME:=$HOME/Library/Android/sdk}"
if [ -z "${NDK_HOME:-}" ]; then NDK_HOME=$(ls -d "$ANDROID_HOME"/ndk/* | sort | tail -1); fi
export ANDROID_HOME NDK_HOME
cd "$root"
test -x node_modules/.bin/tauri || npm ci
npm run build
if [ ! -d "$root/src-tauri/gen/android" ]; then
  node_modules/.bin/tauri android init --ci
fi
# AGP packages incrementally into the old APK and keeps the space of replaced entries; start from none.
rm -rf "$root/src-tauri/gen/android/app/build/outputs/apk" "$root/src-tauri/gen/android/app/build/intermediates/apk"
# Both targets: an APK with arm64 code only does not start on an x86_64 PC (AWAI-4687).
if [ "$mode" = release ]; then set --; else set -- --debug; fi
node_modules/.bin/tauri android build "$@" --apk --target aarch64 --target x86_64 --ci
apk="$root/src-tauri/gen/android/app/build/outputs/apk/universal/$mode/$apk_name"
test -f "$apk"
shasum -a 256 "$apk"
