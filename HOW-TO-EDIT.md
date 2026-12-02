# How to edit your Bloomstitch website

You only ever need to edit **one file: `content.js`**.
Leave `index.html` alone. It runs the website.

```
bloomstitch/
├── index.html      ← the website (do not edit)
├── README.md       ← short summary shown on GitHub
├── content.js      ← YOUR text, prices, products, photos (edit this)
├── images/         ← put your photos here
└── HOW-TO-EDIT.md  ← this guide
```

---

## Before you go live (5 minutes)

1. **WhatsApp number.** In `content.js`, change `WHATSAPP: "919999999999"` to your number.
   Write 91 and then your 10 digits, with no `+` and no spaces. Example: `"919876543210"`.
   *Until you do this, a red "Setup note" bar appears at the top of the site, and orders will not reach you.*
2. **Email.** Change `EMAIL`, or set it to `""` to hide it.
3. **Our story.** Change `ABOUT_TEXT` to 2 or 3 lines about you.
4. **Products.** Replace the example products with your real ones (see below).
5. **Reviews.** Add real customer messages under `TESTIMONIALS`. The section stays hidden until you add one.
6. **FAQ.** Read each answer and make sure it matches how you work.

---

## How to edit (from any computer or phone)

Your website lives in your GitHub account, so nothing is stored only on your computer.

1. Sign in at **github.com** and open your **bloomstitch** repository.
2. Click **`content.js`**, then click the **pencil icon ✏️** (top right of the file).
3. Make your change.
4. Click the green **Commit changes** button, then **Commit changes** again.
5. Wait about 1 minute, then refresh your website. Your change is live.

**Change not showing?** The site always loads the newest `content.js`, so price and product changes show about a minute after you save. If a *photo* you replaced (same file name) still looks old, refresh with **Ctrl+Shift+R**, or give the new photo a new name.

**Made a mistake?** Every save is kept. On the `content.js` page, click **History** to see older versions, open one, and copy its text back.

**Add photos:** open the **images** folder, click **Add file → Upload files**, drag your photos in, then click **Commit changes**.

---

## The 3 rules that keep the site working

| Rule | Right ✅ | Wrong ❌ |
|---|---|---|
| Text stays inside double quotes | `name: "Clay pendant"` | `name: Clay pendant` |
| Every item in a list ends with a comma | `{ ... },` | `{ ... }` *(followed by another item)* |
| Prices are plain numbers | `price: 599` | `price: "₹599"` |

**Something broke?** If the website shows a red box saying *"content.js has a typing mistake"*, it tells you the line number. Fix that line on GitHub, or open **History** and go back to the last working version.

---

## Common jobs

### Change a price
Find the product and change the number: `price: 799` → `price: 849`

### Don't have a price yet?
Write `price: 0`. The product shows **"Price on request"** and customers can ask you on WhatsApp.

### Put a product on sale
Add the old price: `price: 649, oldPrice: 799,`
The old price shows with a line through it.

### Mark something sold out, or back in stock
Sold out: add `soldOut: true,`
Back in stock: delete `soldOut: true,`

### Add a new product
1. Copy a whole product line, from `{` to `},`
2. Paste it as a new line inside the `PRODUCTS` list
3. Change the **id** to a number no other product uses
4. Change the name, price, description and photo

```js
{ id: 9, name: "Painted cushion cover", sub: "fabric-painting", price: 899, desc: "16 inch cotton cover, painted by hand.", emoji: "🛋️", img: "images/cushion.jpg" },
```

`sub` must be one of: `"fabric-painting"`, `"embroidery"`, `"lippan"`, `"jewellery"`.

### Remove a product
Delete its whole line, from `{` to `},`

### Show a product in "Best sellers"
Add `best: true,` (the first 4 are shown).

### Give a product colour choices
Add `colors: ["Pink", "Blue", "Natural"],`
Customers pick a colour before adding it to the cart, and the colour is included in the WhatsApp order.

### Add a small label
Add `tag: "New",` or `tag: "Bestseller",` or `tag: "Only 2 left",`

---

## Adding photos

1. Copy the photo into the `images` folder.
2. Give it a simple name: lowercase, no spaces. `tote-bag.jpg` ✅  `IMG 2034 (1).JPG` ❌
3. In `content.js`, write the path: `img: "images/tote-bag.jpg"`

**Tips**
- Products: **square** photos (for example 1000 × 1000) in good daylight.
- Keep each photo under about 300 KB so the site loads fast on phones. You can shrink photos for free at squoosh.app.
- `img2` is a second photo that appears when someone hovers over the product.
- `photos: ["images/a.jpg", "images/b.jpg"]` adds more photos. Customers tap through them when they open the product.
- Photos you can also set: `HERO_IMAGE` (wide, top of page), `img` in `LINES` (big craft tiles), `img` in `SUBS` (custom order cards), `ABOUT_IMAGE` (you or your studio).
- To show a photo when your link is shared on WhatsApp or Instagram, add a photo named `share.jpg` (1200 × 630) to the `images` folder.

If a photo name is wrong, the product shows its emoji instead, so nothing looks broken.

---

## Our work (photo gallery)

At the bottom of `content.js` is the `WORK` list: photos of pieces you have made.
To add one, upload the photo to `images`, then copy a line and change it:

```js
{ img: "images/my-new-piece.jpg", title: "Daisy tote bag", type: "Fabric painting", desc: "Painted on a canvas tote." },
```

Customers tap a photo to see it bigger and swipe through the rest. **"Want one like this?"** opens WhatsApp with that piece's name.

---

## Top slideshow

The slides at the top are in `HERO_SLIDES` in `content.js`. Each slide has a photo, a heading, a line of text and a shop button:

```js
{ img: "images/hero-lippan.jpg", title: "Lippan art for your walls.", text: "Clay and mirror work...", button: { label: "Shop Lippan art", sub: "lippan" } },
```

- Use wide photos with **empty space on the left**, where the text sits.
- `sub` picks which products the button shows: `"fabric-painting"`, `"jewellery"` or `"lippan"`.
- Change the speed with `SLIDE_SECONDS`.

---

## Cart rewards

```js
FREE_SHIPPING_AT: 999,
DISCOUNT_AT: 2000, DISCOUNT_PERCENT: 10,
GIFT_AT: 2500, GIFT_TEXT: "a free mystery gift",
```

Change the amounts, or set one to `0` to switch it off. The top strip and the cart progress bar update by themselves.

---

## Sharing a product link

Open any product and tap **"Copy link to this product"**. The link opens the website straight to that product, which is handy for Instagram stories and WhatsApp status.
You can also type it yourself: `yourwebsite.com/#product-3` (3 is the product's id).

---

## How orders work (what your customers see)

1. The customer adds items to the cart. The cart is saved on their phone, so it is still there if they come back later.
2. They tap **Send order on WhatsApp**. WhatsApp opens with a ready message listing the items, colours, quantities, discount, total, name and city.
3. You reply, confirm the details and send a UPI link.

No payment happens on the website, so there is nothing to set up.

---

## Your website address

The site is published free by **GitHub Pages** at:
`https://YOUR-USERNAME.github.io/bloomstitch/`

**Using your own name** (like bloomstitch.in): buy it from any domain seller, then in GitHub open **Settings → Pages → Custom domain** and follow the steps shown there.

---

## Quick checklist after each edit

- [ ] Wait 1 minute after saving, then refresh
- [ ] Page loads with no red box
- [ ] No red "Setup note" bar at the top
- [ ] New product shows in the Shop with the right photo and price
- [ ] Add it to the cart, tap **Send order on WhatsApp**, and check the message
