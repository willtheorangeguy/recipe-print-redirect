# CI and releases

| Workflow | What it verifies or publishes |
| --- | --- |
| CI | JavaScript syntax and detector tests. |
| Build | Extension upload ZIPs, Xcode builds on macOS, and iOS Simulator app registration. |
| Release | Tag and manifest version, tests, all build jobs, and publication of five ZIPs to GitHub Releases. |
| Docs lint | Markdown, links, and the strict MkDocs build on pull requests. |
| Docs | Builds and deploys the site through GitHub Pages. |

## Release a version

Set the manifest version and tag its commit with the matching `vX.Y.Z` tag. Pushing the tag triggers the Release workflow. To rerun the existing `v0.1.0` workflow, select a ref whose `src/` and `build.py` match that tag and run it from the Actions tab.

Browser store review and signing use the separate [Publishing](./publishing.md) process.
