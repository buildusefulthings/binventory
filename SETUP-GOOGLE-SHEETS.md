# Binventory — Setup Guide (current version)

Working name: **Binventory**. One-sentence version: *bins — plus a QR tag for anything else — each with a photo, a few lines of notes, and a zone + location, backed by a Google Sheet you own, so anyone can find anything in 10 seconds.*

**Mark's garage is already hosted:** https://binventory-garage.netlify.app (Netlify site `binventory-garage`, site_id `21ad41ce-3ff0-4dfa-8806-86da565b7f99`). The branded domain **bins.buildusefulthings.com** is attached on Netlify's side — it goes live when Mark adds one GoDaddy record: CNAME host `bins` → `binventory-garage.netlify.app`. **Print QRs with the netlify.app address** — it works with or without that DNS step, and printed QRs can't be edited later.

---

## The system at a glance

| Piece | What it is | Cost |
|---|---|---|
| Bins | Starts with 20 Costco bins (BIN-01 → BIN-20); add more anytime (BIN-21, BIN-22…) | Already owned |
| QR tags | For anything that isn't a bin — ladder, bike, kayak, tool case: Item (ITEM-01), Equipment (TOOL-01), Box (BOX-01), Shelf (SHELF-01), Other (TAG-01) | Paper / label stock |
| App | `index.html` — one file, no build, no account | Free |
| Database (Phase 2+) | Google Sheet with 3 tabs: `Bins` (incl. a `kind` column), `Items`, `Config` (your zone list) | Free |
| Photos (Phase 2+) | Google Drive folder `Binventory Photos`, link saved in the Sheet | Free |
| AI | 1) AI Ask / smart search (on-device, free) 2) "Fill contents from photo" — on-device recognition with no key, or a full draft with your own free Gemini key 3) "Which bin should this go in?" suggester | Free |

## The record — what "done" means for one bin or tag

A record is complete with just three things:

1. **A photo** of the open bin (or of the tagged item).
2. **Notes** — the main field. A few lines, one thing per line ("String lights x4 / Wreath / Fragile"). Notes are fully searchable and feed AI Ask.
3. **Zone + location** — where it lives (below).

The **item-by-item list with quantities is optional** — it's tucked into a collapsed section in each sheet. Use it only when counts actually matter. Do not inventory every screw; the photo is the detail.

**Saving:** everything auto-saves as you type on the device, and **Save & Close** shows a "Saved ✓" confirmation. Closing a sheet also saves. If a phone's storage fills up (many photos), the app now says so plainly instead of failing silently — that's your cue to turn on Sheets Sync (Phase 2) or remove some photos.

## Zones & locations — your words, not ours

Zones are **fully editable**: Settings → **"Your zones — one per line."** Rename, add, or delete freely (defaults are just a starter: Left Wall / Back Wall / Right Wall / Overhead / Floor). Good zone names are the ones your family already says out loud: "Workbench Area", "Driveway Side", "Shed", "Attic".

- The zone list drives every dropdown and the main page filter, and (with Sheets Sync on) it syncs through the Sheet's `Config` tab, so every phone sees the same zones.
- Deleting a zone never deletes data — anything tagged with it keeps its old label until you re-tag it.
- **Location** is a short free-text spot inside the zone: a shelf code like `B2`, "above the workbench", "hanging from the ceiling hooks". Say it the same way in the app, on the label, and out loud. Tape the location code on the shelf edge too.

## IDs & QR codes

- Every bin/tag has a **permanent ID** (BIN-07, ITEM-01…). The ID never changes, so a printed QR stays valid even if you rename, re-type, or move the thing.
- A QR is just a URL: `https://binventory-garage.netlify.app/?bin=BIN-07`. Scanning it with any phone camera opens that record directly.
- Print labels from the app: **Print QR Labels (all)** — bins and tagged items together. Bins: front + lid. Tagged items: tape the label straight onto the item. Plain paper + clear tape works; weatherproof label stock is the upgrade.
- Added tags (not the original 20 bins) can be deleted from their own sheet if you make a mistake. The original 20 are protected so the core system can't be wiped by accident.
- If you ever move hosts, update Settings → Public base URL and **reprint**. (Pro move for installs: point QRs at a short domain you control as the base URL, so the host can change underneath it.)

