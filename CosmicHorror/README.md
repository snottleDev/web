# Cosmic Horror Assembly Builder

Unofficial list builder for *Cosmic Horror* (Spectre Miniatures, Rules V1.0). One-off Assemblies for all 11 Assemblies plus Coteries, Unaligned Subjects and Animal Companions, with list checks and A4 PDF export.

Live: https://snottledev.github.io/web/CosmicHorror/

## What it checks

- Assembly Capacity against the Deployment Capacity, with the Overextension penalty (p.99).
- Carry Capacity, one copy of each Carry Cost 0 item (p.98), Unique items, and per-Subject and per-Assembly item caps.
- Optional name for each Subject (or group), shown on the PDF.
- Protagonist Strengths (one; two for Coteries) and Coterie equipment choices.
- Unaligned group sizes and package limits, Favoured Employment (once per list) and the Corruption 5+ hiring rule (p.293).
- Dreamtide Entourage per Patron (p.188), Nine-Horn Celebrant allowance (p.228), Reanimator's League and Pickman Society mini-assembly make-up (p.246, p.264), Animal Companion owners (p.304).

## Portraits

Every entry gets a flat black-and-white portrait, drawn in the browser by `portraits.js` from a stock of parts (no image files or outside service). New entries also get a made-up default name.

- Male / Female / Classified switches the portrait. A default name changes with it; a name you typed is kept.
- New face and New name redraw one or the other.
- Deep One, The Unmade and Recruited Ghoul start as Classified. Dog and Cat have fixed portraits.
- Collapse turns an entry into a compact line on screen. The PDF always prints the full entry.
- Portraits are saved with the list and printed in the photo boxes of the PDF. Lists saved before portraits existed get faces, but blank names stay blank.
- The nine names in the `cast` list in `portraits.js` bring their own hand-made portrait when typed in the Name field.

## Versions

The builder's own version is shown in the header. With every update, raise `VERSION` and `UPDATED` at the top of `app.js`, raise the `?v=` numbers in `index.html` to match (so browsers fetch the new files), and add a line here.

- **1.4** (31 Dec 2026): six new hairstyles for women.
- **1.3.1** (31 Dec 2026): the downcast eyes are now closed on both sides of the face.
- **1.3** (31 Dec 2026): more face variations, entries can be collapsed to one line, saved lists can be deleted.
- **1.2** (30 Dec 2026): portraits, default names, Classified stamp, version number.
- **1.1** (30 Dec 2026): dossier-style PDF.
- **1.0** (17 Dec 2026): first release, with optional names for Subjects.

## Data and errata

Everything the builder knows is in `data.js`. Edit it to apply errata. Rules are listed by name and page number only; the rules text is not reproduced.

Book issues found while building the data:

- Weapon names differ between profiles and the Armoury. The builder treats these as the same weapon: Semi-Automatic = Automatic, Trench Gun = Trench Shotgun, Tommy Gun / Thompson SMG = "Thommy Gun", Ritual Dagger / Ritual Sickle = Ritual Dagger / Sickle, Dagger = Knife.
- Photographer of the Unseen (p.300) has no Assembly Capacity printed; the builder assumes 1 and flags it.
- The Emissary's profile heading on p.312 is misprinted as "Warden the High House".
- Torch is Carry Cost 1 on profiles but 0 in the Light Sources table (p.397); the builder uses the profile value.
- Walking Stick and Trench Club have no Armoury profile.

Not affiliated with Spectre Miniatures. Cosmic Horror is © Spectre Miniatures Limited.
