# Releasing

`@pp-techs/bb-ui` is published to GitHub Packages (`https://npm.pkg.github.com`), as a public package by `.github/workflows/release.yml`.

1. Each change that a consumer can notice adds a changeset: `vp run changeset`.
2. When changesets reach `main`, the Release workflow opens or updates a pull request named **chore: version packages** (`changesets/action/version`). It runs `changeset version`: bumps `packages/ui/package.json`, writes `packages/ui/CHANGELOG.md` and deletes the changesets. More changes merged before it keep updating the same pull request.
3. Merge that pull request to release. With no changesets left and no GitHub Release for the new version yet, the workflow runs `vp check`, publishes with `changeset publish` (a version the registry already has is skipped), tags `vX.Y.Z` and creates the GitHub Release with the version's CHANGELOG section.

A failed run is retried by re-running its failed jobs; whatever already exists (published version, tag, Release) is left alone. The flow is the same as pp-agent's.

The version pull request is opened with the workflow's `GITHUB_TOKEN`, so GitHub does not run CI on it. The Release workflow runs `vp check` before publishing; to see CI on the pull request anyway, close and reopen it. The repository setting "Allow GitHub Actions to create and approve pull requests" must stay on.

The workflow publishes with the job's own `GITHUB_TOKEN` (`packages: write`), so no personal token is stored. To publish by hand, use a token with `write:packages` in `~/.npmrc` and run `vp run release`.

## Installing it

The package and this repository are public, so nothing needs to be granted per repo. GitHub Packages still asks for a token to install, even for a public package: use a personal access token with `read:packages` locally and `${{ github.token }}` in GitHub Actions, as `NODE_AUTH_TOKEN`.
