# Installation

<!-- markdownlint-disable MD046 -->

Build unpacked directories and upload ZIPs from the repository root. Use Python 3, with Python 3.12 matching GitHub Actions.

```bash
python build.py
```

## Browser setup

=== "Chrome"

    In `chrome://extensions`, enable **Developer mode**, select **Load unpacked**, and choose `dist/chrome`.

=== "Microsoft Edge"

    In `edge://extensions`, enable **Developer mode**, select **Load unpacked**, and choose `dist/edge`.

    If your [GitHub release](https://github.com/willtheorangeguy/recipe-print-redirect/releases) includes `edge.zip`, extract it and choose the folder containing `manifest.json`. [Microsoft Edge sideloading guide](https://learn.microsoft.com/en-us/microsoft-edge/extensions/getting-started/extension-sideloading)

=== "Firefox"

    In `about:debugging#/runtime/this-firefox`, select **Load Temporary Add-on** and open `dist/firefox/manifest.json`. Firefox releases require version 140 or later. A permanent installation in retail Firefox requires Mozilla signing.

=== "Safari on macOS"

    In **Safari → Settings → Developer**, choose **Add Temporary Extension** and select `dist/safari.zip`. Enable Safari developer features if prompted.

=== "Safari on iOS"

    Install a signed containing app through TestFlight or the App Store, then enable the extension in Safari’s extension settings. See [Publishing](./publishing.md) for the packaging steps.

## Verify the installation

Open the [Nora Cooks recipe](https://www.noracooks.com/vegan-pancakes/) and confirm that its [print view](https://www.noracooks.com/wprm_print/simple-vegan-pancakes) opens in the same tab.

## Upgrading and uninstalling

Rebuild the local files, then reload the unpacked extension or temporary add-on using the browser’s extension manager. Remove it from the same interface. Remove the Safari containing app when you no longer need a packaged iOS build.