---

## Phase 1 — Local Mode (today, ~20 minutes in the garage)

1. Open the hosted app on your phone: https://binventory-garage.netlify.app
2. First, make the zones yours: **Settings → Your zones** → edit the list → Save settings.
3. Work bin by bin: tap a bin → name it for its theme ("Christmas — Lights & Decor") → set Zone + Location.
4. **Take the photo first**, then tap **🤖 Fill contents from photo** if you want a draft (no key: on-device recognition spots common objects and offers them as Notes lines; with a Gemini key in Settings: a full contents draft). Fix the draft, or just type 2–4 lines of Notes yourself.
5. Save & Close. Repeat. The grid fills in with thumbnails and 📝 noted badges.
6. Tag the wanderers: **➕ Add a bin or QR-tag an item** for the ladder, bikes, compressor — anything that never has a home.
7. Tap **Backup** and save the JSON file somewhere safe. Local Mode stores data in *that browser on that device only* — that's why Phase 2 exists.
8. Optional: **Load sample bins** shows a populated demo — do it *before* entering real data; it replaces the current bins on that device.

## Phase 2 — Google Sheets backend (~10 minutes)

*Current script note: if you set this up with an older `Code.gs`, re-paste the current file and deploy a **new version** (Manage deployments → Edit → New version) — the current script adds the `kind` column and the `Config` tab for zones. Old deployments keep running old code until you do.*

1. Go to sheets.google.com → Blank spreadsheet → name it `Binventory`.
   (Or File → Import the CSVs in this kit as the `Bins`, `Items` tabs — headers must match exactly, including `kind`.)
2. In the Sheet: **Extensions → Apps Script**. Delete any code shown.
3. Paste the entire contents of `Code.gs` from this kit. Save.
4. In the Apps Script editor, choose `setupBinventory` in the function dropdown → **Run**. Approve the Google permissions prompt. This creates the `Bins` / `Items` / `Config` tabs (if missing) and the Drive photo folder.
5. **Deploy → New deployment → gear icon → Web app.** Description: "Binventory". **Execute as: Me. Who has access: Anyone with the link.** Deploy.
6. Copy the Web App URL (ends in `/exec`).
7. In the Binventory app: **Settings** → paste that URL (and confirm your Public base URL) → Save settings.
8. Still in Settings: **Push to Sheets** (sends everything up, zones included), open the Sheet and eyeball the rows. Then **Pull from Sheets** to confirm the round-trip.
9. From now on, saving auto-pushes. Any phone with the hosted app + the same Script URL in its Settings sees the same records and zones on Pull.

*Photo note:* in Local Mode photos are shrunk copies stored in the browser. In Sheets Mode, **Push to Sheets uploads any phone-taken photos to the Drive `Binventory Photos` folder and saves the Drive link in the Sheet** — the app then pulls the Drive links back, so a second phone sees the same photos instead of a blank. Uploads are deduped by the photo's content hash, so pushing the same photo twice creates one Drive file, not two. Auto-save only syncs text (names/notes/zones); it never uploads photos, so typing in a bin doesn't re-send photo bytes.

## Sharing with family — why a shared link alone shows a blank app

The app link shares the *app*, not your *data*. Before Sheets Sync, everything lives in that phone's browser only — so a second phone opens the same link and sees 20 empty bins. That's expected, not a bug. Sharing works once the Sheet is the shared source of truth:

**One-time setup (your phone — do this first):**

