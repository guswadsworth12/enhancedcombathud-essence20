# Development workflow

## Requirements

- Node.js 20 or newer
- Foundry VTT 14
- Essence20 6.0.3-beta
- Argon - Combat HUD (CORE) 5.x

## Local checks

Run the complete package checks before every commit and release:

```bash
npm run check
```

This runs all Node tests and validates the Foundry manifest, dependency
declarations, required files, version alignment, and version-pinned release
URLs.

## Development install

Keep the repository worktree outside Foundry's data directory. Link the
worktree into the development Foundry instance, using an absolute path and an
empty destination:

```bash
ln -s /absolute/path/to/enhancedcombathud-essence20 \
  /absolute/path/to/FoundryUserData/Data/modules/enhancedcombathud-essence20
```

Never replace an existing module directory with that command. Remove only the
specific symlink when the development install is no longer needed.

## Releasing

Foundry reads one fixed manifest URL to find updates:

```text
https://github.com/guswadsworth12/enhancedcombathud-essence20/releases/latest/download/module.json
```

Install the module from that URL once. After that, Foundry's **Update** button
picks up every new release.

To publish a change:

1. Add a `## VERSION` entry to `CHANGELOG.md` for the next version and commit
   your work.
2. Run the release command from a clean worktree on the branch to release:

   ```bash
   npm run release
   ```

   It runs `npm run check`, raises the version in `package.json` and
   `module.json` (`0.1.0-dev.25` becomes `0.1.0-dev.26`), commits that as
   `Release vVERSION`, tags it, and pushes the branch and tag.
3. The pushed tag starts the **Release** workflow
   (`.github/workflows/release.yml`). It repeats the checks, builds
   `module.zip` from the tracked files, and publishes `module.json` and
   `module.zip` as the latest GitHub release, with the changelog entry as the
   notes.

For a version other than the next development number, run
`npm version 0.2.0 -m "Release v%s"` and then `git push --follow-tags`.

Back up the world before every live-world update. Earlier releases stay on the
[releases page](https://github.com/guswadsworth12/enhancedcombathud-essence20/releases) for
rollback.
