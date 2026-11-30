# How to edit your Bloomstitch website

You only ever need to edit **one file: `content.js`**.
Leave `index.html` alone. It runs the website.

```
bloomstitch/
├── index.html      ← the website (do not edit)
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

## How to open and save the file

- **Windows:** right-click `content.js`, then **Open with > Notepad**.
- **Mac:** right-click, then **Open With > TextEdit**. In TextEdit, open **Format > Make Plain Text** first.
- Better, and free: install **VS Code** (code.visualstudio.com). It colours the text so mistakes are easy to spot.

After saving, refresh the website in your browser to see the change.

---

## The 3 rules that keep the site working

| Rule | Right ✅ | Wrong ❌ |
|---|---|---|
| Text stays inside double quotes | `name: "Clay pendant"` | `name: Clay pendant` |
| Every item in a list ends with a comma | `{ ... },` | `{ ... }` *(followed by another item)* |
| Prices are plain numbers | `price: 599` | `price: "₹599"` |

**Something broke?** If you see a red box saying *"content.js has a mistake"*, press **Ctrl+Z** (Mac: **Cmd+Z**) to undo your last change, save, and refresh.

---

## Common jobs

### Change a price
Find the product and change the number: `price: 799` → `price: 849`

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
- Photos you can also set: `HERO_IMAGE` (wide, top of page), `img` in `LINES` (big craft tiles), `img` in `SUBS` (custom order cards), `ABOUT_IMAGE` (you or your studio).
- To show a photo when your link is shared on WhatsApp or Instagram, add a photo named `share.jpg` (1200 × 630) to the `images` folder.

If a photo name is wrong, the product shows its emoji instead, so nothing looks broken.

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

## Putting the website online (free)

**Easiest: Netlify Drop**
1. Go to **app.netlify.com/drop**
2. Drag the whole `bloomstitch` folder onto the page
3. You get a link straight away. Create a free account to keep it and pick a name.
4. To update the site later, drag the folder again.

**Other free options:** GitHub Pages, Cloudflare Pages.
**Your own name** (like bloomstitch.in) can be bought from any domain seller and connected in Netlify's settings.

---

## Quick checklist after each edit

- [ ] Page loads with no red box
- [ ] No red "Setup note" bar at the top
- [ ] New product shows in the Shop with the right photo and price
- [ ] Add it to the cart, tap **Send order on WhatsApp**, and check the message
