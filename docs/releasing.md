# Releasing

`@pp-techs/bb-ui` is published to npm as a public package by `.github/workflows/release.yml`.

1. Each change that a consumer can notice adds a changeset: `vp run changeset`.
2. When changesets reach `main`, the Release workflow opens or updates a pull request named **chore: version packages** (`changesets/action/version`). It runs `changeset version`: bumps `packages/ui/package.json`, writes `packages/ui/CHANGELOG.md` and deletes the changesets. More changes merged before it keep updating the same pull request.
3. Merge that pull request to release. With no changesets left and no GitHub Release for the new version yet, the workflow runs `vp check`, publishes with `changeset publish` (a version the registry already has is skipped), tags `vX.Y.Z` and creates the GitHub Release with the version's CHANGELOG section.

A failed run is retried by re-running its failed jobs; whatever already exists (published version, tag, Release) is left alone. The flow is the same as pp-agent's.

The version pull request is opened with the workflow's `GITHUB_TOKEN`, so GitHub does not run CI on it. The Release workflow runs `vp check` before publishing; to see CI on the pull request anyway, close and reopen it. The repository setting "Allow GitHub Actions to create and approve pull requests" must stay on.

The workflow publishes with npm [trusted publishing](https://docs.npmjs.com/trusted-publishers): npm accepts the job's OIDC token (`id-token: write`), so no npm token is stored. The script runs with `--no-cache`: Vite+ hides the OIDC variables from a cached script, and a cache hit would skip the publish. The package's settings on npmjs.com name the repository `pp-techs/bb-ui` and the workflow file `release.yml`, with `npm publish` as an allowed action; renaming the file or the repository breaks publishing until they are updated. To publish by hand, run `npm login` as a member of the `pp-techs` organisation, then `vp run --no-cache release` from an up-to-date `main`.

## Installing it

The package is public on npm: no token and no `.npmrc` are needed. Versions up to 0.10.0 are only on GitHub Packages, which gets no new ones.
