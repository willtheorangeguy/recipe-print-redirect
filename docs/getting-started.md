# Getting started

Build the extension and verify one redirect in desktop Chrome or Microsoft Edge.

## Prerequisites

Use desktop Chrome or Microsoft Edge and Python 3. The build runs with Python 3.12 in GitHub Actions.

```bash
python --version
```

## Install

From a checkout of Recipe Print Redirect, run the packager.

```bash
python build.py
```

Open `chrome://extensions` in Chrome or `edge://extensions` in Microsoft Edge. Enable **Developer mode**, choose **Load unpacked**, and select `dist/chrome` for Chrome or `dist/edge` for Microsoft Edge.

## First run

1. Open the [vegan pancakes article](https://www.noracooks.com/vegan-pancakes/).
2. Confirm the same tab lands on [Simple Vegan Pancakes](https://www.noracooks.com/wprm_print/simple-vegan-pancakes).
3. Open the extension popup and choose **Pause on this site** to read the original article on your next visit.

## What happened

The extension read the article’s structured recipe data and followed the print link published on the page.

## Next steps

See [Installation](./installation.md) for other browsers and [Configuration](./configuration.md) for pause and access settings.
