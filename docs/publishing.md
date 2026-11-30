# Publishing

Build from the source revision you intend to submit. The GitHub `v0.1.0` assets predate the change that enables detection by default.

```bash
python build.py
```

| Store | Upload | Submission guide |
| --- | --- | --- |
| Chrome Web Store | `dist/chrome.zip` | [Chrome publishing](https://developer.chrome.com/docs/webstore/publish) |
| Firefox Add-ons | `dist/firefox.zip` | [Mozilla submission](https://extensionworkshop.com/documentation/publish/submitting-an-add-on/) |
| Safari on macOS and iOS | `dist/safari.zip` | [Apple packaging](https://developer.apple.com/documentation/safariservices/packaging-and-distributing-safari-web-extensions-with-app-store-connect) |

In App Store Connect, create a record for both macOS and iOS. Upload through **Users and Access → Xcode Cloud → Safari Web Extension Packager**. Use TestFlight to test the packaged builds before review.

Use the project’s release notes for listing copy and the public privacy policy for store forms. Give reviewers the Nora Cooks test link and disclose that website access enables local recipe detection. [Listing copy and reviewer notes](https://github.com/willtheorangeguy/recipe-print-redirect/blob/HEAD/RELEASE.md) · [Privacy policy](https://github.com/willtheorangeguy/recipe-print-redirect/blob/HEAD/PRIVACY.md)
