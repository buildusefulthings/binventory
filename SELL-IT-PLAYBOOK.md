# Binventory — Sell-It Playbook (for the kids)

*Goal: a real, simple business a teenager can actually deliver in a weekend — because the product is a system, not software development. Dad's garage is Customer #0 and the demo.*

## What you're selling

Not an app. **A finished, findable garage:** bins labeled and photographed, a QR on each bin *and on the big loose stuff* (ladder, bikes, compressor, kayak), zones named in the customer's own words, and a phone that can answer "where is the ___?" in 10 seconds.

Customers don't buy software. They buy never digging through 6 bins to find the Christmas lights again — and never hunting for the one tool that "lives somewhere in the garage."

## The standard you're installing (this is what makes it fast)

Every record — bin or tagged item — gets exactly three things:

1. **A photo** (open bin, or the item itself)
2. **A few lines of Notes** (one thing per line) — *not* an item-by-item spreadsheet. The app's item list is optional; don't sell it, don't do it unless a customer asks for counts.
3. **Zone + location** in *their* words — you set up their zone list with them in Settings (their garage, their names: "Workbench Side", "Raft Wall", "Shed"), plus a location like a shelf code taped on the shelf edge.

Speed trick to demo and use on the job: after the photo, tap **🤖 Fill contents from photo** — the app drafts the contents from the picture; you fix two words and move on. It feels like magic in a demo and cuts per-bin time to a couple of minutes.

## The offer (three tiers — start with these, adjust after 3 customers)

| Tier | Price | What they get | Time |
|---|---|---|---|
| **DIY Kit** | $49 | The kit files, setup guide, printed QR label pack, 30-min Zoom help | ~30 min |
| **Done-With-You Install** | $199 | One session (~2 hrs): set up *their* zones together, number + label 20 bins, set up their Sheet, do the first 5 bins together (photo + notes standard), train them on the rest | ~2 hrs |
| **Done-For-You Garage** | $399–$499 | Full install: all bins photographed + noted, labels front + lid, shelf location tape, 10 QR tags on big loose items included, printed "Garage Map" for the wall, 2-week check-in | Half day |

**Easy add-ons (price them, don't give them away):** extra QR item tags beyond the included 10 — $3 each or 10 for $25 · weatherproof label stock upgrade — $25 · a second space (shed, attic, pantry) — $99–$149 · annual "re-audit" visit — $75.

Rules that protect you: bins/storage tubs are **customer-supplied** (they buy the Costco bins — you hand them the shopping list). Payment half up front, half at the walkthrough. No ladders beyond a step stool, no hazardous stuff, an adult present for in-home jobs — non-negotiable.

## Why this beats "an app idea"

- **Validation first, family rule:** pre-sell 5 installs/kits before printing fancy anything. If neighbors won't pay $49–$199 for a *finished* garage, a fancier app won't save it.
- Zero hosting cost, zero accounts to manage: the customer's data lives in **their** Google Sheet / Drive, not yours — bins, items, photos, even their zone list (it syncs through the Sheet's Config tab). You never hold anyone's data — that's a feature, say it out loud.
- Every install = photos + a testimonial = the sales page for the next one.

## The 10-minute sales demo (use Dad's garage)

1. "Name something you can never find." (They will.)
2. Type it in AI Ask, or scan any bin's QR — then scan the QR taped to the *ladder itself*. Show photo + zone + location. Walk straight to both.
3. Open an unlabeled bin, snap a photo, tap **Fill contents from photo**, watch the notes draft themselves.
4. "That took 10 seconds. It works for every bin and every big thing out here, your whole family uses the same list — and it's just a Google Sheet underneath, you own it."
5. Close on Done-With-You: "We set up your zones and do the whole system with you Saturday morning. $199, half now."

## Delivery checklist (per install — print this)

- [ ] Customer's Google account: Sheet created **in their account**, current `Code.gs` pasted (Bins tab has the `kind` column; Config tab exists), deployed as Web App, URL tested (Push + Pull round-trip)
- [ ] Hosted app link bookmarked on their phone home screen; Public base URL set in Settings to the install's hosted address
- [ ] **Their** zone list set up in Settings together (their words), shelf-edge location tape up
- [ ] Bins numbered, QR front (+ lid), zone + location recorded in the app
- [ ] Every bin: theme name, photo of open bin, Notes lines (item-by-item list only if they asked for counts)
- [ ] Big loose items QR-tagged (ladder, bikes, compressor…) with zone + location
- [ ] Backup JSON exported and emailed to the customer (includes their zones)
- [ ] Walkthrough: customer finds 3 things using only their phone — a bin item, a tagged item, and one AI Ask search — unaided
- [ ] Wall Garage Map printed (screenshot of the grid works)
- [ ] Testimonial + garage photos (with permission) collected before you leave

## Scaling path (in order — don't skip)

1. **Garages (neighbors, $49–$499)** — prove delivery + get testimonials.
2. **Same system, new labels:** pantry bins, classroom bins, church/storage rooms, small landlord turnover kits — anywhere with zones and things that wander.
3. **Small business version:** stockrooms / parts bins + tagged equipment for contractors & shops — same Sheets backend, 50–100 records, higher price. (This is the bridge to real inventory work: same QR discipline used in professional inventory projects, sized down.)
4. Only then consider a paid template pack / course — after installs have taught you what customers actually ask.

## Name & brand note

"Binventory" is a working name — before printing paid materials, do a quick trademark + domain check. Alternatives if it's taken: *FindMyBin, BinBrain, WhereBin, GarageGrid.*

## What NOT to do

- Don't promise custom features. The system is the product; custom = a new tier later, priced separately.
- Don't build a multi-customer SaaS. Their Sheet, their data, your install expertise — that boundary is what makes this sellable by a teenager with no support desk.
- Don't inventory item-by-item. Photo + a few Notes lines is the standard — it's faster, and customers actually keep it up after you leave.
