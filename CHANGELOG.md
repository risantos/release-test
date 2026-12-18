# Changelog

## [v1.3.3](https://github.com/risantos/release-test/releases/tag/v1.3.3) (2026-12-18)

- Improve clarity of `yamlfmt` installation instructions [\#47](https://github.com/risantos/release-test/pull/47) ([risantos](https://github.com/risantos))

## [v1.3.2](https://github.com/risantos/release-test/releases/tag/v1.3.2) (2026-12-14)

- chore(deps-dev): bump the dev-dependencies group across 1 directory with 2 updates [\#41](https://github.com/risantos/release-test/pull/41) ([dependabot](https://github.com/apps/dependabot))

## [v1.3.1](https://github.com/risantos/release-test/releases/tag/v1.3.1) (2026-12-14)

- Fix invalid `yamlfmt` binary installation [\#44](https://github.com/risantos/release-test/pull/44) ([risantos](https://github.com/risantos))
- Add missing `yamlfmt` installation to `release-prepare` workflow [\#43](https://github.com/risantos/release-test/pull/43) ([risantos](https://github.com/risantos))
- Fix missing `yamlfmt` on CI [\#42](https://github.com/risantos/release-test/pull/42) ([risantos](https://github.com/risantos))
- Add `yamlfmt` and `pre-commit` [\#40](https://github.com/risantos/release-test/pull/40) ([risantos](https://github.com/risantos))

## [v1.3.0](https://github.com/risantos/release-test/releases/tag/v1.3.0) (2026-12-14)

- Summarize active releases and rename the release workflows [\#38](https://github.com/risantos/release-test/pull/38) ([risantos](https://github.com/risantos))

## [v1.2.2](https://github.com/risantos/release-test/releases/tag/v1.2.2) (2026-12-11)

- chore(deps): bump actions/setup-node from 7.1.0 to 7.2.0 in the github-actions group [\#36](https://github.com/risantos/release-test/pull/36) ([dependabot](https://github.com/apps/dependabot))
- chore(deps-dev): bump the dev-dependencies group across 1 directory with 3 updates [\#35](https://github.com/risantos/release-test/pull/35) ([dependabot](https://github.com/apps/dependabot))

## [v1.2.1](https://github.com/risantos/release-test/releases/tag/v1.2.1) (2026-11-17)

- ci: use a single release-it config selected by CLI flags [\#32](https://github.com/risantos/release-test/pull/32) ([risantos](https://github.com/risantos))

## [v1.2.0](https://github.com/risantos/release-test/releases/tag/v1.2.0) (2026-11-12)

- chore(deps-dev): bump @types/node from 24.13.3 to 26.6.6 [\#28](https://github.com/risantos/release-test/pull/28) ([dependabot](https://github.com/apps/dependabot))
- Add actions.lock [\#30](https://github.com/risantos/release-test/pull/30) ([risantos](https://github.com/risantos))
- chore: add Dependabot version updates [\#27](https://github.com/risantos/release-test/pull/27) ([risantos](https://github.com/risantos))

## [v1.1.1](https://github.com/risantos/release-test/releases/tag/v1.1.1) (2026-11-12)

- ci: give git credentials only to the release step [\#25](https://github.com/risantos/release-test/pull/25) ([risantos](https://github.com/risantos))
- chore: link the release in the release-it pull request comment [\#24](https://github.com/risantos/release-test/pull/24) ([risantos](https://github.com/risantos))
- ci: keep the checkout credentials in the release workflow [\#23](https://github.com/risantos/release-test/pull/23) ([risantos](https://github.com/risantos))

## [v1.1.0](https://github.com/risantos/release-test/releases/tag/v1.1.0) (2026-11-12)

- ci: merge the release-tag, publish-npm and publish-github workflows [\#21](https://github.com/risantos/release-test/pull/21) ([risantos](https://github.com/risantos))

## [v1.0.3](https://github.com/risantos/release-test/releases/tag/v1.0.3) (2026-11-12)

- ci: run release workflow steps in parallel [\#19](https://github.com/risantos/release-test/pull/19) ([risantos](https://github.com/risantos))

## [v1.0.2](https://github.com/risantos/release-test/releases/tag/v1.0.2) (2026-11-10)

- chore(deps-dev): bump moment from 2.30.1 to 2.31.0 in the npm_and_yarn group across 1 directory [\#17](https://github.com/risantos/release-test/pull/17) ([dependabot](https://github.com/apps/dependabot))
- Update release-it to 21.1.2 [\#16](https://github.com/risantos/release-test/pull/16) ([risantos](https://github.com/risantos))
- Stop starting CI from release-prepare [\#15](https://github.com/risantos/release-test/pull/15) ([risantos](https://github.com/risantos))

## [v1.0.1](https://github.com/risantos/release-test/releases/tag/v1.0.1) (2026-11-10)

- Fix package-lock.json dependencies [\#12](https://github.com/risantos/release-test/pull/12) ([risantos](https://github.com/risantos))
- Add the release-tag workflow [\#9](https://github.com/risantos/release-test/pull/9) ([risantos](https://github.com/risantos))
- Upgrade to Node v26 [\#11](https://github.com/risantos/release-test/pull/11) ([risantos](https://github.com/risantos))
- Add publish-npm and publish-github reusable workflows [\#8](https://github.com/risantos/release-test/pull/8) ([risantos](https://github.com/risantos))
- Open release PRs from the release-prepare workflow [\#7](https://github.com/risantos/release-test/pull/7) ([risantos](https://github.com/risantos))
- Update action versions in release-prepare workflow [\#3](https://github.com/risantos/release-test/pull/3) ([risantos](https://github.com/risantos))
- Add changelog generation with `@uphold/github-changelog-generator` [\#2](https://github.com/risantos/release-test/pull/2) ([risantos](https://github.com/risantos))
- Initial setup for TypeScript and release process [\#1](https://github.com/risantos/release-test/pull/1) ([risantos](https://github.com/risantos))
