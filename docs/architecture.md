# Architecture

## Overview

The browser loads an isolated content script when the main page document is ready.

```mermaid
flowchart LR
    Page[Recipe article] -->|Document ready| Script[Content script]
    Settings[Local settings] -->|Global and host pauses| Script
    Script -->|Enabled and allowed| Detector[Recipe detector]
    Detector -->|One eligible destination| Print[Publisher print page]
    Detector -->|Missing or ambiguous match| Original[Original article]
```

## Components

- `src/detect.js` finds recipe metadata and resolves eligible print links against the document base URL.
- `src/content.js` reads preferences and replaces the current location when detection finds one destination.
- `src/popup.js` sets the site and global pause preferences.
- `build.py` generates icons, browser manifests, and package ZIPs from `src/`.

## Detection rules

The detector accepts `Recipe` JSON-LD, including types nested in a graph. It recognizes same-origin `/wprm_print/…` links and article-relative `/print/<id>/` links marked with `tasty-recipes-print-button`. It deduplicates matching destinations and skips known print paths and same-origin returns from them.

The [Nora Cooks article](https://www.noracooks.com/vegan-pancakes/) demonstrates why the detector reads the actual link. Its print slug is `simple-vegan-pancakes`.
