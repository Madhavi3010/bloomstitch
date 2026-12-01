/* =====================================================================
   BLOOMSTITCH: YOUR WEBSITE CONTENT
   =====================================================================
   This is the ONLY file you need to edit. Open it in any text editor
   (Notepad, TextEdit, VS Code), make changes, save, and refresh the page.

   THREE RULES THAT KEEP THE SITE WORKING
   1. Text goes inside "double quotes".  To use a quote inside text, write \"
   2. Every line in a list ends with a comma  ,
   3. Do not delete the brackets  { }  [ ]

   If the page shows a red "content.js has a mistake" box after you save,
   undo your last change (Ctrl+Z / Cmd+Z) and look for a missing quote or comma.

   PHOTOS: put photo files in the "images" folder, then write the name,
   for example  img: "images/tote-bag.jpg"
   Square photos (same width and height) look best for products.
   ===================================================================== */

const CONFIG = {

  // ---------- 1. CONTACT -------------------------------------------------
  WHATSAPP: "919137598564",   // Country code + number. No +, no spaces. India: 91 then your 10 digits.
  EMAIL: "moremadhavi157@gmail.com", // Leave "" to hide
  SOCIALS: [                   // Delete a line to hide it. Copy a line to add one.
    { name: "Instagram", url: "https://www.instagram.com/madhavi__more" }
  ],

  // ---------- 2. TOP OF THE PAGE -----------------------------------------
  HERO_TITLE: "Painted, stitched and sculpted by hand.",
  HERO_TEXT: "Fabric painting and embroidery. Lippan art and clay jewellery. Every Bloomstitch piece is made one at a time.",
  HERO_IMAGE: "images/hero.jpg",              // A wide photo, e.g. "images/hero.jpg". Leave "" for the colour background.

  // ---------- 3. CART REWARDS (set an amount to 0 to switch it off) -------
  FREE_SHIPPING_AT: 999,
  DISCOUNT_AT: 2000, DISCOUNT_PERCENT: 10,
  GIFT_AT: 2500, GIFT_TEXT: "a free mystery gift",
  SHIPPING_NOTE: "Shipping cost is confirmed on WhatsApp.", // Shown in the cart when shipping is not free
  ANNOUNCE: "",                // Top strip text. Leave "" to build it from the rewards above.

  // Short points shown in the strip under the top photo
  TRUST: ["Handmade", "Custom orders welcome", "Order on WhatsApp", "Gift-ready packaging"],

  // ---------- 4. YOUR TWO CRAFTS -----------------------------------------
  // key: a short id, never shown (do not change it unless you also change SUBS below)
  // img: background photo for the big tile, e.g. "images/fabric.jpg"
  LINES: [
    { key: "fabric", name: "Fabric & Thread", tagline: "Fabric painting and embroidery on cloth you can wear, hang and gift.", emoji: "🎨", img: "" },
    { key: "clay",   name: "Clay",            tagline: "Lippan art and clay jewellery, shaped and finished by hand.",           emoji: "🏺", img: "" }
  ],

  // ---------- 5. PRODUCT TYPES -------------------------------------------
  // line: must be "fabric" or "clay" (a key from LINES above)
  // custom: the text on the "Made just for you" card
  SUBS: [
    { key: "fabric-painting", line: "fabric", name: "Fabric painting", emoji: "🎨", img: "", desc: "Hand-painted designs on fabric.", custom: "Painted designs on tote bags, dupattas, kurtas or your own fabric." },
    { key: "embroidery",      line: "fabric", name: "Embroidery",      emoji: "🪡", img: "", desc: "Thread work, stitched slowly.",    custom: "Embroidered hoops, names, flowers and keepsake gifts." },
    { key: "lippan",          line: "clay",   name: "Lippan art",      emoji: "🪞", img: "", desc: "Clay and mirror wall art.",        custom: "Lippan nameplates and wall pieces in your size and colours." },
    { key: "jewellery",       line: "clay",   name: "Clay jewellery",  emoji: "🌸", img: "", desc: "Earrings and rakhis in clay.",   custom: "Earrings in your favourite shapes and colours, or a custom clay rakhi." }
  ],

  // ---------- 6. WHY BLOOMSTITCH -----------------------------------------
  FEATURES: [
    { icon: "🤲", title: "Made by hand",     text: "Every piece is painted, stitched or shaped by us, one at a time." },
    { icon: "🎁", title: "Made for gifting", text: "Packed with care and ready to give. Ask us to add a handwritten note." },
    { icon: "✨", title: "Made your way",    text: "Choose your colours and size. We make it to order." }
  ],

  // ---------- 7. OUR STORY -----------------------------------------------
  ABOUT_IMAGE: "images/about-madhavi.jpg",             // Optional photo of you or your workspace, e.g. "images/me.jpg"
  ABOUT_TEXT: "Bloomstitch began at a kitchen table with a paintbrush, a needle and a lump of clay. Today it is a small studio making pieces that feel personal: painted, stitched and shaped by hand, one at a time.",

  // ---------- 8. CUSTOMER REVIEWS ----------------------------------------
  // This section stays HIDDEN until you add at least one real message from a customer.
  // To add one, remove the two slashes // at the start of a line below and change the words.
  TESTIMONIALS: [
    // { text: "Paste the customer's message here.", name: "Customer name, City" },
    // { text: "Paste another message here.", name: "Customer name, City" },
  ],

  // ---------- 9. QUESTIONS (FAQ) -----------------------------------------
  FAQ: [
    { q: "How long does an order take?",  a: "Ready pieces ship in 2 to 3 days. Custom pieces take longer, and we confirm the date with you on WhatsApp." },
    { q: "Can I order a custom design?",   a: "Yes. Use the Made just for you section and tell us your idea, colours, size and the date you need it by." },
    { q: "How do I pay?",                  a: "After you confirm your order on WhatsApp, we send you a UPI payment link." },
    { q: "How do I care for my piece?",    a: "Fabric pieces: gentle hand wash in cold water. Clay pieces: keep dry and away from heavy knocks." },
    { q: "Can I exchange my order?",       a: "Message us on WhatsApp within 7 days of delivery, with photos, and we will help." }
  ]
};


