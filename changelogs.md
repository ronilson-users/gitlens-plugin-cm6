# Changelogs

## v1.0.2

### Added
- "Graph style" setting: Compact (default) or Detailed (dot on the lane, avatar beside the graph and a second line per commit). Applied the next time the graph loads.
- "Commit details line" setting: show the hash · author · date line in Detailed only, always, or never.

### Changed
- The Commit Graph now refreshes faster: history is only read again when HEAD, branches, remotes or tags change.
- The readme now shows the terminal Public folder path for the free and paid versions of Acode.

### Fixed
- Terminal Public folders now work in the free version of Acode.
- Folders opened as `file:///storage/emulated/0/...` now resolve to the correct path.
- Initializing a repository no longer fails with "Path not found" in `file://` folders.
- Terminal folders now use the built-in Git when native Git is not available.
- Form fields and Commit Graph buttons are readable with Acode's light theme.
- Translated the remaining Portuguese interface messages to English.
- Custom error messages are shown again for unrecognized Git errors.

## v1.0.1

### Security
- Native Git now rejects branch, ref and remote names that start with `-`, preventing Git option injection.

### Changed
- "Author photos" is now off by default.

### Fixed
- Updated the repository link and author GitHub username in `plugin.json`.
- Fixed the Native Git table in the readme.

## v1.0.0

First release.

- Commit Graph with search, commit details and diffs.
- Merge, cherry-pick, rebase, revert and manual conflict resolution (Acode terminal folders).
- Side panel: changes, commits, branches, tags, remotes, stashes, contributors, file history and Search & Compare.
- Fetch, pull, push and publish, with GitHub / GitLab tokens.
- Inline blame, gutter blame bars and change markers.
- Current branch in the status bar.
- Native Git in Acode terminal folders, isomorphic-git elsewhere.
- Read-only MCP tools for AI assistants.
