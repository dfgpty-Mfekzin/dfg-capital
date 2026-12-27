# DFG Capital — Showcase

A plain HTML/CSS/JavaScript showcase site for DFG Capital education technology products. No build step, no frameworks.

## Files
- `index.html` — page markup
- `style.css` — styling
- `products.js` — the single editable product list
- `README.md` — this file
- `downloads/` — place your downloadable files here
- `.gitignore` — ignores `downloads/*.exe` so binaries are not committed

## Adding downloads

Drop your Windows programme installers into the `downloads/` folder using these exact names:

- `downloads/DFG-Analytics.exe`
- `downloads/DFG-Simple-Timetable.exe`
- `downloads/DFG-Timetabler.exe`

Then update the matching `buttonLink` entries in `products.js` if you later move them to GitHub Releases or another host.

## Editing products

Open `products.js` and edit the `products` array. Each product has:

- `name`, `tagline`, `description`
- `features` — array of 4 strings
- `price` — e.g. `"Free"`
- `version` — e.g. `"1.0"`
- `buttonText` — button label
- `buttonLink` — URL or relative path to the download
- `icon` — emoji shown on the card
- `colour` — accent colour (hex) used for the icon badge and left border

For `.exe` products, a Windows SmartScreen note is added under the button automatically.

## Previewing locally

No server is required. Just open `index.html` directly in your browser:

1. Double-click `index.html`, or
2. Right-click `index.html` → "Open with" → your browser.

If you prefer a local server (e.g. VS Code "Live Server"), that works too, but is optional.

## Placeholders to edit

| File | Placeholder / item to replace |
|------|------------------------------|
| `index.html` | `poster.png` — add your hero poster image to the project root |
| `index.html` | WhatsApp link `https://wa.me/27XXXXXXXXX` — replace with your real number |
| `products.js` | All product text, links, icons, and colours (edit the list) |
| `products.js` | `buttonLink` for the three EXE products — swap for GitHub Releases links when live |
| `downloads/` | Add `DFG-Analytics.exe`, `DFG-Simple-Timetable.exe`, `DFG-Timetabler.exe` |

## Notes

- Do not delete, move, or rename `logo.jpeg`, `poster.png`, or any `.exe` files already in `downloads/`.
- `downloads/.gitkeep` keeps the empty `downloads/` folder tracked by Git; the `.gitignore` prevents the actual `.exe` binaries from being committed.