# Sincora website

Static website for the iOS app Sincora: plain HTML and one CSS file, no build step, no JavaScript,
nothing loaded from other servers. English pages are in the root folder, German, Spanish and French
pages in `de/`, `es/` and `fr/`.

**The legal texts are a template, not legal advice.** Have them checked before you rely on them.

## Before publishing

Replace these placeholders in all `.html` files:

| Placeholder | Meaning |
|---|---|
| `Taha Obed` | First and last name |
| `[TODO]` | Street and house number |
| `[POSTCODE CITY]` | Postcode and city |
| `debcoder@outlook.de` | Public contact email |
| `+49 152 0475 9822` | Public phone number |
| `[EMAIL PROVIDER]` | Company that hosts your email |
| `[SUPERVISORY AUTHORITY]` | Data protection authority of your federal state |
| `DE460553716` | VAT ID. If you have none, delete the section from all `impressum.html` files |

Find any that are left:

    grep -rnE '\[[A-Z ]+\]' --include='*.html' .

## When something changes

- Update the page in all four languages together.
- Update the date at the top of all `privacy.html` files when the policy changes.
- After the app is released, replace the "Coming soon" line in all `index.html` files with the App Store link.
