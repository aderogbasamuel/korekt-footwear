# Prompt for Claude Code: build the Korekt website

Copy everything below the line into Claude Code, run from the folder where you want the site built. Fill in the [brackets] first, or leave them: the prompt tells Claude Code to use placeholders.

---

Build a website for **Korekt Footwear**, a new shoe brand in Lagos, Nigeria. Its job is to show the catalog and send orders to WhatsApp. There's no online payment yet.

## The brand

- **Name:** Korekt (full name: Korekt Footwear). From the Nigerian pidgin "korekt guy": solid, legit, stylish.
- **Tagline:** "Korekt shoes for korekt guys."
- **Customers:** students and young working men in Nigeria, mostly browsing on phones, often on slow mobile data.
- **What we sell:** everyday shoes in five categories: sneakers, slides and palms, corporate and loafers, boots, sandals.
- **Voice:** confident, friendly, a little playful, with light pidgin in headlines and short lines only ("Shoes wey go carry you from campus to office"). Product details stay in clear English.
- **Colours:** yellow #F5C518, black #111111, white #FFFFFF. Mostly black and white, with yellow as the accent for buttons, highlights and badges.
- **Fonts:** Montserrat (ExtraBold for headings, Regular or Medium for body) from Google Fonts.
- **Logo:** the files are in `korekt-logo/` (`korekt-icon.svg`, `korekt-badge.svg`, `korekt-lockup.svg`). Copy them into the site's assets. Use the lockup in the header on desktop, the icon on mobile, and the icon as the favicon.

## Pages

1. **Home**
   - Hero: a big headline ("Korekt shoes for korekt guys."), a short subline, and two buttons: "Shop now" and "Order on WhatsApp".
   - Category tiles for the five categories.
   - "New arrivals": 4–8 products.
   - "Why Korekt": three short points (quality you can trust, fair prices, fast delivery).
   - How to order in 4 steps: pick your shoe → send your size on WhatsApp → pay or confirm delivery → receive.
   - Reviews section with 3 placeholder testimonials, clearly marked in the code as placeholders to replace with real ones.
   - Instagram, X and TikTok links.
2. **Shop**: every product in a grid, with filter buttons by category, a price sort (low to high, high to low), and a search box.
3. **Product page** (one per product, generated from the data)
   - Photo gallery (main image plus thumbnails), name, price in naira (₦25,000 format), category, short description.
   - Size picker (EU sizes, for example 40–46). Sizes out of stock are greyed out.
   - A big "Order on WhatsApp" button that opens WhatsApp with a pre-filled message: "Hi Korekt, I want to order: [product name], size [size], ₦[price]. [page link]". The button stays disabled until a size is picked.
   - "You may also like": 4 products from the same category.
4. **About**: the Korekt story and what the name means. Write 2–3 short paragraphs in the brand voice, marked as a draft to edit.
5. **Delivery and returns**: Lagos delivery, nationwide delivery, payment options (transfer or pay on delivery in selected areas), and an exchange policy. Mark every detail as a placeholder to fill in.
6. **Contact**: WhatsApp button, phone, Instagram, X and TikTok links, and a simple FAQ (sizes, delivery time, payment, exchanges).

## Products must be easy to edit

The owner isn't a developer and will add products often.

- Keep all products in one file, `products.json` (or a similar data file), with the fields: id, name, slug, category, price, oldPrice (optional, for showing a discount), description, sizes (each with in stock true or false), images, isNew, featured.
- Add 10 sample products across the five categories, with placeholder images (simple neutral shoe placeholders, not copied brand photos).
- Write a short `HOW-TO-ADD-PRODUCTS.md` explaining in plain words how to add a product, change a price, mark a size out of stock and add photos.

## Settings in one place

Put these in one config file so they're easy to change:

- WhatsApp number: [234XXXXXXXXXX] (international format, no plus sign)
- Instagram: [@korektfootwear]
- X: [@korektfootwear]
- TikTok: [@korektfootwear]
- Phone or email: [optional]

## Technical requirements

- **Stack:** a static site that's simple to host for free. Use Astro, or plain HTML, CSS and JavaScript if that's simpler. No database and no paid services.
- **Mobile first:** designed for phones around 360–414px wide first, then tablet and desktop.
- **Fast on slow data:** optimised images (WebP, lazy-loaded), minimal JavaScript, no heavy libraries. Aim for a Lighthouse score of 90+ on mobile.
- **WhatsApp:** a floating WhatsApp button on every page, bottom right.
- **SEO:** a proper title and meta description on every page, Open Graph tags using the logo so links shared on WhatsApp and X show a preview, product structured data, a sitemap and robots.txt. Target searches like "shoes in Lagos", "men's shoes Lagos" and "sneakers Nigeria".
- **Accessibility:** alt text on images, good colour contrast (black text on the yellow, never white), keyboard-friendly buttons.
- **No fake claims:** don't invent reviews, stock numbers or delivery promises as if they were real. Use clearly marked placeholders.

## Deployment

When the site works:

1. Run it locally so I can check it on my phone and desktop.
2. Add a `README.md` with step-by-step instructions for putting it online for free on Netlify or Vercel, and for connecting a custom domain later (for example korekt.ng).

## How to work

- First show me a short plan (structure, stack, pages), then build.
- Build the home page first so I can check the look before the other pages.
- At the end, list everything still marked as a placeholder that I need to fill in.
