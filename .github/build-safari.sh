#!/usr/bin/env bash
set -euo pipefail

work_dir="$(mktemp -d)"
bundle_id=io.github.willtheorangeguy.recipeprintredirect
if xcrun --find safari-web-extension-packager >/dev/null 2>&1; then
  packager=safari-web-extension-packager
else
  packager=safari-web-extension-converter
fi

case "$PLATFORM" in
  macos)
    sdk=macosx
    destination="generic/platform=macOS"
    ;;
  ios)
    sdk=iphonesimulator
    destination="generic/platform=iOS Simulator"
    ;;
  *) exit 2 ;;
esac

xcrun "$packager" "$PWD/dist/safari" "--$PLATFORM-only" --project-location "$work_dir" \
  --app-name "Recipe Print Redirect" --bundle-identifier "$bundle_id" --no-open --no-prompt
project="$(find "$work_dir" -name '*.xcodeproj' -print -quit)"
test -n "$project"
scheme="$(xcodebuild -list -json -project "$project" | python3 -c '
import json, sys
schemes = json.load(sys.stdin)["project"]["schemes"]
print(next(scheme for scheme in schemes if "extension" not in scheme.lower()))
')"

xcodebuild -project "$project" -scheme "$scheme" -sdk "$sdk" -destination "$destination" \
  -configuration Debug -derivedDataPath "$work_dir/build" CODE_SIGNING_ALLOWED=NO build

app="$(find "$work_dir/build/Build/Products" -name '*.app' -print -quit)"
test -n "$app"
extension="$(find "$app" -name '*.appex' -print -quit)"
test -n "$extension"
manifest="$(find "$extension" -name manifest.json -print -quit)"
cmp dist/safari/manifest.json "$manifest"

if [[ "$PLATFORM" == ios ]]; then
  device="$(xcrun simctl list devices available -j | python3 -c '
import json, sys
devices = json.load(sys.stdin)["devices"]
print(next(d["udid"] for runtime in reversed(devices)
           if ".iOS-" in runtime for d in devices[runtime] if d["name"].startswith("iPhone")))
')"
  xcrun simctl bootstatus "$device" -b
  xcrun simctl install "$device" "$app"
  xcrun simctl launch "$device" "$bundle_id"
fi

ditto -c -k --keepParent "$app" "dist/safari-$PLATFORM-app.zip"
