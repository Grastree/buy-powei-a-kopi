# ☕ Buy Powei a Kopi

A small, static personal appreciation website. People who found my help useful can, if they wish, buy me a virtual kopi through PayPal. A separate **My Giving Journey** page shows charitable donations I have made personally.

- Plain HTML5, CSS3 and vanilla JavaScript: no build step, backend or database
- Runs on GitHub Pages (or any static host)
- Kopitiam theme in cream, coffee brown and soft green, with light and dark modes
- English / 中文 language toggle
- Personal settings and giving history kept in editable JSON files

> **Tips are personal.** Tips are voluntary personal gifts. They are not charitable donations, and they are not collected for, or set aside for, any charity. The site says this on both pages. Please keep these notices if you change the wording.

---

## Project structure

```
.
├── index.html               Home page: profile and tip picker
├── giving.html              My Giving Journey: personal donation history
├── css/styles.css           Theme, layout, dark mode
├── js/
│   ├── i18n.js              Interface text (English and Chinese)
│   ├── common.js            Shared: language, theme, formatting, JSON loading
│   ├── home.js              Tip amounts and PayPal link
│   └── giving.js            Donation list, totals, year filter, receipt viewer
├── data/
│   ├── config.json          ← your profile, tip amounts, PayPal link
│   └── giving.json          ← your donation history
├── assets/
│   ├── profile.svg          Placeholder profile photo (replace)
│   ├── favicon.svg
│   └── receipts/            Redacted receipt images
└── .nojekyll                Tells GitHub Pages to serve files as they are
```

---

## 1. Run it locally

The pages load their content from `data/*.json` with `fetch()`, and browsers block that for files opened directly (`file://`). Use any local web server instead:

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
| `tipping.presetAmounts` | List of `{ amount, emoji, label }` buttons |
| `tipping.defaultAmount` | Which preset is selected on load |
| `tipping.allowCustomAmount` | `true` or `false` to show or hide the custom amount option |
| `tipping.customAmount.min` / `.max` | Allowed range for custom amounts |
| `tipping.paypal.linkTemplate` | Your PayPal link (see below) |
| `socialLinks` | Optional footer links: `[{ "label": { "en": "GitHub", "zh": "GitHub" }, "url": "https://github.com/you" }]` |

Every text field takes either a plain string or an `{ "en": "…", "zh": "…" }` object.

Interface text such as button labels and notices is in `js/i18n.js`.

---

## 3. Configure PayPal

The site never handles money or credentials. It builds a link from a template and sends the visitor to PayPal, where the payment happens.

### Option A: PayPal.me (recommended, supports any amount)

1. Create or find your PayPal.me link at <https://www.paypal.com/paypalme/>. For example, `https://www.paypal.me/powei`.
2. In `data/config.json`, set:

   ```json
   "paypal": {
     "linkTemplate": "https://www.paypal.me/powei/{amount}{currency}"
   }
   ```

   `{amount}` becomes the chosen amount (e.g. `5` or `7.50`) and `{currency}` becomes `tipping.currency`. Choosing SGD 5 therefore opens `https://www.paypal.me/powei/5SGD`, with the amount already filled in.

### Option B: A PayPal payment link without an amount

Any `https://www.paypal.com/...` or `https://www.paypal.me/...` link works. If the template has no `{amount}`, visitors enter the amount on PayPal.

### PayPal notes

- **SGD** is a currency PayPal supports. Whether a particular amount or currency is accepted, and which fees apply, depends on your PayPal account and the sender's. Check your account settings, and test a small payment yourself before sharing the site.
- Custom amounts are limited to `customAmount.min` and `customAmount.max`, with at most 2 decimal places.
- Don't use PayPal's *Donate* button. It is meant for charities and would suggest that tips are charitable donations.
- **Never put secrets in this repository.** It is public on GitHub Pages. A PayPal.me username is meant to be public, but API client secrets, passwords and access tokens are not. This site needs none of them.
- To protect visitors, the site only builds links that start with `https://www.paypal.me/`, `https://paypal.me/` or `https://www.paypal.com/`. If the template points anywhere else, the pay button stays disabled.
- Until you replace `YOUR_PAYPAL_USERNAME`, the home page shows a "Site owner: PayPal link has not been set up" notice.

---

## 4. Update your giving history in `data/giving.json`

```json
{
  "isSampleData": false,
  "intro": { "en": "…", "zh": "…" },
  "donations": [
    {
      "date": "2026-11-08",
      "charity": { "en": "Food from the Heart", "zh": "心中有食" },
      "website": "https://www.foodfromtheheart.sg/",
      "amount": 100,
      "currency": "SGD",
      "receipt": "assets/receipts/2026-11-08-food-from-the-heart.jpg",
      "note": { "en": "Food distribution for families in need.", "zh": "为有需要的家庭提供食物援助。" }
    }
  ]
}
```

- `date` must be `YYYY-MM-DD`. Donations are sorted newest first automatically.
- `website` should be the charity's **official** site (only `https://` or `http://` links are shown).
- `receipt` can be an image (`.jpg`, `.png`, `.webp`, `.svg`), which opens in a viewer on the page, or a `.pdf`, which opens in a new tab. Use `null` if there is no receipt.
- Totals are added up separately for each currency. A year filter appears once donations span more than one year.
- **Set `"isSampleData": false`** once you have entered your own records. This hides the "Sample data" banner.

The shipped entries and `assets/receipts/sample-receipt.svg` are **placeholders only**. Replace them with your real records before publishing.

### Redacting receipts: do this before uploading

Everything you put in the repository is public, including its history.

- Black out your NRIC/FIN, home address, phone number, email, and full receipt or transaction numbers.
- Use solid boxes drawn in an image editor. Blur or pixelation can sometimes be reversed.
- Export a **new** image (a screenshot of the redacted version works). This leaves no hidden layers and removes EXIF metadata such as GPS location.
- For PDFs, use a tool with true redaction (for example Acrobat's *Redact* tool), not black shapes drawn on top.
- If you ever commit an unredacted file by mistake, deleting it is not enough because it stays in the git history. Rewrite the history or recreate the repository.

---

## 5. Deploy to GitHub Pages

1. Create a new repository on GitHub, e.g. `buy-powei-a-kopi`.
2. Push this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/buy-powei-a-kopi.git
   git push -u origin main
   ```

3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, then **Save**.
5. After a minute or so the site is live at `https://<your-username>.github.io/buy-powei-a-kopi/`.

All paths are relative, so the site works under a project sub-path or at a custom domain without changes. For a custom domain, add it under **Settings → Pages → Custom domain** and turn on **Enforce HTTPS**.

To update the site later, edit the JSON files, then commit and push. GitHub Pages redeploys automatically.

---

## Features at a glance

- **Language:** toggle in the header. The choice is saved in `localStorage`.
- **Dark mode:** follows the system setting by default. The 🌙 / ☀️ button overrides it, and the choice is saved.
- **Accessibility:** semantic HTML, skip link, keyboard-operable amount picker (radio buttons), visible focus, screen-reader labels, and respect for reduced-motion settings.
- **Safety:** all JSON content is inserted as text, never as HTML. Only `http(s)` and relative URLs from the JSON are used. External links use `rel="noopener noreferrer"`.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. The receipt viewer uses `<dialog>`. Older browsers without it open the receipt in a new tab instead.
