# Project rules
- Bilingual: every UI string goes in `src/i18n.jsx` (ar + en). Arabic is default, RTL.
- Never put real staff names, phone numbers or health notes in code, data or commits. Use roles/ranks only.
- Pilot data is dummy until EZDK IT/management approve. Unconfirmed values are labelled "to be confirmed".
- Crane codes, area groups and standby flags come from `Cranes DB fields - Phase 0.xlsx` (proposals).
- Routing uses HashRouter so GitHub Pages deep links (QR codes) work: `#/crane/<code>`.
