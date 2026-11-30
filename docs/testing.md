# Testing

## Automated tests

Use Node.js 22, matching continuous integration.

```bash
node --test test.cjs
```

The suite exercises both print-link formats, nested recipe metadata, invalid or ambiguous matches, print-page returns, and pause settings with the `browser` and Chromium `chrome` APIs. CI also builds the ZIPs and compares the Microsoft Edge package with the Chrome package.

## Live examples

| Site | Test article |
| --- | --- |
| Nora Cooks | [Vegan pancakes](https://www.noracooks.com/vegan-pancakes/) |
| Budget Bytes | [Falafel salad](https://www.budgetbytes.com/falafel-salad/) |
| RecipeTin Eats | [Pancakes](https://www.recipetineats.com/pancake-recipe/) |
| Love & Lemons | [Carrot ginger soup](https://www.loveandlemons.com/carrot-ginger-soup/) |
| Detoxinista | [Bean dip](https://detoxinista.com/bean-dip/) |
| Sally’s Baking Addiction | [Banana bread](https://sallysbakingaddiction.com/best-banana-bread-recipe/) |

Load the unpacked package for Chrome or Microsoft Edge, or follow the [installation guide](./installation.md) for Firefox or Safari. Open an article with the extension enabled. Verify the same tab opens the print view, browser Back returns to the preceding page, and the print dialog stays closed. Repeat with the publisher’s return link, a new tab, both pause controls, and restricted website access.
