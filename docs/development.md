# Development

<!-- markdownlint-disable MD046 -->

Build from the repository root with Python 3.12 and run tests with Node.js 22, matching the versions used in GitHub Actions.

```bash
node --check src/popup.js
node --test test.cjs
python build.py
```

The build writes unpacked directories and ZIPs for Chrome, Microsoft Edge, Firefox, and Safari under `dist/`. Chrome and Microsoft Edge share the same manifest and runtime code. Use `dist/edge` to load the extension in Microsoft Edge and `dist/edge.zip` to submit it. Reload the extension in your test profile after rebuilding. See [Testing](./testing.md) for the manual browser checks.

## Preview the documentation

With the shared MkDocs repository checked out beside this project, run its preview script from the project root.

=== "Windows"

    ```powershell
    ../mkdocs/scripts/docs-serve.ps1 -Build
    ```

=== "macOS / Linux"

    ```bash
    bash ../mkdocs/scripts/docs-serve.sh --build
    ```
