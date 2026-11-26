# Fusionzzz Ports

A simple, single-page website for game ports. Built with plain HTML, CSS, and JavaScript — no build tools or dependencies.

## Run it

Open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. Use the local server to play ports — opening the game's HTML directly from disk may not work for Unity WebGL builds.

When hosting, make sure your server serves `.unityweb` files with the right `Content-Encoding` (gzip/brotli) and `.wasm` with `application/wasm`, or the Unity build may not load.

## Add a port

1. Put the ported game's folder inside `WEBPORTS/`.
2. Copy the card in the `#ports` section of `index.html`. Update the image `src`, title, and both `play-button` attributes: `data-title` (shown in the player) and `data-game` (path to your game's `index.html`). Use `%20` for spaces in folder names. Keep the `port-card` class so the search bar includes it. Cards sit three per row on desktop, clicking play opens the game in a full-screen view with only the site header and a Go back button, and the count in the nav updates automatically.

## Customize

- **Site name, text, current project, and engine list:** edit `index.html` (`#working-on` holds the current port and its header image, `#engines` holds gray links to Clickteam, Unity, and GameMaker, and `#about` holds the short intro and Discord link).
- **Colors and spacing:** the variables at the top of `styles.css`.

## Files

- `index.html` — page content
- `styles.css` — styling
- `script.js` — search filter, full-screen game view, and mobile menu
- `WEBPORTS/` — the game builds
