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

## Site structure
- Site content (songs, services, divisions, news) lives in src/lib/site-data.ts; pages read from it so copy changes happen in one place.
- Square posters use YouTube hqdefault thumbnails scaled 1.34x to crop the letterbox bars until real square artwork is supplied.
- Contact enquiries prepare validated mailto messages using SECONDARY_EMAIL from src/lib/site-data.ts; visitors send them from their email app, so no server delivery is implied.
- Merchandise colour previews crossfade separate product photographs without whole-image filters or zoom, so the studio backgrounds stay visually stationary.
- Merchandise previews run automatically with a shared pause/play control; initialize motion preferences after mount to preserve SSR and disable autoplay for reduced motion.
- Import project images directly from real files in src/assets rather than hosted asset pointers, so GitHub source copies and local downloads retain their imagery.
