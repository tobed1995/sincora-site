# Sincora website

Static website for the iOS app Sincora: plain HTML and one CSS file, no build step, nothing loaded
from other servers. The only script, `language.js`, opens the start page in the browser's language.
Links to the start page must point to `index.html`, not to the folder, or it runs again. English pages are in the root folder, German, Spanish and French
pages in `de/`, `es/` and `fr/`.

**The legal texts are a template, not legal advice.** Have them checked before you rely on them.

## Contact details

Name, address, email, phone and VAT ID are in all `impressum.html` and `privacy.html` files; the email
is also in `support.html`. If one changes, update it in all four languages, and in App Store Connect too.

## When something changes

- Update the page in all four languages together.
- Update the date at the top of all `privacy.html` files when the policy changes.
- After the app is released, replace the "Coming soon" line in all `index.html` files with the App Store link.
