# TridentCare website

Website for TridentCare Pressure Washing, Sydney's Northern Beaches.
It is a plain static site (HTML, CSS and JavaScript). There is nothing to install or build.

This version keeps every file in one folder with no sub-folders, so it can be uploaded to GitHub in a single drag and drop.

```
index.html           the whole page
styles.css           all styling (colours and fonts are variables near the top)
main.js              menu, hero water, before/after slider, quote form
favicon.svg          browser tab icon
*.jpg                photos (job photos, the before/after pairs, and the card-*.jpg service card photos)
.nojekyll            tells GitHub to serve the files as they are (optional)
```

All of these files must sit side by side at the top level of the repository.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub.
2. Choose Add file, then Upload files. Open this folder on your computer, select every file in it (Ctrl+A, or Cmd+A on a Mac) and drag them all in at once. Click Commit changes.
3. Open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick the `main` branch and the `/ (root)` folder, then Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
5. To use your own domain, add it under Settings, Pages, Custom domain and point your domain's DNS at GitHub as GitHub's instructions describe.

## Common edits

- **Phone and email:** search `index.html` for `0421 132 301`, `0421132301` and `tridentcarenb@gmail.com`. The email link behind the quote form is in `main.js`.
- **Services:** the cards in the `#services` section. The "Coming soon" soft washing box sits under them.
- **Photos:** upload new photos to the repository, then change the file names in the `#gallery` section of `index.html`.
- **Before/after slider:** each tab button in `#gallery` carries `data-before`, `data-after` and alt text. Point them at your own photos. Set `data-tags="on"` to show Before and After labels, which suits photos that have none built in. `data-start` is where the divider begins (a percentage).
- **Colours and fonts:** the variables at the top of `styles.css` (`--navy`, `--aqua`, `--f-display`, `--f-body`).

## Make the quote form email you automatically

The form can send each enquiry straight to your inbox using Web3Forms, a free form service. Until you add a key it falls back to preparing an email for the visitor to send themselves.

1. Go to web3forms.com, enter the email address enquiries should go to, and create an access key. They email the key to you.
2. Open `main.js` in your repository, click the pencil icon and find the line `var FORM_ACCESS_KEY = '';` near the top. Paste the key between the quotes and commit.
3. Wait a minute, refresh the site, send yourself a test enquiry, and check your inbox and your spam folder.

The access key is meant to be public. It only lets messages be sent to your inbox. The free plan has monthly limits, so check Web3Forms' current pricing page.

## Before you go live

- [ ] Replace the sample before/after photos (`patio-before.jpg`, `patio-after.jpg`, `wall-before.jpg`, `wall-after.jpg`, `driveway-split.jpg`) with your own job photos, and update the note under the slider.
- [ ] Turn on automatic enquiry emails (see "Make the quote form email you automatically" above) and send a test enquiry.
- [ ] Once the domain is known, add a canonical link, an `og:image` and a sitemap.
- [ ] Check every claim on the page is still true: public liability insurance, ABN, turnaround aims, and that soft washing is still marked "coming soon".
- [ ] Make sure you have permission to show everything in the photos, including people.
