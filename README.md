# jungly-template

Template for new wearejungly repos. Create a repo from it:

```bash
gh repo create wearejungly/jungly-<name> --private --template wearejungly/jungly-template --clone
```

Then delete `_tools/sync.ts` and fill in the placeholders in `README.md`, `CLAUDE.md` and `package.json`.

## Sync

After a change to a file in `FILES` of `_tools/sync.ts` is merged, run `node _tools/sync.ts` on `main`. It opens a PR in every repo made from this template whose copy differs. `--dry` only lists them.
