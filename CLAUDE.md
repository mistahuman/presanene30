# presanene30 — Claude Code context

Birthday invite for Nene (party 16 January 2027), rebuilt from a single HTML file she
wrote. Italian UI. **Her texts and jokes are hers: do not rewrite them.** The code and
docs are in English as everywhere else.

`src/lib/copy.ts` holds the chat script. Lines marked HERS are Nene's, verbatim, spelling
included; the keyword replies, extra fallbacks and contact statuses are our drafts.

The invite is a Paint window (`windows/Invite.svelte`): the text is on the sheet, the
guest can draw over it. `poster.webp` is her old graphic, currently unused.

## Commands

`make install` · `make dev` · `make build` · `make lint`

## Layout

- `src/lib/stores/desktop.svelte.ts` — which windows are open; the stack order is the z-order
- `src/lib/stores/chat.svelte.ts` — the scripted intro (online toast → nudge opens Messenger → typed messages) and the canned replies
- `src/lib/components/Window.svelte` — title bar, drag, maximise, nudge shake
- `src/lib/components/windows/` — one file per window
- `src/lib/sound.ts` — sounds synthesised with WebAudio, no Microsoft audio files
- `src/lib/styles/xp.css` — her original stylesheet, layered overrides and all. Leave it;
  new rules go in `extra.css`

No Tailwind and no Skeleton: they would fight the XP look.

## Photos

Images in `src/lib/assets/foto/` appear in "I miei file" automatically; the file name is
the caption. The repo is public: strip EXIF (location) before committing them.

## RSVP

`RSVP_ENDPOINT` in `src/lib/config.ts` is empty → demo mode, with a warning on screen.
To go live: create a Google Sheet (ideally in Nene's account), paste `apps-script/rsvp.gs`
into Extensions → Apps Script, deploy as a web app (execute as owner, access: anyone),
put the `/exec` URL in the config.

## Deploy

Public repo. `main` is the official site (`mistahuman.github.io/presanene30/`),
`develop` is the trial copy (`.../presanene30/dev/`). Work on `develop`, merge into `main`
once approved. Deploy is manual and always publishes both: `gh workflow run deploy.yml`.
The page shows a home address, so it is `noindex`.
