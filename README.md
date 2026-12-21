# Allet legal site

Static source for a separate public GitHub Pages repository named `Allet-Legal`.

Before publishing, complete a final legal review of the privacy disclosures and terms.

Do **not** publish this directory from `Allet-Docs`: that repository contains internal documentation. Copy these files into a separate, public `Allet-Legal` GitHub repository, then enable GitHub Pages from its `main` branch and the repository root.

Expected GitHub Pages routes:

- `/privacy/`
- `/terms/`
- `/support/`
- `/first-100/`

The First 100 invitation uses a fragment to carry an opaque invitation ID. The page clears the fragment from history and waits for a tap before returning to the matching iOS app. Only Allet can check the account and open Apple redemption. Keep analytics and third-party scripts off this page.

Use `node --test tests/*.test.mjs` to check the handoff. Before sending invitations, verify the page, script, wordmark and hero at the public HTTPS origin from an iPhone.

