# Roadmap

## Current limits

- Detection covers WP Recipe Maker and Tasty Recipes links that match the [documented rules](./architecture.md#detection-rules).
- The extension leaves the article open when it can’t select a single print destination.
- Detection runs once the document is ready. Recipes injected later may be missed.

## Release verification

GitHub Actions builds both Safari targets and verifies iOS Simulator installation. Redirects and permission prompts still need to be exercised with the extension enabled in Safari on macOS and iOS.
