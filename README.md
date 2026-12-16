# ☕ Buy Powei a Kopi

A small, static personal thank-you page. Visitors who want to can buy me a virtual kopi through PayPal.

> **Tips are personal.** Buying me a kopi is entirely voluntary and is a gesture of personal appreciation. It is not a payment for services or a charitable donation. No goods, services or preferential treatment are promised in return. The homepage shows this disclaimer next to the PayPal button. Please keep it if you change the wording.

- Plain HTML5, CSS3 and vanilla JavaScript: no build step, backend or database
- Runs on GitHub Pages (or any static host)
- Kopitiam theme in cream, coffee brown and soft green, with light and dark modes
- English / 中文 language toggle
- Personal settings kept in one editable JSON file (`data/config.json`)

---

## Project structure

```
.
├── index.html               Home page: profile, tip picker and thank-you message
├── giving.html              Placeholder: "This page isn't available" (not linked, noindex)
├── css/styles.css           Theme, layout, dark mode
├── js/
│   ├── i18n.js              Interface text (English and Chinese)
│   ├── common.js            Shared: language, theme, formatting, JSON loading
│   └── home.js              Profile, tip amounts and PayPal link
├── data/
│   └── config.json          ← your profile, tip amounts and PayPal link
├── assets/
│   ├── profile.svg          Profile photo
│   └── favicon.svg
└── .nojekyll                Tells GitHub Pages to serve files as they are
```

---

## 1. Run it locally

The pages load `data/config.json` with `fetch()`, and browsers block that for files opened directly (`file://`). Use any local web server instead:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then open <http://localhost:8000>.

---

## 2. Personalise `data/config.json`

| Key | What it does |
| --- | --- |
| `siteName.en` / `siteName.zh` | Site title in the header, footer and browser tab |
| `defaultLanguage` | `"en"` or `"zh"`, used until a visitor picks a language |
| `profile.photo` | Path to your photo, e.g. `assets/profile.jpg` (square, about 400×400 px works well) |
| `profile.photoAlt` | Description of the photo for screen readers |
| `profile.greeting` / `profile.message` | Homepage heading and message |
| `profile.tagline` | Short line under the message (leave empty `""` to hide it) |
| `tipping.currency` | ISO currency code, e.g. `"SGD"` |
| `tipping.presetAmounts` | List of `{ amount, emoji, label }` buttons (currently SGD 5 and SGD 10) |
| `tipping.defaultAmount` | Which preset is selected on load |
| `tipping.allowCustomAmount` | `true` shows a custom amount field (currently `false`) |
| `tipping.customAmount.min` / `.max` | Allowed range when the custom amount is on |
| `tipping.paypal.linkTemplate` | Your PayPal.me link (see below) |
| `socialLinks` | Optional footer links: `[{ "label": { "en": "GitHub", "zh": "GitHub" }, "url": "https://github.com/you" }]` |

Every text field takes either a plain string or an `{ "en": "…", "zh": "…" }` object.

Interface text, including the thank-you message, is in `js/i18n.js` (`thanksMessage`).

The page description and social preview text are the `<meta name="description">` and `og:*` tags at the top of `index.html`.

---

## 3. PayPal

The site never handles money or credentials. It builds a PayPal.me link and sends the visitor to PayPal, where the payment happens.

```json
"paypal": {
  "linkTemplate": "https://www.paypal.me/<username>/{amount}{currency}"
}
```

`{amount}` becomes the chosen amount and `{currency}` becomes `tipping.currency`. Choosing SGD 5 therefore opens `https://www.paypal.me/<username>/5SGD`, with the amount already filled in.

- Only links that start with `https://www.paypal.me/`, `https://paypal.me/` or `https://www.paypal.com/` are used. If the template points anywhere else, the pay button stays disabled.
- A PayPal.me username is public by design. **Never** put passwords, API keys or client secrets in this repository. The site needs none of them.
- Don't use PayPal's *Donate* button. It is meant for charities and would suggest that tips are charitable donations.
- Test a small payment yourself after each change to the link.

### Turning payments off

Delete the `tip-card` section from `index.html`. Or, to hide it without deleting it, add `hidden` to its opening `<section>` tag.

---

## 4. The Giving Journey page (hidden)

`giving.html` currently shows "This page isn't available", isn't linked from the site, and is marked `noindex`. The page code and your Giving Journey intro are in git history (commit `a2605d0`) if you want to bring it back. Only ever add real, redacted records.

---

## 5. Deploy to GitHub Pages

1. On GitHub, go to the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
3. After a minute or so the site is live at `https://<your-username>.github.io/<repository>/`.

All paths are relative, so the site works under a project sub-path or at a custom domain without changes.

To update the site later, commit and push. GitHub Pages redeploys automatically.

**Everything in the repository is public, including its history.** Never commit passwords, API keys, or personal documents.

---

## Features at a glance

- **Language:** toggle in the header. The choice is saved in `localStorage`.
- **Dark mode:** follows the system setting by default. The 🌙 / ☀️ button overrides it, and the choice is saved.
- **Accessibility:** semantic HTML, skip link, visible focus, screen-reader labels, and respect for reduced-motion settings.
- **Safety:** all JSON content is inserted as text, never as HTML. Only `http(s)` and relative URLs from the JSON are used. External links use `rel="noopener noreferrer"`.