/* =====================================================================
   10. PRODUCTS
   =====================================================================
   To ADD a product: copy one whole line { ... }, paste it below, change the
   details and give it a NEW id number (every id must be different).
   To REMOVE a product: delete its whole line.

   id        a unique number (it also makes a share link: yoursite.com/#product-3)
   name      product name
   sub       product type: "fabric-painting", "embroidery", "lippan" or "jewellery"
   price     price in rupees, numbers only (no ₹ and no commas)
             write 0 to show "Price on request" (customers ask on WhatsApp)
   desc      one short line about the product

   OPTIONAL (leave out if not needed):
   oldPrice  original price, shown crossed out
   tag       small label, e.g. "New" or "Bestseller"
   best      true = also show in Best sellers (up to 4)
   colors    list of colour choices, e.g. ["Pink", "Blue"]
   img       main photo, e.g. "images/tote.jpg"  (leave "" to show the emoji)
   img2      second photo, shown when the mouse hovers
   photos    more photos for the product gallery, e.g. ["images/a.jpg", "images/b.jpg"]
   soldOut   true = shows "Sold out" and cannot be added to the cart
   ===================================================================== */

const PRODUCTS = [
  { id: 9, name: "Hand-painted cartoon sweatshirt", sub: "fabric-painting", price: 0, tag: "New", best: true,
    desc: "Mint sweatshirt, hand-painted with a pink panther on the back and a detective following paw prints on the front.",
    emoji: "👕", img: "images/sweatshirt-back.jpg", img2: "images/sweatshirt-front.jpg",
    photos: ["images/sweatshirt-panther-closeup.jpg", "images/sweatshirt-detective-closeup.jpg"] },
  { id: 17, name: "Peacock feather & flute painting", sub: "fabric-painting", price: 0, tag: "New", best: true, desc: "A peacock feather and bansuri hand-painted on soft pink fabric, finished with tiny pearls.", emoji: "🪶", img: "images/fabric-peacock-flute.jpg" },
  { id: 10, name: "Minnie jeans pocket",      sub: "fabric-painting", price: 0, tag: "New", desc: "Minnie hand-painted on the back pocket of your jeans.", emoji: "👖", img: "images/work-minnie-jeans.jpg" },
  { id: 11, name: "Pluto painted jeans",      sub: "fabric-painting", price: 0, desc: "Pluto hand-painted on the front of your jeans.", emoji: "👖", img: "images/work-pluto-jeans.jpg" },
  { id: 12, name: "Superman denim jacket",    sub: "fabric-painting", price: 0, desc: "The Superman logo hand-painted on a denim jacket pocket.", emoji: "🧥", img: "images/work-superman-jacket.jpg" },
  { id: 13, name: "Avengers white denim",     sub: "fabric-painting", price: 0, desc: "The Avengers logo hand-painted on a white denim jacket.", emoji: "🧥", img: "images/work-avengers-denim.jpg" },
  { id: 14, name: "Iron Man T-shirt",         sub: "fabric-painting", price: 0, desc: "Iron Man hand-painted on a red T-shirt.", emoji: "👕", img: "images/work-ironman-tee.jpg" },
  { id: 3, name: "Embroidered hoop art",  sub: "embroidery",      price: 649,  desc: "A 6 inch hoop of stitched flowers, ready to hang.", emoji: "🌼", img: "", colors: ["Cream", "Sage", "Lavender"] },
  { id: 4, name: "Embroidered name patch", sub: "embroidery",     price: 349,  tag: "New", desc: "Any name, stitched in your favourite colour.", emoji: "🧵", img: "" },
  { id: 15, name: "Radhe Radhe Lippan panel", sub: "lippan", price: 0, tag: "New", best: true, desc: "Radha and Krishna in raised clay outlines with mirror work and a mirror border.", emoji: "🪞", img: "images/lippan-radha-krishna.jpg" },
  { id: 16, name: "Lotus Lippan coaster",     sub: "lippan", price: 0, tag: "New", desc: "A palm-sized round lotus in red and orange with tiny mirrors.", emoji: "🪷", img: "images/lippan-lotus-round.jpg" },
  { id: 18, name: "Sunflower clay earrings", sub: "jewellery", price: 0, tag: "New", best: true, desc: "Bright yellow sunflower studs with a textured centre, glossy finish.", emoji: "🌻", img: "images/model-sunflower-earrings.jpg", img2: "images/card-sunflower-earrings.jpg", photos: ["images/clay-sunflower-earrings.jpg"] },
  { id: 19, name: "Grape clay earrings",     sub: "jewellery", price: 0, tag: "New", desc: "Purple grape bunch studs with green leaves. Light and playful.", emoji: "🍇", img: "images/model-grape-earrings.jpg", img2: "images/card-grape-earrings.jpg", photos: ["images/clay-grape-earrings.jpg"] },
  { id: 20, name: "Seashell clay earrings",  sub: "jewellery", price: 0, tag: "New", desc: "Pink seashell studs with ridged detail, made for beach days.", emoji: "🐚", img: "images/model-seashell-earrings.jpg", img2: "images/card-seashell-earrings.jpg", photos: ["images/clay-seashell-earrings.jpg"] },
  { id: 21, name: "Starfish clay earrings",  sub: "jewellery", price: 0, tag: "New", desc: "Deep blue starfish studs with white dots and a silver shimmer.", emoji: "⭐", img: "images/model-starfish-earrings.jpg", img2: "images/card-starfish-earrings.jpg", photos: ["images/clay-starfish-earrings.jpg"] },
  { id: 22, name: "Superman clay rakhi",     sub: "jewellery", price: 0, tag: "Rakhi", desc: "A handmade clay Superman rakhi on a beaded thread, for your superhero brother.", emoji: "🎀", img: "images/clay-superman-rakhi.jpg" },
  { id: 23, name: "Red hand-painted earrings",  sub: "jewellery", price: 0, tag: "New", desc: "Round red drops with white hand-painted waves and dots. Light, bold and festive.", emoji: "🔴", img: "images/clay-red-round-earrings.jpg" },
  { id: 24, name: "Black & red pearl earrings", sub: "jewellery", price: 0, tag: "New", desc: "Half-moon drops in black and red with gold dots and white pearl danglers.", emoji: "🌙", img: "images/clay-black-red-pearl-earrings.jpg" },
  { id: 25, name: "Tulip pearl earrings",       sub: "jewellery", price: 0, tag: "New", desc: "Pink tulip buds edged in gold, finished with a pearl drop.", emoji: "🌷", img: "images/clay-tulip-pearl-earrings.jpg" },
  { id: 26, name: "Blue shell pearl earrings",  sub: "jewellery", price: 0, tag: "New", desc: "Royal blue ridged shells with shimmer, a pearl and gold hooks.", emoji: "🐚", img: "images/clay-blue-shell-pearl-earrings.jpg" },
  { id: 27, name: "Green sunburst earrings",    sub: "jewellery", price: 0, tag: "New", desc: "Metallic green half-moons with a white hand-painted sun.", emoji: "☀️", img: "images/clay-green-sun-earrings.jpg" },
  { id: 28, name: "Swirl clay earrings",        sub: "jewellery", price: 0, tag: "New", desc: "Soft blue swirl studs with a pink spiral.", emoji: "🌀", img: "images/model-swirl-earrings.jpg", img2: "images/card-swirl-earrings.jpg", photos: ["images/clay-swirl-earrings.jpg"] },
  { id: 29, name: "Octopus clay earrings",      sub: "jewellery", price: 0, tag: "New", desc: "Cute purple octopus studs with googly eyes and silver curls.", emoji: "🐙", img: "images/model-octopus-earrings.jpg", img2: "images/card-octopus-earrings.jpg", photos: ["images/clay-octopus-earrings.jpg"] },
];


