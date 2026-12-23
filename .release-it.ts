import type { Config } from 'release-it';

// Release | Prepare sets the default branch of the repository. `main` is the default branch of this repository.
// eslint-disable-next-line n/no-process-env
const baseBranch = process.env.RELEASE_BASE_BRANCH ?? 'main';

// The changelog commands below get the branch name. A shell runs them, and release-it first runs each `${…}` in them
// as JavaScript. A git branch name can contain both `$(…)` and `${…}`, so allow only safe characters.
if (!/^[\w./-]+$/u.test(baseBranch)) {
  const message = `The base branch "${baseBranch}" can have only letters, digits, ".", "_", "/" and "-"`;

  // release-it shows "Invalid configuration file" for any error of this file, so write the reason first.
  process.stderr.write(`${message}\n`);

  throw new Error(message);
}

export default {
  git: {
    // `npx --no` runs only the generator of the dev dependencies: in CI, `npx` downloads a package that is missing.
    // Without `--`, npm reads the options of the generator as its own (`-f` is `--force`).
    changelog: `echo "## Changelog\\n\\n$(npx --no -- @uphold/github-changelog-generator --base-branch ${baseBranch} -f unreleased | tail -n +4 -f)"`,
    commit: true,
    commitMessage: 'Release `v${version}`',
    push: false,
    requireCommits: true,
    requireUpstream: false,
    // The GitHub App creates the tag when it merges the release PR.
    tag: false,
    tagName: 'v${version}'
  },
  hooks: {
    'after:bump': `
      changelog="$(npx --no -- @uphold/github-changelog-generator --base-branch ${baseBranch} -f v\${version})" &&
      changelog="$(printf '%s\\n' "$changelog" | sed '/^- Release \`v[0-9]/d')" &&
      printf "%s\\n%s\\n" "$changelog" "$(test -f CHANGELOG.md && tail -n +2 CHANGELOG.md || true)" > CHANGELOG.md &&
      git add CHANGELOG.md --all
    `
  },
  npm: {
    publish: false,
    skipChecks: true
  }
} satisfies Config;