1. Do Phase 2 above with the **current** `Code.gs` (it includes photo sync + the `kind` column + the `Config` zones tab). Copy the Web App URL (ends in `/exec`).
2. On your phone: **Settings** → paste the Script URL → set Public base URL to `https://bins.buildusefulthings.com/` → Save settings.
3. Still in Settings: tap **Push to Sheets** (the *explicit* Push — auto-save sends text only). This uploads your photos to the Drive `Binventory Photos` folder, stores the Drive links in the Sheet, and pulls the links back. Check the Sheet: the `photo_urls` column should now hold `drive.google.com/thumbnail?...` links.
4. In Settings, tap **🔗 Copy family share link** and text that link to family — *not* the plain app link. It looks like `https://bins.buildusefulthings.com/?script=<your-script-url>`.

**On each family phone (your wife's, the kids'):**

1. Open the share link you sent. It connects that phone to the same Sheet and, if the phone is empty, pulls your bins, zones, notes and photos automatically.
2. That's it — no Google sign-in, no paste. From then on: edits auto-push (text), and an explicit **Push to Sheets** uploads new photos. If a phone ever looks out of date, open Settings → **Pull from Sheets**.
3. **Order matters on a brand-new phone:** let it Pull *before* adding or editing anything. If an empty phone pushes first, it can overwrite the shared list with blanks. (The share link only auto-pulls when the phone is empty, which is why this is safe — but don't type first, then wonder why it's blank.)

**Day-to-day rule for two phones:** the phone that changes something pushes (automatic for text, explicit Push for photos); the other phone pulls when it opens the app. If two people edit the *same* bin at the same time, the last Push wins — so agree: one editor per bin at a time.

**Privacy note:** the share link gives whoever has it read *and* write access to your inventory (that's how family editing works). Only send it to people you trust with it. If a link ever leaks, deploy a new version of the Web App in Apps Script (Manage deployments → new version) and send a fresh share link.

## Phase 3 — Hosting for a new install (Mark's is done — see top)

A QR is just a URL, so the host can be anything static:

1. Drag this folder onto Netlify Drop, or put `index.html` in GitHub Pages / any static host.
2. If using Netlify's API deploy: new sites come up behind a login wall by default — set the site's SSO to non-production (public) and verify with a plain visit (expect the app, not a "Login Redirect" page).
3. Open the hosted app → **Settings → Public base URL** → paste the hosted address → Save.
4. **Print QR Labels (all)** → print → tape up.
5. Test like a customer: phone camera (no app) → scan a tag → it should open straight to that record with photo, zone/location, and notes.

## Operating rules (tape this inside a cabinet door)

1. Nothing goes in a bin that isn't in the app. 30 seconds now saves 20 minutes later.
2. Photo on every change — open bin, snap, close.
3. One theme per bin. Mixed bins are where things go to disappear.
4. Big loose items get their own QR tag instead of a mystery corner.
5. Quarterly 15-minute audit: scan 5 random QRs, check app vs. reality.

---

## Files in this kit

- `index.html` — the whole app (single file, like the other family tools)
- `Code.gs` — Google Apps Script backend (paste into the Sheet; current version: `kind` column + `Config` tab for zones + photo upload on Push, deduped by content hash)
- `bins-template.csv` / `items-template.csv` — Sheet tab templates
- `SETUP-GOOGLE-SHEETS.md` — this guide
- `SELL-IT-PLAYBOOK.md` — how the kids package and sell installs

## Version notes

- **v2** (Mark's first hands-on test): Save fixed and made obvious (auto-save + "Saved ✓" + storage-full warning); Notes became the main field, item list optional; "Fill contents from photo" recognition added.
- **v3**: Zones fully editable; add more bins; QR-tag any item, not just bins; Sheets backend gained the `kind` column and the `Config` (zones) tab.
- **v3.1 (photo sync — built Nov 9, awaiting Mark's go to redeploy + re-paste Code.gs)**: Push to Sheets now uploads phone-taken photos to Drive (content-hash filename, so no duplicates on re-push) and the app pulls the Drive links back — photos are no longer per-device in Sheets Mode. Auto-save still syncs text only. The standalone `uploadPhoto` action now shares the same uploader and no longer crashes if the Drive folder is missing.
