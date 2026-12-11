# Smart Meter Installations — the mini form (temporary)

This is the **temporary field form** for Nawafith Alemaar's smart-meter installations. It is **in daily use** by the field
supervisors and the office reviewer, and it shares its database with the full app.

**All project notes live in the other repository, `dara01x/meter-ops`.** Before any work here, read there:
`CLAUDE.md` → `docs/HANDOFF.md` → `MEMORY.md` → `REFINING-AND-IMPROVING.md`, and for this app `docs/system/mini-form.md`.
Update those notes (not this file) when you change something here.

Short version:
- One file of plain JavaScript (`app.js`, words in the `T` object in English and Arabic) and `style.css`; `npm run build`
  (esbuild) makes `dist/`; Vercel deploys on every push to `main`.
- Database: Supabase `mzpnehnsscveljagzopr` (the only database). Database changes are migrations in `meter-ops`
  (`supabase/migrations/`), never made from here. Keep changes **additive** until phase 17 moves these records.
- Roles here: `supervisor` (form + my records), `office` (Records review + Lists), `viewer` (Records, read only), `payments`
  (encroachment Payments tab), `admin` (everything).
- Push only when Dara says so. Test with temporary `tmp-` accounts and delete them (helpers in `meter-ops/scripts/dev/`).
- Never write the team code, passwords or prices in any file.
