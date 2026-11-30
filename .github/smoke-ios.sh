#!/usr/bin/env bash
set -euo pipefail

work_dir="$(mktemp -d)"
ditto -x -k dist/safari-ios-app.zip "$work_dir"
app="$(find "$work_dir" -name '*.app' -print -quit)"
bundle_id="$(/usr/libexec/PlistBuddy -c 'Print CFBundleIdentifier' "$app/Info.plist")"
device="$(xcrun simctl list devices available -j | python3 -c '
import json, sys
devices = json.load(sys.stdin)["devices"]
print(next(d["udid"] for runtime in reversed(devices)
         if ".iOS-" in runtime for d in devices[runtime] if d["name"].startswith("iPhone")))
')"
xcrun simctl bootstatus "$device" -b
xcrun simctl install "$device" "$app"
xcrun simctl get_app_container "$device" "$bundle_id" app
