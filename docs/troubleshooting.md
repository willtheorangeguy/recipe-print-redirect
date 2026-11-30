# Troubleshooting

## An article stays open

Verify the extension is enabled in the browser and has access to the site. Open the popup and check that neither pause is active. Test the [Nora Cooks example](./getting-started.md#first-run) to distinguish an unsupported article from an installation problem.

## The publisher’s return link opens the print page again

Some sites suppress the referrer, which the detector uses to identify returns from print views. Choose **Pause on this site** and reopen the article.

## Firefox removed the extension after a restart

Firefox removes temporary add-ons when it restarts. Load the manifest again from `about:debugging#/runtime/this-firefox`. Use a Mozilla-signed build for permanent installation.
