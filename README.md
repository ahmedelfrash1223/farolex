# FAROLEX – Corporate Website

Static website (HTML5, CSS3, vanilla JavaScript, Bootstrap 5.3.9). No build step needed:
open `index.html` in a browser, or upload the whole folder to any web host.

## Pages
| File | Page | SEO title |
|---|---|---|
| index.html | Home | FAROLEX – Shipping Agency Egypt Since 1982 |
| about.html | About Us | FAROLEX – Egyptian Maritime Agency |
| shipping-agency.html | Services › Shipping Agency | Ship Agency Services in Egyptian Ports |
| port-terminal-operations.html | Services › Port & Terminal Operations | Egyptian Port & Petroleum Terminal Services |
| cargo-logistics.html | Services › Cargo & Logistics | Cargo & Logistics Services in Egypt |
| oil-gas-energy.html | Oil, Gas & Energy Shipping (flagship) | Oil, Gas & Tanker Shipping Agency Egypt |
| ports-terminals.html | Ports & Terminals | Shipping Agency Alexandria, Suez & Ain Sokhna |
| licenses-approvals.html | Licenses & Approvals | EGPC Approved Shipping Agency – FAROLEX |
| partnerships.html | International Partnerships | International Partnerships – FAROLEX |
| contact.html | Contact | Contact FAROLEX Shipping Agency Egypt |
| request-pda.html | Request a PDA | Request a Proforma Disbursement Account – Egypt |

## Structure
```
assets/
  css/style.css        all custom styles (colors and fonts are CSS variables at the top)
  js/main.js           navbar on scroll, scroll animations, form validation
  img/                 photos, logo, favicon
  vendor/bootstrap/    Bootstrap 5.3.9 (local copy, MIT license)
```
Fonts (Manrope + Inter) load from Google Fonts.

## Before going live
- [ ] **Forms**: Contact and Request a PDA validate in the browser and show a success message,
      but do not send anything yet. Connect them in `assets/js/main.js` (see the `TODO`)
      to a backend, PHP mailer or a form service.
- [ ] **Photos**: current images come from the content PDF and are for the design only.
      Replace them with licensed or company-owned photos (same file names in `assets/img/`).
- [ ] **Logo**: replace `assets/img/logo.png` with the high-resolution original.
- [ ] **Contact details**: Mr. Ahmed Sarhan's mobile and operations email, and the full Maadi
      address (search for `[Mobile number]`, `[Operations email]` and `TODO`).
- [ ] **To confirm**: LNG carriers and the extra ports tagged "TO CONFIRM"
      (remove the `tag-confirm` badges once confirmed).
- [ ] **Licenses page**: add redacted certificate scans in place of the `cert-frame` boxes.
