<h1 align="center">Recipe Print Redirect</h1>
<h4 align="center">A browser extension that opens the publisher’s print view when you follow a recipe link.</h4>

<div align="center">
  <img alt="ci" src="https://github.com/willtheorangeguy/recipe-print-redirect/actions/workflows/ci.yml/badge.svg">
  <img alt="build" src="https://github.com/willtheorangeguy/recipe-print-redirect/actions/workflows/build.yml/badge.svg">
  <img alt="release" src="https://github.com/willtheorangeguy/recipe-print-redirect/actions/workflows/release.yml/badge.svg">
  <img alt="docs" src="https://github.com/willtheorangeguy/recipe-print-redirect/actions/workflows/docs.yml/badge.svg">
  <img alt="docs-lint" src="https://github.com/willtheorangeguy/recipe-print-redirect/actions/workflows/docs-lint.yml/badge.svg">
  <img alt="GitHub issues" src="https://img.shields.io/github/issues/willtheorangeguy/recipe-print-redirect">
  <img alt="GitHub pull requests" src="https://img.shields.io/github/issues-pr/willtheorangeguy/recipe-print-redirect">
  <img alt="MIT License" src="https://img.shields.io/github/license/willtheorangeguy/recipe-print-redirect">
</div>

<p align="center">
  <a href="#key-features">Key features</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#documentation">Documentation</a> ·
  <a href="#support">Support</a> · <a href="#license">License</a>
</p>

Recipe Print Redirect opens the publisher’s print view for compatible WP Recipe Maker and Tasty Recipes pages. It detects recipes on websites the browser allows it to access.

## Key features

- Opens the publisher’s print page in the same tab.
- Detects supported print links across websites.
- Pauses on the current site or everywhere from the toolbar.
- Processes recipe metadata locally.

## Installation

Run `python build.py` from the repository root. In Chrome, open `chrome://extensions` and use `dist/chrome`. In Microsoft Edge, open `edge://extensions` and use `dist/edge`. On either page, turn on **Developer mode** and select **Load unpacked** to choose the folder. See the [installation guide](docs/installation.md) for release ZIPs, Firefox, and Safari.

## Usage

Open [Nora Cooks’ vegan pancakes recipe](https://www.noracooks.com/vegan-pancakes/). The print view opens automatically. Use the extension’s toolbar popup to pause redirects.

## Documentation

[Documentation site](https://williamvdg.me/recipe-print-redirect/) · [Markdown docs](docs/index.md) · [Privacy policy](PRIVACY.md)

## Support

Report a problem in the [issue tracker](https://github.com/willtheorangeguy/recipe-print-redirect/issues). See the [contributing guide](https://github.com/willtheorangeguy/.github/blob/main/CONTRIBUTING.md) for contribution instructions.

## License

[MIT](LICENSE.md)
