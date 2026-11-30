# Public release

## Listing summary
Automatically opens the publisher’s print view when you visit a supported recipe.

## Listing description
Follow a recipe link and go straight to the publisher’s printable ingredients and instructions. Works with compatible WP Recipe Maker and Tasty Recipes pages. Detection starts automatically, and you can pause it on a site or everywhere. Detection runs locally.

## Reviewer notes
Load the extension, grant browser-required website access, and leave detection on. Follow the pancake link in the getting-started guide and confirm it resolves to the publisher’s print view. Website access permits local detection. Active-tab access identifies the site when the popup is opened. The detector runs as a content script, and local storage records pauses.

## Submission

1. Run the checks in [Testing](docs/testing.md) on Chrome, Microsoft Edge, Firefox, macOS Safari, and an iPhone. Capture the permission popup and a successful redirect for store screenshots. Use the generated icons in the packages.
2. Use the public raw-file or rendered URL for `PRIVACY.md` in the store forms. Upload `dist/chrome.zip` to the Chrome Web Store, `dist/edge.zip` to Microsoft Partner Center for Microsoft Edge Add-ons, and `dist/firefox.zip` to Firefox Add-ons. Submit the source and Python build command if the reviewer requests them.
3. Create an App Store Connect record for macOS and iOS. Upload `dist/safari.zip` using Safari Web Extension Packager, test through TestFlight, and submit the tested build for review.

[Chrome publishing](https://developer.chrome.com/docs/webstore/publish) · [Microsoft Edge submission](https://learn.microsoft.com/en-us/microsoft-edge/extensions/publish/publish-extension) · [Firefox submission](https://www.extensionworkshop.com/documentation/publish/submitting-an-add-on/) · [Safari packaging](https://developer.apple.com/documentation/safariservices/packaging-and-distributing-safari-web-extensions-with-app-store-connect)
