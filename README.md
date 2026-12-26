# Korekt Footwear website

*Korekt shoes for korekt guys.*

The website for Korekt Footwear, Lagos: a shoe catalog where customers pick a shoe and a size, then order on WhatsApp. No database, no payments, no monthly fees. It's a static site built with [Astro](https://astro.build) and can be hosted free on Netlify or Vercel.

- **Add or edit products:** see [HOW-TO-ADD-PRODUCTS.md](HOW-TO-ADD-PRODUCTS.md)
- **WhatsApp number, socials, email, website address:** `src/data/settings.json`

---

## Put the site online for free

The code is already on GitHub. Connect GitHub to **Netlify** (recommended) or **Vercel** once. After that, every change you save on GitHub goes live automatically in about a minute.

### Option A: Netlify (recommended)

1. Go to [netlify.com](https://www.netlify.com) and click **Sign up**. Choose **Sign up with GitHub**.
2. Click **Add new site** → **Import an existing project** → **GitHub**.
3. Allow Netlify to access your repositories, then pick **korekt-footwear**.
4. Netlify reads the settings from the `netlify.toml` file, so you'll see:
   - Build command: `npm run build`
   - Publish directory: `dist`

   Leave them as they are and click **Deploy**.
5. Wait 1–2 minutes. Your site is live at an address like `random-name-123.netlify.app`.
6. Give it a nicer name: **Site configuration** → **Change site name** → e.g. `korekt` → your site becomes `korekt.netlify.app`.
7. **Important:** open `src/data/settings.json` on GitHub and set `siteUrl` to your new address, e.g.

   ```json
   "siteUrl": "https://korekt.netlify.app",
   ```

   Commit the change. This makes link previews on WhatsApp and X, Google results and the sitemap use the right address.

### Option B: Vercel

1. Go to [vercel.com](https://vercel.com) and **Sign up with GitHub**.
2. Click **Add New…** → **Project**, and **Import** the **korekt-footwear** repository.
3. Vercel detects Astro automatically. Click **Deploy**.
4. Your site is live at `korekt-footwear.vercel.app` (or similar).
5. Set `siteUrl` in `src/data/settings.json` to that address, as in step 7 above.

---

## Connect your own domain later (e.g. korekt.ng)

### 1. Buy the domain

- A **.ng** or **.com.ng** domain is sold by Nigerian registrars accredited by NiRA, for example Whogohost, Qservers or Web4Africa. Search for "korekt.ng" or "korekt.com.ng" on their sites.
- A **.com** domain can be bought from Namecheap, Cloudflare, or the same Nigerian registrars.

### 2. Point the domain to your site

**On Netlify:**
1. Open your site → **Domain management** → **Add a domain** → type `korekt.ng` → **Verify** → **Add domain**.
2. Netlify shows you DNS records to add. The simplest way is **Netlify DNS**: Netlify gives you 4 "nameservers" (like `dns1.p01.nsone.net`).
3. Log in to the registrar where you bought the domain, find **Nameservers** (sometimes under "DNS" or "Manage domain"), choose **custom nameservers**, and paste in Netlify's 4 nameservers.
4. Wait. It can take from a few minutes up to 24–48 hours. Netlify sets up HTTPS (the padlock) for free automatically.

**On Vercel:**
1. Open your project → **Settings** → **Domains** → type `korekt.ng` → **Add**.
2. Vercel shows the records to add (usually an **A record** for `korekt.ng` and a **CNAME** for `www`).
3. Add those records in your registrar's **DNS settings**, then wait for Vercel to show "Valid Configuration". HTTPS is free and automatic.

### 3. Update the site address

Set `siteUrl` in `src/data/settings.json` to `https://korekt.ng` and commit.

### 4. Tell Google about the site (optional, recommended)

1. Go to [Google Search Console](https://search.google.com/search-console) → **Add property** → enter your domain and verify it (Netlify/Vercel DNS makes this easy).
2. Under **Sitemaps**, submit `sitemap-index.xml`.
3. Also create a free **Google Business Profile** for Korekt Footwear (Lagos). This helps a lot for searches like "shoes in Lagos".

---

## Run the site on your computer (optional)

You only need this if you want to preview changes before they go live.

1. Install [Node.js](https://nodejs.org) (the "LTS" version, 22 or newer).
2. Open a terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

3. Open <http://localhost:4321> in your browser.
   To check it on your phone, connect the phone to the **same Wi-Fi** and open the "Network" address the terminal shows (like `http://192.168.x.x:4321`).

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Builds the final site into the `dist` folder (this is what Netlify/Vercel run) |
| `npm run preview` | Previews the built site locally |

---

## Where things are

```
src/data/products.json      ← all products (edit this)
src/data/settings.json      ← WhatsApp number, socials, email, site address
src/data/reviews.json       ← home page reviews
src/assets/products/        ← product photos (automatically turned into WebP)
src/pages/                  ← one file per page (index = home)
src/components/             ← header, footer, product card, WhatsApp button…
src/styles/global.css       ← colours, fonts and layout
public/                     ← logo, favicon, link-preview image
korekt-logo/                ← original logo files
```

**Brand:** yellow `#F5C518`, black `#111111`, white `#FFFFFF`, font Montserrat. Text on yellow is always black.
