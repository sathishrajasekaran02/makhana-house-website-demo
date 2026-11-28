# Makhana House website
Plain HTML/CSS/JS – no build step.

## Edit content
Open `js/main.js` – the top block holds WhatsApp number, email, address, social links, logo path, prices and pack sizes.
Pouch pack size is blank on purpose: set `SIZE.pouch` once confirmed.

## Publish on GitHub Pages
1. Copy everything in this folder into your repo (replace the old `index.html`): `index.html`, `css/`, `js/`, `assets/`.
2. Commit and push (or drag the files into "Add file > Upload files" on github.com and commit).
3. Repo > Settings > Pages: Source = "Deploy from a branch", Branch = `main`, folder `/ (root)`.
4. Wait ~1 minute and refresh https://sathishrajasekaran02.github.io/makhana-house-website-demo/
