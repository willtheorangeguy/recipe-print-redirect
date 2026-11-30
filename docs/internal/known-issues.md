# Recipe Print Redirect — Known issues

## Initial GitHub release uses the previous default

The `v0.1.0` release was built before automatic site detection became the default. Use `v0.2.0` or later for the behavior described in these docs.

## Publisher return links depend on the referrer

When a publisher suppresses the referrer, the content script can treat the returned article as a new visit. Pause the current site to reopen the original article.