/* =====================================================================
   11. OUR WORK (photo gallery)
   =====================================================================
   Pieces you have made, shown as a photo grid. Customers tap one to see
   it bigger, then "Want one like this?" opens WhatsApp.
   To ADD: copy a line, change the photo and title.  To REMOVE: delete the line.
   To hide the whole section: delete every line (keep the [ ]).

   img    photo file, e.g. "images/my-piece.jpg"  (square photos look best)
   title  short name shown on the photo
   type   the group it shows under: "Fabric painting", "Clay jewellery" or "Lippan art"
          (groups always appear in that order; put a new line inside its group below)
   desc   optional one line
   ===================================================================== */

const WORK = [
  // ---- FABRIC PAINTING ----
  { img: "images/sweatshirt-back.jpg",         title: "Pink panther sweatshirt", type: "Fabric painting", desc: "Hand-painted on the back of a mint sweatshirt." },
  { img: "images/sweatshirt-detective-closeup.jpg", title: "Detective with paw prints", type: "Fabric painting", desc: "The front of the same sweatshirt." },
  { img: "images/fabric-peacock-flute.jpg",    title: "Peacock feather & flute",  type: "Fabric painting", desc: "Painted on pink fabric with tiny pearls." },
  { img: "images/work-minnie-jeans.jpg",       title: "Minnie on a jeans pocket", type: "Fabric painting", desc: "Painted on the back pocket of jeans." },
  { img: "images/work-pluto-jeans.jpg",        title: "Pluto on jeans",           type: "Fabric painting", desc: "Painted on the front of jeans." },
  { img: "images/work-superman-jacket.jpg",    title: "Superman denim jacket",    type: "Fabric painting", desc: "Painted on a denim jacket pocket." },
  { img: "images/work-avengers-denim.jpg",     title: "Avengers on white denim",  type: "Fabric painting", desc: "Painted on a white denim jacket." },
  { img: "images/work-ironman-tee.jpg",        title: "Iron Man T-shirt",         type: "Fabric painting", desc: "Painted on a red T-shirt." },
  // ---- CLAY JEWELLERY ----
  { img: "images/clay-sunflower-earrings.jpg",  title: "Sunflower earrings",       type: "Clay jewellery", desc: "Yellow sunflower studs on our BloomStitch card." },
  { img: "images/clay-grape-earrings.jpg",      title: "Grape earrings",           type: "Clay jewellery", desc: "Purple grape bunch studs." },
  { img: "images/clay-seashell-earrings.jpg",   title: "Seashell earrings",        type: "Clay jewellery", desc: "Pink seashell studs." },
  { img: "images/clay-starfish-earrings.jpg",   title: "Starfish earrings",        type: "Clay jewellery", desc: "Blue starfish studs with shimmer." },
  { img: "images/clay-superman-rakhi.jpg",      title: "Superman rakhi",           type: "Clay jewellery", desc: "Clay rakhi on a beaded thread." },
  { img: "images/clay-red-round-earrings.jpg",        title: "Red hand-painted earrings",  type: "Clay jewellery" },
  { img: "images/clay-black-red-pearl-earrings.jpg",  title: "Black & red pearl earrings", type: "Clay jewellery" },
  { img: "images/clay-tulip-pearl-earrings.jpg",      title: "Tulip pearl earrings",       type: "Clay jewellery" },
  { img: "images/clay-blue-shell-pearl-earrings.jpg", title: "Blue shell pearl earrings",  type: "Clay jewellery" },
  { img: "images/clay-green-sun-earrings.jpg",        title: "Green sunburst earrings",    type: "Clay jewellery" },
  { img: "images/clay-swirl-earrings.jpg",            title: "Swirl earrings",             type: "Clay jewellery" },
  { img: "images/clay-octopus-earrings.jpg",          title: "Octopus earrings",           type: "Clay jewellery" },
  // ---- LIPPAN ART ----
  { img: "images/lippan-radha-krishna.jpg",    title: "Radhe Radhe Lippan panel", type: "Lippan art", desc: "Radha and Krishna with mirror work." },
  { img: "images/lippan-lotus-round.jpg",      title: "Lotus Lippan coaster",     type: "Lippan art", desc: "Round lotus with tiny mirrors." }
];
