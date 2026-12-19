<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Four areas share one app: marketing site (`/`, `/ozellikler`, `/fiyatlar`, `/giris`), company panel (`/panel/*`), super admin (`/yonetim/*`), QR screen (`/kiosk`). Why: each has its own audience and chrome; `panel.tsx` and `yonetim.tsx` are layout routes that render the sidebar shell around `<Outlet />`.
- All content is sample data in `src/lib/demo-data.ts` and `src/lib/platform-data.ts`, held in memory by `panel-store.tsx` (panel) and `platform-store.tsx` (plans, mounted in `__root.tsx`). Why: the real backend is the user's existing Laravel API, not Lovable Cloud; swap these modules when it is wired up.
- UI copy is Turkish, plain-language, no technical terms. Why: owners and HR staff are non-technical.
- Time and attendance maths lives in `src/lib/puantaj.ts` with tests in `src/test/puantaj.test.ts`. Why: one place for lateness and net-time rules.
- Status colours use the `Tone` component and the `success` / `warning` / `danger-soft` tokens in `src/styles.css`, never raw colour classes.

- Extended demo sections use declarative fields and fixtures in `workspace-data.ts`, shared interaction UI in `workspace-page.tsx`, and root-mounted `DemoProvider`; no real service calls or browser persistence. Why: one consistent downloadable UI reference for the user’s later Laravel adaptation.

- The phone app lives in `expo/` (Expo Router, NativeWind) and is one app for two roles: `app/(calisan)` tabs for employees, `app/(yonetici)` tabs for company admins, chosen at sign-in by `lib/store.tsx`. It keeps its own sample data in `expo/lib/data.ts` and time maths in `expo/lib/time.ts` (tests: `bun test lib` in `expo/`). Why: same product as the web panel, no shared backend here; the user ports both to Laravel later.
