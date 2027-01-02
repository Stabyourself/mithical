# Mithical

A Wacca GUI

It's a Nuxt application.

use `yarn dev` to start the development server.

Make sure a mithical-backend (not provided) is running. Create a `.env` file at the root and set URLs to override the defaults. See `.env.example` file.

## Scheduled merges

`scripts/scheduleMerge.mjs` merges PRs of mithical and mithical-data at a set time and deploys them. An approval is only for the PR's current commit, a new one revokes it. It runs on the server, as the user that deploys.

```
node scripts/scheduleMerge.mjs                         # pick a PR, set a time, approve it
node scripts/scheduleMerge.mjs list
node scripts/scheduleMerge.mjs cancel mithical-data 7
```

Setup:

- Make a fine-grained GitHub token for both repos with read/write on Contents and Pull requests, and put it in `~/.mithical-merges/token` (`chmod 600`).
- Install `at` (`apt install at`) and make sure `atd` is running. Each approval queues a job with it that does the merge. Output goes to `~/.mithical-merges/run.log`.
