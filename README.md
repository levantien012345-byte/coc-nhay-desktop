# Cóc Nhảy - Frog Jump — desktop (Windows / macOS / Linux)

Electron wrapper around the HTML5 game in `game/` (bundled, plays offline; only PeerJS multiplayer needs internet).
In-app purchases and AdMob are mobile-only: the desktop app behaves like the web build (no shop, no ads, the sponsor slot stays).

- Build: `npm ci && npm run dist:linux | dist:win | dist:mac`. macOS must be built on macOS: copy `ci/build.yml.disabled` to `.github/workflows/build.yml` (needs a token with the `workflow` scope) and push a tag.
- Release: push a tag `v1.2.1` (or run the workflow with *release* ticked). Installers are unsigned.
- Download page: https://tien-coc-nhay.deed.page/download.html
- Keep `game/` in sync with the web build (`site/` of the main repo).
