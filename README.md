# Anacortes Nonprofit Navigator website

A plain static site: HTML pages, one stylesheet, two small scripts and images. No build step needed.

## Pages
- `index.html`: home
- `services.html`: seven services as cards that open one at a time (deep dive and roadmap, choosing software, systems and security, data and reporting, fundraising operations, websites, keep it running), each with a general example
- `pricing.html`: typical project estimates (receipts), how the fee is built (looseleaf rate sheet) and FAQ
- `resources.html`: nonprofit discounts, The Waypoint, health check and board one-pager, quick wins
- `about.html`: Meet Diane: path and timeline, rooted locally, how I work
- `board.html`: making the case to your board (print button and QR code)
- `health-check.html`: operations health check in four sections, with a report card (answers stay in the visitor's browser)

Every page shares the same header and footer. If you change a menu item, the email address or the booking link, change it on every page.

## Styles and scripts
The look (dot-grid paper, sky header with the logo's route, sticker tabs, handwritten notes, the airmail Waypoint panel and the Anacortes footer scene) is built into `site.css`, organized by page section. The header and footer scenes are SVG drawings inside each page's header and footer, so a color change there needs to be made on every page.

- `assets/css/site.css`: all styles. Colors and fonts are set once at the top (`:root`).
- `assets/js/site.js`: mobile menu, header shadow, home page checklist, share-by-email links, the services cards that open and close, footer year.
- `assets/js/health-check.js`: health check scoring, the progress route and the report card.

Fonts load from Google Fonts:
- **Source Serif 4** for headings (the same family as the logo wordmark)
- **Atkinson Hyperlegible** for body text
- **Caveat** for the handwritten notes: section labels, the checklist note, photo caption and footer headings

## Colors
| Name | Hex | Use |
|---|---|---|
| Navy | #1C365C | Text, dark sections |
| Coral | #C65A52 | Icons, dashed path |
| Coral ink | #B24A43 | Buttons and small coral text (passes contrast) |
| Steel blue | #5B8CA3 | Accents |
| Gold | #F0AE00 | The waypoint dot, focus rings and small highlights |
| Paper | #F6F7F3 | Page background (with a dot grid) |
| Slate forest | #2C4F63 | Trees and shores in the header and footer scenes |
| Sky, peach, sage, butter | #DCEBF2, #F7D6C4, #CFE3D4, #FFF1C7 | Menu tabs and soft backgrounds |

## Logo files (`assets/logo/`)
These were exported from the Canva design "ANN Horizantal 1200x300". The wordmark color was changed from black to the logo navy.
- `logo.svg` / `logo.png`: full logo with tagline (footer, documents)
- `logo-wordmark.svg` / `logo-wordmark.png`: logo without tagline (site header)
- `logo-mark.svg` / `logo-mark.png`: squares and path only
- `logo-white.svg` / `logo-white.png`: white version for dark backgrounds
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-512.png`: browser and phone icons
- `og-image.png`: 1200x630 preview image for links shared on social media

The PNGs have transparent backgrounds. `assets/logo-circle.png` is the round seal used in the footer. `assets/logo-horizontal.png` is not used on the site right now. Keep it for later.

## Before launch: check these claims
Client names, organization types and project status are left out everywhere. Please confirm each statement below matches what actually happened.

| Where | Claim |
|---|---|
| Services examples and home "Recent work" | Account recovery and email move, the software comparison, the organization-wide setup, the assessment and roadmap |
| Board page "From recent work" | Lost admin access recovered; a software comparison helped a board avoid a costly tool |
| Fundraising operations | Check whether Washington's charities program requires registration for paid fundraising help |

## Analytics and privacy
Microsoft Clarity (project `wxduf5h9xz`) is on every page except `health-check.html`, which promises that answers are never saved or sent. Every footer has a short privacy note. If you add Clarity to the health check, change that promise and the footer note first. Cookies are turned off in the Clarity project settings, so no code change or cookie banner is needed. If you turn cookies back on, update the footer note.

## Checks once the site is live
- Test on a real phone.
- Click every link: booking, email, Beehiiv issues, Facebook and Instagram.
- Scan the QR code on the printed board one-pager.

## Still to do
- Add a client quote if you get permission. A good spot is under the results on the home page.
- Update `og:image` to the full web address once the domain is live (for example `https://yourdomain.org/assets/logo/og-image.png`).
- Consider a domain email address in place of the Gmail address.

## Publishing on GitHub Pages
1. Copy these files into your site's repository (or a new one).
2. Commit and push.
3. In the repository on GitHub, open Settings > Pages and publish from the main branch.
4. Point bit.ly/a-n-n to the new address once it is live.

## Cleanup before publishing
The `_to_delete` folder holds old backups. Delete it whenever you like. The `.gitignore` file keeps it out of GitHub either way.
