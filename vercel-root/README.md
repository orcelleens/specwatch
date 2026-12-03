# Vercel build-root shim

The Vercel project was originally linked to a monorepo whose app lived in a
`specwatch/` subdirectory, so its **Root Directory** setting points at a
subdirectory that does not exist in this standalone repo. That makes every
Git deployment fail at build-container init with
`NOW_SANDBOX_WORKER_ROOTDIR_NOT_EXIST`.

This directory is a symlink mirror of the app root. The Vercel project's Root
Directory is pointed here (`vercel-root`) so production builds work without
restructuring the repository. Local development is unchanged: run `npm` from
the repo root.

**Proper cleanup (optional):** in Vercel → Project → Settings → General, clear
**Root Directory**, then delete this directory and reset the project setting.
