# CI and releases

| Workflow | What it verifies or publishes |
| --- | --- |
| CI | JavaScript syntax, detector tests, and identical Chrome and Microsoft Edge packages. |
| Build | Upload ZIPs for Chrome, Microsoft Edge, Firefox, and Safari, plus Xcode builds and iOS Simulator app registration. |
| Release | Tag and manifest version, tests, all build jobs, and publication of six ZIPs to GitHub Releases, including `edge.zip`. |
| Docs lint | Markdown, links, and the strict MkDocs build on pull requests. |
| Docs | Builds and deploys the site through GitHub Pages. |

## Release a version

Set the manifest version and tag its commit with the matching `vX.Y.Z` tag. Pushing the tag triggers the Release workflow. To rerun a release from the Actions tab, select a ref whose `src/` and `build.py` match the tag you enter.

Browser store review and signing use the separate [Publishing](./publishing.md) process.
