# How to add and edit products

Everything about your shoes lives in **one file**: `src/data/products.json`.
Photos live in **one folder**: `src/assets/products/`.

You never need to touch any other file to manage products. When you save a change, the website rebuilds itself and the change shows up in about a minute (once the site is on Netlify or Vercel, see `README.md`).

---

## The easiest way: edit on the GitHub website

You don't need any software. Do it from your laptop or phone browser.

1. Go to your repository on github.com and open `src` → `data` → `products.json`.
2. Click the **pencil icon** (Edit) at the top right of the file.
3. Make your change (see the sections below).
4. Click **Commit changes…**, write a short note like "Add Lagos Loafer", and click **Commit changes**.
5. Wait about a minute, then refresh your website.

To add photos on GitHub: open `src` → `assets` → `products`, click **Add file** → **Upload files**, drag your photos in, then click **Commit changes**.

---

## What a product looks like

Each product is a block between `{` and `}`. Here is one, with what each line means:

```json
{
  "id": "KF011",
  "name": "Lagos Loafer",
  "slug": "lagos-loafer",
  "category": "corporate-loafers",
  "price": 30000,
  "oldPrice": 34000,
  "description": "A smart everyday loafer for the office and owambe.",
  "sizes": [
    { "size": 40, "inStock": true },
    { "size": 41, "inStock": true },
    { "size": 42, "inStock": false },
    { "size": 43, "inStock": true },
    { "size": 44, "inStock": true },
    { "size": 45, "inStock": true },
    { "size": 46, "inStock": true }
  ],
  "images": ["lagos-loafer-1.jpg", "lagos-loafer-2.jpg"],
  "isNew": true,
  "featured": false
}
```

| Line | What it means |
|---|---|
| `id` | Your own product code. Any short code, but each product needs a different one. |
| `name` | The name customers see. |
| `slug` | The product's web address: `yoursite.com/product/lagos-loafer/`. Use **lowercase letters and dashes only**, no spaces. Each product needs a different slug. |
| `category` | Must be **exactly one** of: `sneakers`, `slides-palms`, `corporate-loafers`, `boots`, `sandals` |
| `price` | Price in naira, **numbers only**. No ₦ sign, no commas. `30000`, not `₦30,000`. |
| `oldPrice` | *Optional.* The old price, to show a discount (crossed out, with a "-12%" badge). Delete this whole line if there's no discount. |
| `description` | One or two short sentences in clear English. |
| `sizes` | One line per EU size. `true` = in stock, `false` = out of stock (greyed out on the site). |
| `images` | The photo file names, in order. The first one is the main photo. |
| `isNew` | `true` shows a yellow "NEW" badge and puts the shoe in "New arrivals" on the home page. |
| `featured` | `true` means it's one of your best picks (used to fill "New arrivals" and "You may also like"). |

---

## Add a new product

1. **Upload the photos first** to `src/assets/products/` (see "Add photos" below).
2. Open `products.json`.
3. Copy an existing product block, from its `{` to its `}`.
4. Paste it **after** the last product's `}`, and put a **comma** between them, like this:

   ```
     ...
     "featured": false
   },        ← comma here, after the previous product
   {
     "id": "KF011",
     ...
   }
   ]         ← the file still ends with this bracket
   ```

5. Change the details: new `id`, `name`, `slug`, price, sizes, photo names.
6. Save (commit).

**Order matters:** products show on the Shop page in the same order as in the file. Put your best sellers near the top.

---

## Change a price

Find the product, change the number after `"price":`, and save.

```json
"price": 25000,
```

**To start a discount:** add an `oldPrice` line under the price, with the original price:

```json
"price": 25000,
"oldPrice": 28000,
```

**To end a discount:** delete the `"oldPrice": ...,` line.

---

## Mark a size out of stock (or back in stock)

Find the product's `sizes`, and change `true` to `false` for that size:

```json
{ "size": 43, "inStock": false },
```

Change it back to `true` when it's restocked. If **every** size is `false`, the product shows "Sold out" and the button changes to "Ask about restock".

To stop selling a size completely, delete its line (and make sure the last size line has **no comma** after it).

---

## Add photos

1. **Size:** square photos work best (same width and height), at least **900 × 900 pixels**. Any phone photo is fine; just crop it square.
2. **Background:** a plain, light background makes the shoes stand out and looks consistent across the shop.
3. **File type:** `.jpg`, `.png` or `.webp`. Keep each file under 5 MB.
4. **File name:** lowercase, with dashes and no spaces, e.g. `lagos-loafer-1.jpg`, `lagos-loafer-2.jpg`.
5. Upload them to `src/assets/products/`.
6. Put the exact file names in the product's `images` list.

You don't need to shrink or convert photos. The website automatically makes small, fast WebP versions for phones on slow data.

**To replace a placeholder photo:** upload your real photo with **the same file name** as the placeholder (for example `campus-runner-1.jpg`) and GitHub will replace it. Or upload with a new name and update the `images` list.

---

## Remove a product

Delete its whole block from `{` to `}`, and the comma that went with it. You can also delete its photos from the folder (optional).

---

## Other things you can edit the same way

| File | What's in it |
|---|---|
| `src/data/settings.json` | WhatsApp number, phone, email, Instagram, X, TikTok, website address |
| `src/data/reviews.json` | The 3 reviews on the home page. Replace with real customer words and change `"placeholder": true` to `false`. |
| `src/pages/delivery.astro` | Delivery fees, times, payment and exchange details. Replace every `[bracketed]` text. |
| `src/pages/contact.astro` | FAQ answers and opening hours. Replace every `[bracketed]` text. |
| `src/pages/about.astro` | Your brand story |

---

## If something goes wrong

If there's a mistake in the file, the website **won't update**. Your old version stays online, so customers never see a broken site.

On Netlify or Vercel, the failed update shows in red with an error message. The common causes:

- **A missing or extra comma.** Every product block (and every size line) needs a comma after it, **except the last one** in its list.
- **Missing quotes.** Text needs `"double quotes"`; numbers and `true`/`false` don't.
- **"Photo … was not found."** The file name in `images` doesn't exactly match the uploaded file. Check spelling, capital letters and `.jpg` vs `.jpeg`.
- **Wrong category.** It must be one of the five exactly as written above.

Tip: paste the whole file into [jsonlint.com](https://jsonlint.com) and it will point to the exact line with the problem.
