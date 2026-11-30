# Binventory

A scalable bin inventory system. Print QR labels, stick one on each bin,
scan with your phone, and know what's in every bin — with photos.

Whether it's a 10-bin closet, a 20-bin garage, or a 200-bin workshop,
Binventory grows with you: add bins by adding rows, print a label for each
one, and the app just works. No rebuild, no reconfiguration — the system
scales from a shelf to a warehouse.

Live demo: https://binventory-garage.netlify.app

## How it works

- **One QR label per bin** — each bin gets a printable QR label. Scan a label
  with your phone and the app opens straight to that bin.
- **Any number of bins** — the starter template covers BIN-01–BIN-20, but
  that's just a starting point. Add rows for BIN-21, BIN-100, BIN-200 —
  as many as your space needs.
- **Phone photos** — snap a photo of what's in the bin; photos sync to a
  `Binventory Photos` folder in Google Drive, deduped by content hash.
- **On-device search & Ask** — search across all your bins, or ask the
  built-in AI helper where something is.
- **JSON backup / restore** — export everything, import it back later.
- **Google Sheets sync** — bins and items can sync to a Sheet; see
  `SETUP-GOOGLE-SHEETS.md` and `Code.gs`.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app — single file, open it in a browser or host it anywhere static |
| `Code.gs` | Google Apps Script backend for the Sheets sync |
| `bins-template.csv` | Starter bin list (BIN-01–BIN-20 — add rows to grow it) |
| `items-template.csv` | Blank item starter list |
| `SETUP-GOOGLE-SHEETS.md` | How to wire up the Sheets sync |
| `SELL-IT-PLAYBOOK.md` | How to sell/install this as a service |

## Sell it

See `SELL-IT-PLAYBOOK.md` — DIY $49 / Done-With-You $199 / Done-For-You
$399–499, validation-first: 5 pre-sales before building anything custom.
Same system, any size job — a 10-bin pantry cleanout or a 200-bin shop
install.

## Run it locally

Just open `index.html` in a browser. No build step, no server needed.
For the hosted version, deploy the same file to any static host
(Netlify, GitHub Pages, etc.).
