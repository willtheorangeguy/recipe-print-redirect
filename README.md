# Recipe Print Redirect

Open a recipe publisher’s own print view automatically when you follow a recipe link. Automatic detection starts on all websites the browser allows. Use the toolbar button to pause on the current site or everywhere. Safari may prompt for website access.

The extension checks the page after its HTML loads, so the original article may appear briefly. It supports Recipe JSON-LD paired with a published WP Recipe Maker or Tasty Recipes print link. Browse and print settings remain under the browser’s and publisher’s control.

## Build and install

Run `python build.py` to create unpacked directories and ZIPs in `dist/`. Run `node --test test.cjs` for detection tests.

- Chrome desktop. In `chrome://extensions`, enable Developer mode and load `dist/chrome` using Load unpacked.
- Firefox desktop. In `about:debugging#/runtime/this-firefox`, load `dist/firefox/manifest.json` as a temporary add-on. A permanent retail Firefox install requires Mozilla signing.
- Safari on macOS. In Safari Settings → Developer, use Add Temporary Extension and select `dist/safari.zip`. Enable developer features first if needed.
- Safari on iOS. Use the signed containing app through TestFlight or the App Store. See [release instructions](RELEASE.md).

## Live recipe examples

| Site | Test article |
| --- | --- |
| Nora Cooks | [Vegan pancakes](https://www.noracooks.com/vegan-pancakes/) |
| Budget Bytes | [Falafel salad](https://www.budgetbytes.com/falafel-salad/) |
| RecipeTin Eats | [Pancakes](https://www.recipetineats.com/pancake-recipe/) |
| Love & Lemons | [Carrot ginger soup](https://www.loveandlemons.com/carrot-ginger-soup/) |
| Detoxinista | [Bean dip](https://detoxinista.com/bean-dip/) |
| Sally’s Baking Addiction | [Banana bread](https://sallysbakingaddiction.com/best-banana-bread-recipe/) |

On each browser, open the article from a link after installing the extension and granting any browser-required website access. Check that it opens the publisher’s print URL in the same tab, that the print dialog stays closed, and that browser Back returns to the previous page. Test the publisher’s return link where available, and use Pause on this site to reopen an article if the site suppresses referrers. Also test the site-specific and global pause controls, denial and revocation of access, and opening a recipe in a new tab.

[Privacy policy](PRIVACY.md)

## GitHub Actions

CI runs the detector tests and JavaScript syntax checks. The Build workflow uploads Chrome, Firefox, and Safari store-upload ZIPs plus separate macOS and iOS Simulator Safari app ZIPs. The Apple jobs compile the containing app and verify its bundled extension. The iOS job also installs the containing app in an iPhone simulator and verifies that it is registered. Safari redirect and permission checks still require an enabled extension in Safari.

The Release workflow runs for version tags such as `v0.1.0`. To publish or refresh an existing tag, run the workflow manually and enter the tag. It verifies the manifest version and tagged package inputs, runs the tests and builds, then publishes the five ZIPs to GitHub Releases.
