# TridentCare Pressure Washing website

Plain static site: index.html, styles.css, main.js, images, no build step, no Node. Hosted on GitHub Pages from the main branch. Work happens by editing these files directly.

## Business rules (never break)
- Phone 0421 132 301. Email TridentCareNB@gmail.com. ABN 53 387 738 083. Northern Beaches, Sydney.
- Services offered now: hard-surface pressure washing only. Soft washing is "Coming soon" only; never advertise it as bookable.
- No invented reviews, testimonials, partnerships or approvals. Insurance claim is "Public liability insured" only.
- Turnaround of 2 to 3 days is a target, not a guarantee.

## Where things are
- Text and layout: index.html. Colours and spacing: top of styles.css (:root tokens, light and dark).
- Quote form: main.js. Put the Web3Forms access key in `FORM_ACCESS_KEY` at the top. Empty means manual fallback mode.
- Photos: service cards use card-*.jpg (560x350). Gallery uses patio-/wall-before/after.jpg and driveway-split.jpg. The gallery photos are SAMPLES: replace them with real jobs and keep the same filenames, or update the data-before/data-after attributes on the tab buttons.
- Keep every image with width/height and alt text. Keep all file names letters, digits, - and . only.

## Checks before committing
Open index.html, test the nav links, the before/after slider tabs, the quote form, mobile width (390px), and dark mode.
