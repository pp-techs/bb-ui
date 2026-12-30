# Changesets

Every change to `@pp-techs/bb-ui` that a consumer can notice needs a changeset: a small Markdown file in this folder naming the release type and describing the change in a sentence or two.

```bash
vp run changeset
```

Releasing: run `vp run changeset version` on a branch, merge it into `main`, and the Release workflow publishes the new version to npm.
