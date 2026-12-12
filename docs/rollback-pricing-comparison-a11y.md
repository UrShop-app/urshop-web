# Rollback: pricing comparison a11y fix

Branch: `fix/pricing-comparison-a11y`

## Where we come from

- Base (production `origin/main`): `f28302e1291674d4322a33805e361ada88fd3d7e` ("Video added").
- `origin/main` has no `/pricing` page. Production users do not see any of this until the branch is merged and deployed.

## What the branch adds

| SHA       | What                                                                                                                                                               | Files                                                                                                                                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `8915b21` | Pricing page feature (`/pricing`, plan data, header/footer/sitemap links)                                                                                          | `src/app/pricing/page.tsx`, `src/components/pricing/*`, `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`, `src/config/routes.ts`, `src/config/site.ts`, `src/data/plans.ts` |
| `4bb646a` | Fix: comparison table group headers used `scope="colgroup"` inside `<tbody>`; now `scope="rowgroup"`. `colSpan` follows the plan count instead of a hardcoded `5`. | `src/components/pricing/comparison.tsx`                                                                                                                                                                     |
| this doc  | Rollback notes                                                                                                                                                     | `docs/rollback-pricing-comparison-a11y.md`                                                                                                                                                                  |

`4bb646a` edits a file that `8915b21` creates, so it cannot ship without the pricing page.

## Roll back

Before merge: do nothing to `main`. Delete the remote branch if it is not wanted:

```bash
git push origin --delete fix/pricing-comparison-a11y
```

After merge, undo only the a11y fix (the pricing page stays):

```bash
git revert 4bb646a
```

After merge, remove the pricing page and the fix (newest first):

```bash
git revert 4bb646a 8915b21
```

If the branch was merged with a merge commit, revert that one commit instead:

```bash
git revert -m 1 <merge-sha>
```

Then deploy `main` as usual.

## How to check

- `pnpm lint` and `pnpm typecheck` pass.
- Open `/pricing`: the comparison table group rows ("Store", "AI", ...) span the full width.
