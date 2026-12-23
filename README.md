# TridentCare website

Website for TridentCare Pressure Washing, Sydney's Northern Beaches.
It is a plain static site (HTML, CSS and JavaScript). There is nothing to install or build.

This version keeps every file in one folder with no sub-folders, so it can be uploaded to GitHub in a single drag and drop.

```
index.html           the whole page
styles.css           all styling (colours and fonts are variables near the top)
main.js              menu, hero water, before/after slider, quote form
favicon.svg          browser tab icon
*.jpg                photos (steps-washing, stone-wall-lawn, footpath-corner and the before/after pairs)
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

## Before you go live

- [ ] Replace the sample before/after photos (`patio-before.jpg`, `patio-after.jpg`, `wall-before.jpg`, `wall-after.jpg`, `driveway-split.jpg`) with your own job photos, and update the note under the slider.
- [ ] The quote form prepares an email for the visitor to send. To receive enquiries automatically, connect a form service such as Formspree or Web3Forms.
- [ ] Once the domain is known, add a canonical link, an `og:image` and a sitemap.
- [ ] Check every claim on the page is still true: public liability insurance, ABN, turnaround aims, and that soft washing is still marked "coming soon".
- [ ] Make sure you have permission to show everything in the photos, including people.
