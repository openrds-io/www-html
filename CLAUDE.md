# Working in this repository

## Commits and tags

This repository is one of the openrds-io family (api, cli, console, base-images, www-html), committed to from
more than one machine. Every commit and tag in all of them must be:

- authored and committed as `Denis Lussier <denis@lussier.io>`;
- signed (SSH signing: `gpg.format ssh`, `commit.gpgsign true`, `tag.gpgsign true`, `user.signingkey` set);
- free of attribution lines: no `Co-Authored-By: Claude`, no "Generated with Claude Code", no session links.

Before the first commit of a session, check this machine's git config:

    git config user.name; git config user.email; git config gpg.format; git config commit.gpgsign; git config user.signingkey

If any of it is missing or different, stop and say so rather than commit: an unsigned commit has to be rewritten
later. After committing, `git log -1 --format=%G?` must print `G` (or `U` when this machine's allowed-signers file
doesn't list the key yet); `N` means the commit is unsigned. Fix it before pushing.

Commit or push only when asked.
