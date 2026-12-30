---
"@pp-techs/bb-ui": patch
---

The kit is now published to npm instead of GitHub Packages, so installing it needs no token. Remove `@pp-techs:registry=https://npm.pkg.github.com` from the app's `.npmrc`, and the token step from its CI, then install again so the lockfile points at npm.
