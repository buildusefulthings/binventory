# Binventory

A 20-bin garage inventory system. Print QR labels, stick one on each Costco bin,
scan with your phone, and know what's in every bin — with photos.

Live demo: https://binventory-garage.netlify.app

## How it works

- **20 bins (BIN-01–BIN-20)** — each bin gets a printable QR label. Scan a label
  with your phone and the app opens straight to that bin.
- **Phone photos** — snap a photo of what's in the bin; photos sync to a
  `Binventory Photos` folder in Google Drive, deduped by content hash.
- **On-device search & Ask** — search across bins, or ask the built-in AI
  helper where something is.
- **JSON backup / restore** — export everything, import it back later.
- **Google Sheets sync** — bins and items can sync to a Sheet; see
  `SETUP-GOOGLE-SHEETS.md` and `Code.gs`.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app — single file, open it in a browser or host it anywhere static |
| `Code.gs` | Google Apps Script backend for the Sheets sync |
| `bins-template.csv` | Blank BIN-01–BIN-20 starter list |
| `items-template.csv` | Blank item starter list |
| `SETUP-GOOGLE-SHEETS.md` | How to wire up the Sheets sync |
| `SELL-IT-PLAYBOOK.md` | How to sell/install this as a service |

## Sell it

See `SELL-IT-PLAYBOOK.md` — DIY $49 / Done-With-You $199 / Done-For-You
$399–499, validation-first: 5 pre-sales before building anything custom.

## Run it locally

Just open `index.html` in a browser. No build step, no server needed.
For the hosted version, deploy the same file to any static host
(Netlify, GitHub Pages, etc.).
