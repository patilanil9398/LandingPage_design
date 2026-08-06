# Picky Assist — Landing Page Design Teardown

A complete reverse-engineered design specification of **https://pickyassist.com**, captured from the live page on **4 August 2026**.

Everything below was derived from the shipped artefacts, not from screenshots or guesswork: 2.5 MB of HTML, 1.36 MB of CSS across 43 inline blocks, 756 uniquely-styled Elementor elements, and the plugin stylesheets that drive the motion. Where a value is stated, it is the value in the CSS. Where something could not be recovered, Part 8 says so explicitly.

> **Scope note.** This documents the landing page (`/`, WordPress page ID 4389) and the header/footer templates it shares with the rest of the site. The 101 internal pages it links to are mapped in Part 5 but not themselves specified.

---

## Part 1 — Platform & architecture

The site is not custom-built. Knowing the stack tells you exactly which constraints shaped the design.

| Layer | What is running |
|---|---|
| CMS | WordPress 6.8.6 |
| Theme | Hello Elementor 3.4.5 (a deliberately minimal, near-styleless base) |
| Page builder | Elementor 3.33.4 + Elementor **Pro** 3.33.2 |
| Global style source | **Elementor Kit 7** (`.elementor-kit-7`) — holds the global colour + type tokens |
| Nav / mega menus | **ElementsKit Lite 3.7.7** (`elementskit-navbar-nav`, `elementskit-megamenu-panel`) |
| Tabs / testimonials / wrapper-links | **Essential Addons for Elementor Lite 6.5.3** (`eael-*`) |
| Sticky header behaviour | **Sticky Header Effects for Elementor 2.1.5** (`she-header`) |
| Modals | **Popup Maker 1.21.5** (`pum-*`) |
| Lightbox | Fancybox (`@fancyapps/ui`, jsDelivr CDN) |
| Analytics / tracking | Google Tag Manager `GTM-K2M93KL`, gtag `G-8QCGSJKG12`, FirstPromoter `cid: hin3dnyj` |
| Fonts | Google Fonts — **Inter Tight**, weights 100–900 incl. italics, `display=swap` |

**Architectural consequence.** The page is one Elementor document (`elementor-page-4389`) whose CSS is printed **inline** rather than to `wp-content/uploads/elementor/css/` — which is why the HTML document is 2.5 MB. The header, footer and each of the five mega-menu panels are *separate* Elementor templates injected into the page, each carrying its own scoped stylesheet:

| Template | Post ID | CSS scope | Role |
|---|---|---|---|
| Header | 1789 | `.elementor-1789` | Sticky bar |
| Products mega menu | 7914 | `.elementor-7914` | Panel |
| Industries mega menu | 1915 | `.elementor-1915` | Panel |
| Solutions mega menu | 3483 | `.elementor-3483` | Panel |
| Problems We Solve mega menu | 5545 | `.elementor-5545` | Panel |
| Resources mega menu | 3529 | `.elementor-3529` | Panel |
| Free Tools mega menu | 3657 | `.elementor-3657` | Panel |
| Footer | 15 | `.elementor-15` | Footer |
| Landing page body | 4389 | `.elementor-4389` | 1162 rules |

**Widget census for the landing page** — the vocabulary the whole design is built from:

| Widget | Count | What it renders |
|---|---:|---|
| `heading` | 94 | Every H1–H6 and most stat numbers |
| `elementskit-icon-box` | 79 | The dominant card: icon + title + description |
| `icon-list` | 57 | Benefit/feature bullet lists |
| `image` | 41 | Screenshots, logos, badges |
| `text-editor` | 41 | Body paragraphs |
| `elementskit-button` | 32 | **The primary pill CTA** |
| `elementskit-heading` | 25 | Headings with mixed-colour spans |
| `icon-box` | 23 | Secondary card variant |
| `nested-carousel` | 11 | All carousels |
| `icon` | 9 | Standalone glyphs |
| `button` | 5 | Elementor-native buttons (3 are popup triggers) |
| `html` | 4 | Custom embeds |
| `counter` | 3 | Animated stat counters |
| `nav-menu` | 2 | Both **hidden** — dead elements |
| `eael-adv-tabs` | 1 | The 8-tab industry switcher |
| `elementskit-testimonial` | 1 | Quote block |
| `social-icons` | 1 | Footer social row |
| `theme-site-logo`, `ekit-nav-menu` | 1 each | Header |

---

## Part 2 — Design system foundations

### 2.1 Colour

Elementor's four global tokens are declared on `.elementor-kit-7`, but **the page barely uses them**. The real palette is hard-coded throughout. Both are given here, because a rebuild needs to know the difference.

**Declared global tokens** (largely vestigial — Elementor defaults, partly overridden):

```css
.elementor-kit-7 {
  --e-global-color-primary:   #78CA0D;
  --e-global-color-secondary: #54595F;
  --e-global-color-text:      #575756;
  --e-global-color-accent:    #61CE70;
}
```

**The palette actually shipped**, ranked by frequency across the page + header + footer CSS:

| Swatch | Hex | Uses | Role |
|---|---|---:|---|
| ⬜ | `#FFFFFF` | 150 | Page and card surface |
| ⬛ | `#14140F` | 126 | **Ink** — near-black, all primary text and headings |
| 🟩 | `#0A3D2A` | 62 | **Deep forest green** — dark bands, outline buttons, footer |
| 🟢 | `#7ECB2A` | 59 | **Leaf green** — the primary CTA and accent colour |
| ⬛ | `#000000` | 32 | True black, incidental |
| 🟢 | `#78CA0D` | 21 | Elementor primary token, where it does surface |
| 🟢 | `#61CE70` | 20 | Elementor accent token |
| 🟥 | `#EC3B3B` | 18 | **Negative red** — "Before Picky Assist", revenue loss |
| ▪️ | `#707070` · `#464646` · `#4F4F4F` | 16 · 14 · 8 | Secondary / muted text |
| ▫️ | `#F2F2F2` · `#DADADA` · `#E2E2E2` | 9 · 6 · 2 | Dividers, borders, disabled surfaces |
| 🌿 | `#D4FFEA` · `#EDFFF3` · `#F0FFF8` · `#F7FBF9` | 6 · 4 · 2 · 1 | **Mint tints** — section washes, header bar |
| 🌸 | `#F9C8C8` · `#FDEBEB` | 6 · 3 | Red tints for negative cards |
| 🟡 | `#F5F5EB` | 6 | Cream wash |
| 🟢 | `#5EC941` · `#98BC46` · `#5A9E00` | 5 · 4 · 2 | Secondary greens |

**The working rule:** *ink on white, leaf green for action, forest green for gravity, mint for calm section separation, red used only to describe the problem.* Red never appears on an interactive control.

### 2.2 Typography

One family does everything: **Inter Tight** (Google Fonts), a condensed-ish grotesque. No secondary face.

| Token | Family | Weight |
|---|---|---|
| Primary (headings) | Inter Tight | 600 |
| Secondary | Inter Tight | 400 |
| Text (body) | Inter Tight | 400 |
| Accent | Inter Tight | 500 |

**Weights actually used in CSS:** 400 (×96), 500 (×81), 700 (×44), 600 (×1). So in practice the page runs on **400 / 500 / 700** — the declared 600 primary token is almost never applied.

**The type scale as shipped** (px, by frequency):

| Size | Uses | Typical role |
|---|---:|---|
| 16 | 103 | Body small, nav links |
| 18 | 102 | Body default, button labels |
| 20 | 60 | Lead body, card titles |
| 24 | 31 | Card headings |
| 46 | 15 | Section H2 |
| 32 | 14 | Sub-headings |
| 15 · 30 · 31 | 13 · 13 · 11 | Captions / mid headings |
| 56 | 11 | Large display |
| 38 · 26 | 10 · 10 | Display / card heading |
| 36 · 22 · 14 · 21 | 7 · 6 · 6 · 5 | Assorted |
| 48 · 47 · 17 | 4 · 4 · 4 | Assorted |
| **90** | 3 | The ROI block's giant stat numbers |
| 60 · 63 · 50 · 42 · 33 · 28 | 3 · 1 · 2 · 3 · 2 · 3 | Display variants |

It is not a tidy modular scale — it is a hand-tuned Elementor scale with many one-off values. Any rebuild should **rationalise this to ~8 steps** (see Part 9).

**Tracking is the signature detail.** Display type is set with negative letter-spacing throughout:

| Value | Uses | Applied to |
|---|---:|---|
| `-2px` | 8 | The largest display headings |
| `-1.827px` | 3 | Hero-scale headings |
| `-1.04px` | 5 | Section H2s |
| `-0.88px` · `-1px` | 1 · 1 | Mid headings |
| `-0.2px` · `-0.22px` · `-0.18px` | 10 · 3 · 3 | Body and small text |
| `-0.35px` · `-0.623px` | 2 · 1 | Assorted |

Tight tracking on large text, gently tight on body. Nothing is positively tracked.

**Line-heights** are set in **px, not unitless** — e.g. `67.2px` on 56px display (1.2), `108px` on 90px (1.2), `33.8px` on 26px (1.3), `25.6px` on 16px (1.6), `24px`/`18px` on small text. The ratio hovers around **1.2 for display, 1.4–1.6 for body**.

### 2.3 Radius

| Value | Uses | Role |
|---|---:|---|
| `15px` | 49 | **The default card radius** — the most common shape on the page |
| `50px` | 17 | **Pill** — every CTA button |
| **`50px 50px 0px 50px`** | 15 | **The signature shape.** A pill-cornered card with one *square* bottom-right corner. This asymmetric notch is the most distinctive form in the whole design language. |
| `16px` | 11 | Secondary cards |
| `0px` | 10 | Full-bleed / square |
| `20px` | 7 | Larger cards |
| `30px` · `25px` · `10px` · `14px` | 4 · 2 · 2 · 1 | Assorted |
| `3px` | 4 | Chips / small tags |
| `0px 0px 169px 169px` | 2 | A deep bottom-arch on a decorative block |

### 2.4 Elevation

Shadows are **soft and very low-contrast** — the design leans on colour blocking, not depth.

| Shadow | Uses | Role |
|---|---:|---|
| `0 0 4.17px rgba(0,0,0,.1)` | 25 | **Default card lift** — barely visible, just a seam |
| `0 0 10px rgba(0,0,0,.1)` | 4 | Slightly stronger card |
| `0 0 9px rgba(0,0,0,.32)` | 4 | The emphasised primary CTA |
| `8px 4px 80px rgba(10,61,42,.1)` | 3 | **Large green ambient glow** — tinted with the forest green, used on hero-scale media |
| `0 0 15px 1px rgba(0,0,0,.14)` | 1 | Floating testimonial card |
| `0 4px 3px rgba(0,0,0,.25)` | 1 | One-off |

### 2.5 Spacing

Container padding values, by frequency: `0` (124), **`20px`** (35), **`30px`** (30), `50px` (11), `25px` (11), `10px` (8), `40px` (6), `35px` (3), `15px` (3), plus one-offs `43 / 63 / 69 / 70 / 130px`.

Flex gaps: `0` (51), **`5px`** (15), **`10px`** (9), `15px` (3), `20px` (2), `40px` (2), and one `0px 46px`.

The effective spacing rhythm is **5 / 10 / 15 / 20 / 25 / 30 / 40 / 50**, i.e. a loose 5px base with a strong 10px step.

Layout direction: `column` (67) vs `row` (47), plus `column-reverse` (3) and `row-reverse` (1) — the reverses are what produce the alternating zig-zag in the product-pillar section.

### 2.6 Grid & breakpoints

```css
.e-con { --container-max-width: 1140px; }               /* desktop */
@media (max-width:1024px) { .e-con { --container-max-width: 1024px; } }  /* tablet  */
@media (max-width:767px)  { .e-con { --container-max-width:  767px; } }  /* mobile  */
```

- **Content column: 1140px.** Sections that need to bleed use `e-con-full`, which drops the max-width entirely.
- **Two breakpoints only:** tablet `≤1024px`, mobile `≤767px`.
- Two non-standard edges exist in hand-written CSS and are easy to miss: **`min-width:768px and max-width:1010px`** (a nav CTA reveal) and **`min-width:783px`** (the WordPress admin-bar offset).
- The ElementsKit nav collapses to the hamburger at **1024px** (`data-responsive-breakpoint="1024"`).

There is also a **global container default** worth knowing, because it silently styles many blocks:

```css
.e-con { background-color:#FFFFFF; border:1px solid #E2E2E2; }
```

---

## Part 3 — The component & button system

### 3.1 Buttons

There are only **two real button forms** on the page, plus a text link. Both are full pills (`border-radius: 50px`), both are `Inter Tight`, both carry an icon on the right.

**Primary — "Get Free Access" / "Read More"** (`elementskit-btn`, e.g. `#ad01748`)

```css
background:#7ECB2A; border:1px solid #7ECB2A; border-radius:50px;
padding:3.5px 6px 3.5px 15px;          /* asymmetric — see note */
font:500 18px "Inter Tight"; color:#FFFFFF; fill:#FFFFFF;
/* icon */  font-size:31px; margin-left:10px;
/* hover */ color:#ffffff; fill:#ffffff;   /* background does NOT change */
```

> **The asymmetric padding is the whole trick.** `3.5px` top/bottom and only `6px` on the right, against `15px` on the left, exists because the icon is a **31px circular badge** that sits flush inside the pill's right end. The pill hugs the badge. This is why the button reads as "label + circular arrow chip" rather than a plain button. Any rebuild that centres the padding will lose the form.

A shadowed variant (`#2c85601`) adds `box-shadow: 0 0 9px rgba(0,0,0,.32)`. On smaller breakpoints the label drops to **16px**.

**Secondary — outline / ghost** (e.g. `#88db54b`, `#a6103cc`)

```css
background:transparent (#02010100)  or  #FFFFFF;
border:1px solid #0A3D2A; border-radius:50px;
padding:7px 8px 7px 18px;
font:400 18px "Inter Tight"; color:#0A3D2A; fill:#0A3D2A;
/* icon */  font-size:24px; margin-left:5px;
/* hover */ background:#FFFFFF; color:#7ECB2A; fill:#7ECB2A; border-color:#020101;
```

Note the hover **inverts the meaning**: the outline button goes from forest green to leaf green on hover — i.e. hover moves it toward the primary colour rather than filling it.

**Mobile-only nav CTAs.** Two menu items become full-width coloured bars in the drawer:

```css
.menu-item-3945, .menu-item-3946 { display:none; }        /* desktop */
@media (…mobile…) { .menu-item-3945, .menu-item-3946 { display:block; } }
.menu-item-3945 { background:#7ECB2A; }   /* Log In       — leaf   */
.menu-item-3946 { background:#0A3D2A; }   /* Get Free Access — forest */
.menu-item-3945 a, .menu-item-3946 a { color:#fff!important; display:block!important; text-align:center; }
```

**Elementor-native buttons (5).** Three of them are **not links at all** — they are Popup Maker triggers with an empty `href`, which is why they look like buttons but navigate nowhere:

| Element | Label | Behaviour |
|---|---|---|
| `#2bc3683` | **Contact Sales** (header) | opens popup `#pum-4436` |
| `#077215d` | **Schedule Meeting** (hero) | opens popup `#pum-4436` |
| `#a6103cc` | **Book a Live Demo** (closing CTA) | opens popup `#pum-4436` |
| `#0352014` | Log In | → `https://app.pickyassist.com/` |
| `#afe930e` | Get Free Access (footer) | → signup, **and it pulses** (§4.4) |

### 3.2 The card system

Three card archetypes cover nearly everything:

1. **Icon box** (`elementskit-icon-box`, ×79) — icon + title + one-line description. The mega-menu items, the industry grid and the free-tools grid are all this. Hover is a **`scale(1.1)` grow** (§4.2).
2. **Benefit list** (`icon-list`, ×57) — a tick/cross glyph plus a phrase. Used for every "Included Features" strip and the Before/After columns; colour-coded green vs red.
3. **Media card** — full-bleed photo with `15px` radius, an overlaid text block, and the whole card wrapped in an `.eael-wrapper-link` anchor so the entire surface is clickable (23 such wrappers on the page).

---

## Part 4 — Motion, interaction & layering

This is the layer most teardowns miss. Every value here is from the shipped CSS/JS config.

### 4.1 Entrance animations

Elementor's scroll-triggered reveals, applied via `data-settings`:

| Animation | Instances | Keyframe |
|---|---:|---|
| `fadeInUp` | 17 (+1 mobile-only) | `from { opacity:0; transform:translate3d(0,100%,0) } to { opacity:1; transform:none }` |
| `fadeIn` | 1 | `from { opacity:0 } to { opacity:1 }` |
| `none` | 11 | explicitly disabled |

**Stagger delays in use:** `0`, `100`, `200`, `300` (×4), `600`, `1000` ms. The 300 ms step is the house default.

### 4.2 Hover effects

**`elementor-animation-grow` — 94 instances.** This single effect carries almost all hover feedback on the page:

```css
.elementor-animation-grow { transition-duration:.3s; transition-property:transform; }
.elementor-animation-grow:hover,
.elementor-animation-grow:focus,
.elementor-animation-grow:active { transform: scale(1.1); }
```

A 10% scale-up over 300 ms — applied to mega-menu items, icon boxes and card tiles alike. It is applied on `:focus` too, so keyboard users get the same feedback.

Beyond that, hover on text and icons is handled by two transitions only: **`color .3s`** (×30) and **`fill .3s`** (×15). There are no colour-shifting card backgrounds, no shadow-lift-on-hover, no translateY.

### 4.3 The sticky header — three distinct states

Driven by *Sticky Header Effects*, configured on `#12507fb` as `she-header-yes she-header-hide-on-scroll-yes`:

```json
{ "transparent": "yes",
  "transparent_on": ["desktop","tablet","mobile"],
  "scroll_distance": 60,
  "scroll_distance_hide_header": 500,
  "she_offset_top": 0,
  "she_width": "100%",
  "she_padding": { "top": 0, "bottom": 0 },
  "hide_header": "yes" }
```

| Scroll position | State | CSS applied |
|---|---|---|
| **0 – 60px** | Transparent, **absolutely positioned**, sits over the hero | `.she-header-transparent-yes { background:rgba(0,0,0,0)!important; position:absolute!important; z-index:99 }` |
| **> 60px** | Solid mint bar, **fixed**, vertical padding collapses to 0 | `.she-header { position:fixed!important; top:0; z-index:9999 }` |
| **> 500px, scrolling down** | **Hidden** — slides fully off-screen; returns on scroll-up | `.headerup { transform:translateY(-110vh)!important; transition:transform .4s ease-in-out }` |

All header transitions run **`all .4s ease-in-out`** (with `margin 0s`). This three-state behaviour is invisible in a static screenshot and is the single most-missed detail of the design.

### 4.4 The pulsing footer CTA

The footer's *Get Free Access* (`#afe930e`, custom CSS id `glowing`) breathes continuously:

```css
div#glowing a.elementor-button { animation: glowing 1300ms infinite; }
@keyframes glowing {
  0%, 100% { background-color:#96d526; box-shadow:0 0 3px  #96d526; }
  50%      { background-color:#68bb59; box-shadow:0 0 15px #68bb59; }
}
```

Note it cycles between **two greens that are not in the core palette** (`#96d526` ↔ `#68bb59`) — an inconsistency worth resolving in a rebuild.

### 4.5 Carousels — 11 instances, three distinct personalities

All are Elementor Pro `nested-carousel` (Swiper 8.4.5).

| Instance | Slides (D/T/M) | Autoplay | Speed | Gap | Offset | Arrows | Pause |
|---|---|---|---|---|---|---|---|
| **Trust bar** `#df55423` | 4 / 3 / 1 | 2000 ms | **100 ms** | 30px | right, 100px | no | on interaction only |
| **Case studies** `#db2a4de` | 4 / 3 / 1 | 4000 ms | 500 ms | 20px | right, 100px | no | hover + interaction |
| **Mega-menu promo** `#1c19c25` | 3 / 3 / **2** | 4000 ms | 500 ms | 20px | right, 100px | **yes** | — |
| **8 × industry panels** | 1 / 1 / 1 | 5000 ms | 500 ms | 10px | none | **yes** | hover + interaction |

Two things stand out. The **trust bar runs at `speed:100`** with a 2000 ms interval — that is effectively a continuous ticker, not a slideshow. And each of the **eight industry-panel carousels contains exactly one slide** yet still declares `autoplay`, `infinite` and `arrows` — the carousel chrome is there but has nothing to cycle.

Arrow skin for the industry carousels (`.lowq`):

```css
.lowq i.icon-chevron-left, .lowq i.icon-chevron-right {
  width:50px; height:50px; display:flex; align-items:center; justify-content:center; color:#7ECB2A; }
@media (max-width:767px) { .lowq .elementor-swiper-button { display:none!important; } }
```

Arrows are **removed entirely on mobile** — those panels become swipe-only.

### 4.6 Tabs

One `eael-adv-tabs` instance drives the industry switcher:

```
data-scroll-on-click="no"  data-scroll-speed="300"
class="eael-advance-tabs eael-tabs-horizontal eael-tab-auto-active active-caret-on"
```

Eight horizontal pill tabs — **Education** (active by default), Real Estate, Automotive, Health, Travel, Finance, Hospitality, IT/SaaS. `active-caret-on` draws a pointer from the active tab down to the panel.

> Note the spelling inconsistency in the source: the tab label reads **Automotive**, while the panel heading inside reads **"Automative"**.

### 4.7 Counters

Three `counter` widgets, all `duration: 2000ms`, counting from 0:

| To | Suffix | Label |
|---:|---|---|
| 7 | `+` | Years in business |
| 50 | — | *(company stat)* |
| 100 | `%` | Data security |

### 4.8 The modal

A single Popup Maker modal, `#pum-4436` (slug **`booking-popup`**, theme 4361 "lightbox"):

```json
{ "triggers":   [{ "type": "click_open" }],
  "size":       "custom",  "custom_width": "97%",  "custom_height": "380px", "custom_height_auto": "1",
  "location":   "center",
  "animation_type": "fade", "animation_speed": "350", "animation_origin": "center top",
  "zindex":     "1999999999",
  "close":      { "overlay_click": false, "esc_press": false },
  "cookies":    [{ "event": "on_popup_close", "name": "pum-4436", "time": "1 month" }] }
```

Fired by the three CTAs listed in §3.1. Its content is **empty in the static DOM** (`<p></p>`) — the booking widget is injected client-side. Two accessibility flags are worth flagging: `aria-modal="false"`, and **both `esc_press` and `overlay_click` are disabled**, so the only way out is the `×` button.

### 4.9 Layering & overlap

- Header: `z-index: 99` while transparent → **`9999`** once fixed. Popup overlay: **`1999999999`**.
- Page content uses only `z-index: 1–4` — overlaps are local, e.g. the floating testimonial card that sits over the industry-panel photo.
- The `.eael-wrapper-link` pattern (23 instances) stretches an anchor across an entire card. One asymmetry: trust-bar slide `#3e2aead` has **no** wrapper link while its siblings do.

### 4.10 Runtime behaviour that changes what is rendered

- **Geolocation currency swap.** The ROI block ships both `₹` and `$` figures in the DOM; `.price-inr` / `.price-usd` are toggled after an **`ipapi.co`** lookup. Both are present in source — only one should ever be visible.
- **GTM** can inject arbitrary UI at runtime.
- **jQuery UI 1.13.3 base theme** is loaded from `code.jquery.com` with no visible consumer on this page.

---

## Part 5 — Information architecture


The landing page alone links to **101 unique internal pages** and **19 external / subdomain destinations** — 120 links in total. This is the whole public site map, exposed from one page.

#### Products — 12

| Label | Path |
|---|---|
| Teambox | `/products/whatsapp-multi-agent-teambox/` |
| Sales CRM | `/products/all-in-one-management-crm/` |
| Chatbot Builder | `/products/whatsapp-nocode-chatbot-builder/` |
| Funnel Builder | `/products/conversational-funnel/` |
| WhatsApp Catalog | `/products/whatsapp-catalog-automation/` |
| WhatsApp Flow | `/products/whatsapp-flows/` |
| Smart Reply | `/products/smart-replies/` |
| WhatsApp Payment Automation | `/products/whatsapp-payment-automation/` |
| Connector | `/products/connector/` |
| AI Mate | `/products/ai-mate/` |
| Broadcaster | `/products/broadcast-messages-on-whatsapp/` |
| Products | `/products/` |

#### Channels — 5

| Label | Path |
|---|---|
| WhatsApp | `/channels/whatsapp-business-api/` |
| Messenger | `/channels/facebook-messenger-integration/` |
| Instagram | `/channels/instagram-direct-message-integration/` |
| Email | `/channels/email-marketing-automation/` |
| Call Tracking (Android) | `/channels/call-tracking-android/` |

#### Integrations — 5

| Label | Path |
|---|---|
| Facebook Lead Ads | `/integrations/get-facebook-leads-in-whatsapp/` |
| Zoho CRM | `/integrations/zoho/` |
| Zapier | `/integrations/zapier/` |
| WhatsMail | `/integrations/whatsmail/` |
| Integration | `/integrations/` |

#### Industries — 17

| Label | Path |
|---|---|
| Education Automate Follow-Ups & Enquiries | `/industries/education/` |
| Real Estate Convert Inquiries to Site Visits. | `/industries/real-estate/` |
| Automotive Sell More Vehicles, Faster. | `/industries/automotive/` |
| Hair Transplant Nurture Leads. Book Consultations. | `/industries/hair-transplant/` |
| Health Get Bookings. Retain Patients | `/industries/health/` |
| Travel Get More Bookings, Hassle-Free. | `/industries/travel/` |
| Finance Capture Leads. Automate Reminders. | `/industries/finance/` |
| Gym & Fitness Drive Renewals. Engage Members. | `/industries/gym-fitness/` |
| Hospitality Delight Guests. Upsell Smarter. | `/industries/hospitality/` |
| IT / SaaS Automate Sales. Scale Support Fast. | `/industries/it-saas/` |
| Water Purifier Remind Service. Collect Payments. | `/industries/water-purifier/` |
| Dental Clinics Follow Up. Reduce No-Shows. | `/industries/dental-clinics/` |
| Salon & Spa Fill Appointments. Increase Repeats. | `/industries/salon-spa/` |
| Dietitians & Apps Personalize Plans. Retain Clients. | `/industries/dietitians-apps/` |
| Laundry Schedule Pick-up. Build Loyalty | `/industries/laundry/` |
| Derma Clinics Convert Inquiries. Retain Patients. | `/industries/derma-clinics/` |
| Sales Faster Closures. Zero Missed Leads. | `/industries/sales/` |

#### Solutions (roles + problems) — 16

| Label | Path |
|---|---|
| Marketing Track ROI. Data Driven Funnels | `/solutions/marketing/` |
| Support Reduce Tickets. Delight Customers. | `/solutions/support/` |
| Accounts Collect Payments. Improve Cash Flow. | `/solutions/accounts/` |
| HR Automate Hiring. Streamline Onboarding. | `/solutions/hr/` |
| Management / Owner Shape the Strategy. Scale Success. | `/solutions/management/` |
| Don’t Know Ad ROI | `/solutions/dont-know-ad-roi/` |
| No Repeat Customers | `/solutions/no-repeat-customers/` |
| Missed Follow-ups | `/solutions/missed-follow-ups/` |
| No Sales Visibility | `/solutions/no-sales-visibility/` |
| Need to Grow Without Hiring | `/solutions/need-to-grow-without-hiring/` |
| Can’t Track Field Team | `/solutions/cant-track-field-team/` |
| Key Staff Quit Suddenly | `/solutions/key-staff-quit-suddenly/` |
| Scattered WhatsApp Conversations | `/solutions/scattered-whatsapp-conversations/` |
| Too Many Support Requests | `/solutions/too-many-support-requests/` |
| Messy Sales Stack | `/solutions/messy-sales-stack-page/` |
| Lost Customers Never Reached | `/solutions/lost-customers-never-reached/` |

#### Case studies — 17

| Label | Path |
|---|---|
| Latest Case Study’s​ | `/case-study/` |
| Education | `/case-study/bizz-international/` |
| Travel | `/case-study/travel-zappy/` |
| Financial Services | `/case-study/nirmal-bang/` |
| Electronics | `/case-study/gold-medal-electricals/` |
| *(image / icon link)* | `/case-study/journey-empires/` |
| *(image / icon link)* | `/case-study/mysa-steam-ironing-whatsapp-crm-automation/` |
| *(image / icon link)* | `/case-study/jbc-express-freight/` |
| Ecommerce | `/case-study/haifabz/` |
| Agriculture | `/case-study/cj-farms-agritech/` |
| *(image / icon link)* | `/case-study/explorlife-kochi/` |
| *(image / icon link)* | `/case-study/mitti-ka-swaad-case-study/` |
| *(image / icon link)* | `/case-study/tanwar-music-case-study/` |
| *(image / icon link)* | `/case-study/trason-traders-case-study/` |
| Logistics & Cargo | `/case-study/jbc-express-freight` |
| NGO Sector | `/case-study/art-of-living/` |
| Healthcare | `/case-study/health-yana-ivf/` |

#### Legal / policy documents — 3

| Label | Path |
|---|---|
| Privacy Policy | `/resources/Privacy-Picky.pdf` |
| GDPR | `/resources/GDPR-Data-Processing-Agreement.pdf` |
| Cancellation & Refund Policies | `/resources/Refund-Policy-Picky-Assist.pdf` |

#### Top-level pages — 26

| Label | Path |
|---|---|
| *(image / icon link)* | `/` |
| Pricing & ROI | `/pricing/` |
| SaaS WhatsApp Widget New | `/whatsapp-widget-saas-platform/` |
| No Call Tracking | `/no-call-tracking/` |
| About Us | `/about-us/` |
| Contact Us | `/contact-us/` |
| Blog | `/blog/` |
| Careers | `/careers` |
| Affiliate Program | `/affilate-partners` |
| Demo Chatbots | `/whatsapp-chatbot-demo/` |
| WhatsApp Pricing Calculator | `/whatsapp-pricing-calculator/` |
| ROI calculator | `/picky-assist-roi-calculator/` |
| *(image / icon link)* | `/health-yana-ivf/` |
| *(image / icon link)* | `/trason-traders-case-study/` |
| *(image / icon link)* | `/jbc-express-freight/` |
| *(image / icon link)* | `/explorlife-kochi/` |
| WhatsApp Button for Website | `/whatsapp-button-generator/` |
| WhatsApp Link | `/whatsapp-qr-code-generator/` |
| Read More | `/why-whatsapp-automation/` |
| Read More | `/why-conversational-crm/` |
| Affiliate Partners | `/affilate-partners/` |
| Picky Assist Vs WATI | `/wati-alternative/` |
| Picky Assist Vs Zoho CRM | `/zoho-crm-alternative` |
| Salesforce Alternative | `/blog/salesforce-crm-alternative/` |
| Excel vs CRM | `/excel-vs-crm/` |
| We’re Hiring | `/careers/` |

#### External & subdomain destinations — 19

| Label | URL |
|---|---|
| Log In | `https://app.pickyassist.com/` |
| Get Free Access | `https://app.pickyassist.com/signup/` |
| Pabbly | `https://help.pickyassist.com/setting-up-guide/setting-up-ad-ons/setting-up-pabbly-connect` |
| Trust & Security | `https://pickyassist.in/terms-conditions/` |
| Help Desk | `https://help.pickyassist.com/` |
| *(image / icon link)* | `https://play.google.com/store/apps/details?id=com.pickyassistcrm&pcampaignid=web_share` |
| *(image / icon link)* | `https://apps.apple.com/in/app/picky-crm/id6745926152` |
| *(image / icon link)* | `https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?p` |
| Roadmap | `https://help.pickyassist.com/general-guidelines/roadmap` |
| *(image / icon link)* | `https://www.youtube.com/watch?v=fmZW2tU9a70` |
| *(image / icon link)* | `https://pickyassist.in/` |
| *(image / icon link)* | `https://www.facebook.com/share/1ChAKCBjaB/` |
| *(image / icon link)* | `https://www.instagram.com/pickyassist?igsh=M3NuMDlyd3phNG9v` |
| *(image / icon link)* | `https://www.linkedin.com/company/pickyassist/` |
| *(image / icon link)* | `https://x.com/pickyassist` |
| *(image / icon link)* | `https://www.youtube.com/pickyassist` |
| Status Page | `http://status.pickyassist.com/` |
| API Documentation | `https://help.pickyassist.com/api-documentation-v2/introduction` |
| Contact Sales | `https://meet.pickyassist.com/team/sales/discovery` |


### Page composition — the section stack

The landing page is **15 stacked sections**. The narrative arc runs: *promise → proof → pain → product → persona → industry → evidence → economics → trust → close.*

| # | Section | Heading (verbatim) | Job it does |
|---:|---|---|---|
| 1 | Header | *(nav)* | Persistent wayfinding + conversion pair |
| 2 | Hero | **Close more deals, faster with WhatsApp + CRM built to scale** | The promise + dual CTA + product shot with video play |
| 3 | Trust bar | **Trusted by 2000+** customers in 80+ countries since 2018 | Immediate credibility, logo/quote ticker |
| 4 | Before / After | **Feel the difference** | Names the pain, red vs green |
| 5 | Manifesto | **Sell more.** Engage faster. Convert better. Retain longer. | Transition into product |
| 6 | Pillar 1 | **WhatsApp automation** | Product line 1 + 5 feature chips |
| 7 | Pillar 2 | **Conversational CRM** | Product line 2 + 5 feature chips |
| 8 | Pillar 3 | **AI Mate** | Product line 3 + 5 feature chips |
| 9 | Personas | **Built for every team** | Sales / Marketing / Support / Operations + quotes |
| 10 | Industries | **Built for your industry.** | 8-tab switcher, 8 panels |
| 11 | Case studies | **Real businesses.** | 10-card carousel of named customers |
| 12 | ROI | **What costs now Vs ROI** | The economic argument, dual-currency |
| 13 | Differentiators | **What makes us different** | Automation-first + privacy pull-quote |
| 14 | Credibility | **Built by experts.** / Official Meta Partner / ISO Certified & GDPR Compliant | Counters + badges |
| 15 | Footer | **Inspired by Problems…** | 7-column sitemap, social, legal, pulsing CTA |

**What the structure tells you.** Proof is placed *before* the product (sections 3–4 precede 6–8), and the economic case is deferred until after all persona and industry qualification. The page asks for the conversion three times — hero, mid-page, footer — and every one of the three "soft" CTAs (*Contact Sales*, *Schedule Meeting*, *Book a Live Demo*) opens the same booking modal rather than navigating away.

---




---

## Part 6 — Header & navigation, in full

*The sticky bar, its three scroll states, the mobile drawer, and all five mega-menu panels — every item, icon, badge and hover state.*



### Sticky header / top navigation bar

**Purpose / role in the page:** Full-bleed sticky brand bar that carries the logo, the 9-item ElementsKit mega-menu nav and the Log In / Get Free Access conversion pair; it hides on scroll-down past 500px and re-shows on scroll-up.

**Elementor container id(s):**
`.ekit-template-content-markup.ekit-template-content-header` › `div.elementor.elementor-1789` (ElementsKit header template, post type `elementskit_template`, ID **1789**)

```
#12507fb  (e-con-full, .she-header-yes .she-header-hide-on-scroll-yes)   ← header root
├── #9daf046   logo cell
│     └── #adc1a04   WIDGET[theme-site-logo]
├── #366a660   nav cell
│     ├── #0afda52   WIDGET[nav-menu]      ← HIDDEN on desktop+tablet+mobile (dead element)
│     └── #60d104b   WIDGET[ekit-nav-menu] ← the live navigation
└── #5688267   CTA cell (elementor-hidden-tablet, elementor-hidden-mobile)
      └── #ee3bc4b
            ├── #2bc3683   WIDGET[button]            "Contact Sales"
            ├── #0352014   WIDGET[button]            "Log In"
            ├── #50fad38   WIDGET[elementskit-button] "Get Free Access"
            └── #543439f   WIDGET[nav-menu]          ← HIDDEN on desktop+tablet+mobile (dead element)
```

---

#### Layout

**#12507fb — header root**

| Property | Desktop (≥1025px) | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| `--display` | `flex` | inherit | inherit |
| `--flex-direction` | `row` | inherit | inherit |
| `--align-items` | `center` | inherit | inherit |
| `--gap` / `--row-gap` / `--column-gap` | `0px 0px` / `0px` / `0px` | inherit | inherit |
| `--flex-wrap-mobile` | `wrap` | `wrap` | `wrap` |
| `--padding-top` / `--padding-bottom` | `10px` / `10px` | `10px` / `10px` | `0px` / `0px` |
| `--padding-left` / `--padding-right` | `20px` / `20px` | `30px` / `30px` | `15px` / `15px` |
| background-color | `#EDFFF3` (mint tint) | same | same |
| `--container-widget-width` | `calc( ( 1 - var( --container-widget-flex-grow ) ) * 100% )` | — | — |
| `--container-widget-height` | `100%` | — | — |
| `--container-widget-flex-grow` | `1` | — | — |
| `--container-widget-align-self` | `stretch` | — | — |

- `e-con-full` → the container is **full-bleed**; the Kit 7 `--container-max-width` (1140px desktop / 1024px tablet / 767px mobile) is **not** applied, so the bar spans 100vw with only the paddings above.
- border: not set · border-radius: not set · box-shadow: not set · min-height: not set · background image/gradient/overlay: not set.
- `width: 100%; max-width: 100%; z-index: 9999` come from `she-header-style.css` via `.she-header-yes`.

**#9daf046 — logo cell**
- `--display:flex; --flex-direction:column;` `--container-widget-width:100%`, `--container-widget-height:initial`, `--container-widget-flex-grow:0`, `--container-widget-align-self:initial`, `--flex-wrap-mobile:wrap`
- `.e-con { --flex-grow:0; --flex-shrink:0; }` — never grows or shrinks.
- padding: `0px` on all four sides (all breakpoints)
- `--width`: **105px** desktop (`@media(min-width:768px)`) → **50%** tablet (`@media(max-width:1024px) and (min-width:768px)`) → **50%** mobile (`@media(max-width:767px)`)

**#366a660 — nav cell**
- `--display:flex; --flex-direction:column;` `--container-widget-width:100%`, `--container-widget-height:initial`, `--container-widget-flex-grow:0`, `--container-widget-align-self:initial`, `--flex-wrap-mobile:wrap`
- `.e-con { --flex-grow:0; --flex-shrink:0; }`
- `--width`: **61%** desktop → **50%** tablet → **50%** mobile
- padding: not set

**#5688267 — CTA cell** (classes `elementor-hidden-tablet elementor-hidden-mobile` → **desktop only**)
- `--display:flex; --flex-direction:row; --justify-content:center; --align-items:center; --flex-wrap-mobile:wrap`
- `--container-widget-width: calc( ( 1 - var( --container-widget-flex-grow ) ) * 100% )`, `--container-widget-height:100%`, `--container-widget-flex-grow:1`, `--container-widget-align-self:stretch`
- `--width`: **33%** (`@media(min-width:768px)`). A `@media(max-width:767px)` rule also sets `--width:50%` and padding `0px`, but the element is hidden there — dead declaration.

**#ee3bc4b — button row**
- `--display:flex; --flex-direction:row; --justify-content:flex-end;`
- `--container-widget-width:initial`, `--container-widget-height:100%`, `--container-widget-flex-grow:1`, `--container-widget-align-self:stretch`, `--flex-wrap-mobile:wrap`
- margin `0px` all sides; padding `0px` all sides

**Breakpoints actually found in the header CSS**
- `@media(max-width:1024px)` — tablet
- `@media(max-width:767px)` — mobile
- `@media(min-width:768px)` — the desktop+tablet width assignments
- `@media(max-width:1024px) and (min-width:768px)` — tablet-only width override
- `@media only screen and (min-width: 768px) and (max-width: 1010px)` — global custom CSS (nav CTA reveal); note the **1010px** edge, not 1024px
- `@media only screen and (max-width: 767px)` and `@media (max-width: 767px)` — global custom CSS
- `@media screen and (min-width: 783px)` — WP admin-bar offset in `she-header-style.css`
- ElementsKit nav collapse breakpoint: **1024px** (`data-responsive-breakpoint="1024"`, `ekit_menu_responsive_tablet`)

---

#### Content (verbatim)

Skip link (before the header, Hello Elementor theme):
- `Skip to content`

Logo: `<img … alt="">` — alt attribute is **empty string**.

ElementsKit primary nav (`ul#menu-primary`), in order:
1. `Products`
2. `Industries`
3. `Solutions`
4. `Problems We Solve`
5. `Resources`
6. `Pricing & ROI`  *(source markup: `Pricing &#038; ROI`)*
7. `Free Tools`
8. `Log In`
9. `Get Free Access`

Desktop CTA cluster:
- `Contact Sales`
- `Log In`
- `Get Free Access`

Off-canvas drawer identity panel:
- logo image, `title="Layer 1"`, `alt="Layer 1"`
- close button label: `X`

Hidden/dead Elementor nav-menu #0afda52 (`ul#menu-1-0afda52` + dropdown clone `ul#menu-2-0afda52`) — same 9 strings as the ElementsKit nav.

Hidden/dead Elementor nav-menu #543439f (`ul#menu-1-543439f` + clone `ul#menu-2-543439f`), all `href="#"`:
- `Features` · `Industries` · `Solution By  Roles` *(two spaces between "By" and "Roles")* · `Problems We Solve` · `Resources` · `Pricing & ROI` · `Log In` · `Get Free Access`

Toggle aria labels: `Menu Toggle` (Elementor), `hamburger-icon` (ElementsKit `aria-label`), `Menu` (both `<nav aria-label>`).

---

#### Components / cards

**Nav item list — 9 top-level `<li>`, all in `ul#menu-primary.elementskit-navbar-nav.elementskit-menu-po-center.submenu-click-on-icon`**

| # | Label | href | `<li>` classes (beyond `menu-item nav-item elementskit-mobile-builder-content`) | Mega-menu panel | `data-vertical-menu` | Panel template |
|---|---|---|---|---|---|---|
| 1 | Products | *(none — no `href` attribute)* | `menu-item-7913 elementskit-dropdown-has top_position elementskit-dropdown-menu-custom_width elementskit-megamenu-has` | yes | `900px` | scope-7914 (`elementor-7914`) |
| 2 | Industries | *(none)* | `menu-item-189` + same dropdown classes | yes | `1300px` | scope-1915 |
| 3 | Solutions | *(none)* | `menu-item-190` + same | yes | `799px` | scope-3483 |
| 4 | Problems We Solve | *(none)* | `menu-item-5544` + same | yes | `1077px` | scope-5545 |
| 5 | Resources | *(none)* | `menu-item-3528` + same | yes | `737px` | scope-3529 |
| 6 | Pricing & ROI | `https://pickyassist.com/pricing/` | `menu-item-9268` (no dropdown) | no | `750px` | — |
| 7 | Free Tools | *(none)* | `menu-item-3017` + same dropdown classes | yes | `899px` | scope-3657 |
| 8 | Log In | `https://app.pickyassist.com/` | `menu-item-3945` (no dropdown) | no | `750px` | — |
| 9 | Get Free Access | `https://app.pickyassist.com/signup/` | `menu-item-3946` (no dropdown) | no | `750px` | — |

Every `<a>` uses `class="ekit-menu-nav-link"`. The 6 dropdown items each append an inline chevron SVG:
`<svg class="elementskit-submenu-indicator ekit-svg-icon icon-down-arrow1" viewBox="0 0 32 32">`

Per-item anatomy (top-level link box):

| Property | Desktop | ≤1024px |
|---|---|---|
| font-family | `"Inter Tight", Sans-serif` | inherit |
| font-size / weight | `16px` / `400` | inherit |
| colour | `#14140F` | `#000000` |
| padding | `0px 6px 0px 6px` | `10px 15px 10px 15px` |
| `<li>` margin | `0px 0px 0px 0px` | inherit |
| hover / focus / active colour | `#61CE70` (`--e-global-color-accent`) | inherit |
| `li:hover > a` | `color:#61CE70; border-style:none` | inherit |
| current-menu-item / current-menu-ancestor colour | `#707070` | inherit |
| indicator colour + fill | `#101010`, `border-style:none` | inherit |
| indicator hover/focus/active + `li:hover` | `#61CE70` | inherit |
| indicator on current-menu-ancestor | `#707070` | inherit |

Menu bar wrapper `.elementskit-menu-container`:
- desktop: `height: 30px; border-radius: 0px 0px 0px 0px`
- ≤1024px: `max-width: 100%; border-radius: 0px 0px 0px 0px`
- ≤767px: `background-color: #FFFFFF; max-width: 100%`
- container classes: `elementskit-menu-container elementskit-menu-offcanvas-elements elementskit-navbar-nav-default ekit-nav-menu-one-page-no ekit-nav-dropdown-hover`, `id="ekit-megamenu-primary"`

Classic (non-mega) submenu panel styling — **defined but unused**, no item on this header has a plain `.elementskit-submenu-panel`:
- `.elementskit-submenu-panel { padding: 15px 0px 15px 0px; border-radius: 0; min-width: 220px; }`
- `> li > a { padding: 15px; color: #000000 }`; hover/focus/active and `li:hover > a` → `#707070`; `li.current-menu-item > a` → `#707070 !important`

**Mobile in-drawer CTA pills** — the two nav items double as buttons below the desktop breakpoint:

| Selector | Base (desktop) | `min-width:768px and max-width:1010px` | `max-width:767px` |
|---|---|---|---|
| `.menu-item-3945, .menu-item-3946` | `display: none` | `display: block` | `display: block` |
| `.menu-item-3945` (Log In) | — | — | `background: #7ECB2A` |
| `.menu-item-3946` (Get Free Access) | — | — | `background: #0A3D2A` |
| `.menu-item-3945 a, .menu-item-3946 a` | — | — | `color: #fff !important; display: block !important; text-align: center` |

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Contact Sales` (#2bc3683) | Ghost / text link, popup trigger | none (`role="button"`, no href) | bg `#14140F00` (transparent ink), `"Inter Tight"` 16px/400, colour + fill `#14140F`, border-radius `0px 0px 0px 0px`, padding `0px 0px 0px 0px`, no border, no icon; `--align-self:center` | `color:#98bc46`; `svg { fill:#98bc46 }` on hover **and** focus | none declared |
| `Log In` (#0352014) | Secondary outline pill | `https://app.pickyassist.com/` `target="_blank"` | bg `#14140F00`, `"Inter Tight"` 16px/400, colour + fill `#14140F`, border `1px solid #000000`, border-radius `25px`, padding `10px 20px 10px 15px`; content wrapper `justify-content: space-between`; no icon | `background-color:#000000; color:#FFFFFF`; `svg { fill:#FFFFFF }` — same on focus | none declared |
| `Get Free Access` (#50fad38) | Primary lime pill + circular arrow icon | `https://app.pickyassist.com/signup/` `target="_blank"` | bg `#7ECB2A`, `"Inter Tight"` **16px** /500, colour + fill `#FFFFFF`, border `1px solid #7ECB2A`, border-radius `50px`, padding `3.5px 6px 3.5px 15px`; icon **after** text, `font-size:31px`, `margin-left:10px` (RTL: `margin-right:10px`); `.ekit-btn-wraper .elementskit-btn { justify-content: center }`; wrapper `elementor-align-center`; link class `elementskit-btn  whitespace--normal` | `color:#ffffff; fill:#ffffff` (no visual change) | **`.shine` shimmer** — see below |
| `Log In` (nav item, #menu-item-3945) | In-drawer solid pill | `https://app.pickyassist.com/` | `≤767px`: bg `#7ECB2A`, link `color:#fff !important; display:block !important; text-align:center`; padding `10px 15px` from `.elementskit-navbar-nav > li > a` | `#61CE70` from the navbar rule (overridden by `color:#fff !important`) | none |
| `Get Free Access` (nav item, #menu-item-3946) | In-drawer solid pill | `https://app.pickyassist.com/signup/` | `≤767px`: bg `#0A3D2A`, link `color:#fff !important; display:block !important; text-align:center` | as above | none |
| Hamburger (`button.elementskit-menu-hamburger.elementskit-menu-toggler`) | Icon toggle | — | `float: right; border-style: none`; `.elementskit-menu-hamburger-icon { background-color:#00000003 }`; `> .ekit-menu-icon { color:#00000003 }`. **≤1024px:** `padding: 8px; width: 45px; border-radius: 3px`. **≤767px:** `> .ekit-menu-icon { font-size: 50px }` and custom CSS `svg { width:25px; height:25px }` | `:hover { background-color:#FFFFFF }`; `:hover .elementskit-menu-hamburger-icon { background-color: rgba(0,0,0,0.5) }`; `:hover > .ekit-menu-icon { color: rgba(0,0,0,0.5) }` | `.she-header-yes .elementor-menu-toggle { transition: color .4s ease-in-out, background-color .4s ease-in-out }` |
| Drawer close (`button.elementskit-menu-close.elementskit-menu-toggler`, text `X`) | Icon toggle | — | `border-style: solid; border-color: #7ECB2A; color: rgba(51,51,51,1)`. **≤1024px:** `padding: 8px; margin: 12px; width: 45px; border-radius: 3px; border-width: 1px` | `:hover { background-color:#FFFFFF; color: rgba(0,0,0,0.5) }` | — |

**Sticky-header-effects behaviour (plugin `sticky-header-effects-for-elementor` v2.1.5)**

Root element carries `she-header-yes she-header-hide-on-scroll-yes` and this `data-settings` payload:

| Setting | Value |
|---|---|
| `background_background` | `classic` |
| `transparent` | `yes` |
| `transparent_on` | `["desktop","tablet","mobile"]` |
| `hide_header` | `yes` |
| `scroll_distance` | `60px` (tablet/mobile: empty → inherit 60) |
| `scroll_distance_hide_header` | `500px` (tablet/mobile: empty → inherit 500) |
| `she_offset_top` | `0px` |
| `she_width` | `100%` |
| `she_padding` | `top:0, bottom:0, isLinked:true` (unit px) |

State machine driven by `she-header.js` (loaded from `/wp-content/plugins/sticky-header-effects-for-elementor/assets/js/she-header.js?ver=2.1.5`) toggling classes defined in `ext/she-header-style.css`:

- **Always on `.she-header-yes` / `.she-header-yes.e-con`:**
  `transition: all 0.4s ease-in-out, height 0.4s ease-in-out, background-color 0.4s ease-in-out, border-bottom-width 0.4s ease-in-out, border-bottom-color 0.4s ease-in-out, margin 0s !important; width:100%; max-width:100%; z-index:9999;`
- **At rest (scrollTop < 60px), `transparent:yes` adds `.she-header-transparent-yes`:**
  `background-color: rgba(0,0,0,0) !important; position: absolute !important; z-index: 99; width: 100%; transition: all 0.4s ease-in-out, top 0s;` — the `#EDFFF3` bar goes fully transparent and leaves the flow.
- **Past 60px, `.she-header` is applied:**
  `position: fixed !important; top: 0; margin-bottom: 0; margin-top: 0;` — bar returns to its own `#EDFFF3` background at `z-index: 9999`, with `she_padding` forcing top/bottom padding to `0px`.
- **Past 500px scrolling down, `.headerup` is applied:**
  `transform: translateY(-110vh) !important; transition: transform 0.4s ease-in-out !important;` — header slides fully off-screen; removed on scroll-up.
- **Blur** (`.she-header.she-blur-yes` → `backdrop-filter: saturate(180%) blur(20px)`) is available in the plugin but **not enabled** here (no `she_blur` key in `data-settings`).
- **Admin-bar offset:** `@media screen and (min-width: 783px) { .admin-bar .she-header:not(.elementor-sticky) { top: 32px } }`
- **Logo transition:** `.she-header-yes .elementor-widget-theme-site-logo, … img { transition: all 0.4s ease-in-out !important }` — the transition hook exists, but **no scroll-state logo swap and no padding-shrink values are configured**; the only sticky-state size change is `she_padding` → `0px` top/bottom. There is **no logo image swap** on this header.

**Dropdown trigger behaviour — HOVER**
- Container class `ekit-nav-dropdown-hover` (not `ekit-nav-dropdown-click`) → mega-menus open on mouse-enter of the `<li>`.
- Site custom CSS reinforces it:
  ```css
  .elementskit-navbar-nav-default.ekit-nav-dropdown-hover .elementskit-megamenu-has:hover>.elementskit-megamenu-panel {
      opacity: 1; visibility: visible;
      -webkit-transform: translateY(0); transform: translateY(0);
      pointer-events: auto;
  }
  ```
  Closed state is therefore `opacity:0; visibility:hidden; transform:translateY(<offset>); pointer-events:none` from the ElementsKit plugin stylesheet (that base file is **not present** in the working set — panel offset/duration values are not recoverable here).
- `ul.submenu-click-on-icon` → inside the mobile off-canvas drawer the submenu opens **only when the chevron indicator is tapped**, not the whole link (which stays a navigable link).
- `elementskit-menu-po-center` → panel positioning mode "center". `top_position` on each dropdown `<li>` → panel anchors to the top-level bar.
- `elementskit-dropdown-menu-custom_width` + `data-vertical-menu="<px>"` per item sets each panel's custom width (see the item table).

**Mobile drawer (off-canvas)**
- `<nav class="ekit-wid-con ekit_menu_responsive_tablet" data-hamburger-icon="https://pickyassist.in/wp-content/uploads/2025/08/menu-02.svg" data-hamburger-icon-type="url" data-responsive-breakpoint="1024">`
- Collapses to hamburger at **≤1024px**.
- Drawer body = `#ekit-megamenu-primary.elementskit-menu-container.elementskit-menu-offcanvas-elements`; `background-color:#FFFFFF` at ≤767px.
- Identity panel appended after the `<ul>`:
  `<div class="elementskit-nav-identity-panel">` → `<a class="elementskit-nav-logo" href="https://pickyassist.com" target="" rel="">` + `<img … title="Layer 1" alt="Layer 1" decoding="async">` + `<button class="elementskit-menu-close elementskit-menu-toggler">X</button>`
  - `.elementskit-nav-identity-panel { padding: 10px 0px 10px 0px }` (≤1024px)
  - `.elementskit-nav-logo { margin: 5px 0; padding: 5px }` and `> img { max-width:160px; max-height:60px }` (≤1024px)
  - `.elementskit-nav-logo { padding: 10px }` and `> img { max-width:120px; max-height:50px }` (≤767px)
- Overlay element `<div class="elementskit-menu-overlay elementskit-menu-offcanvas-elements elementskit-menu-toggler ekit-nav-menu--overlay"></div>` is rendered but **killed globally**: `.elementskit-menu-overlay { display: none !important; }` → no scrim behind the open drawer.

**Popup / modal**
- `Contact Sales` (#2bc3683) carries class `popmake-4436` → Popup Maker popup **#4436**, slug `booking-popup`, theme `4361` (`pum-theme-lightbox`), `size-custom`, `role="dialog" aria-modal="false"`, trigger `click_open`, cookie `pum-4436` set `on_popup_close`, path `1`, lifetime `1 month`, not disabled on mobile/tablet. Its `.pum-content` is an empty `<p></p>` in the served HTML (booking widget injected at runtime). Close button: `<button class="pum-close popmake-close" aria-label="Close">&times;</button>`. Stacking: `#pum-4436 { z-index: 1999999999 }`.

**Shimmer animation on the primary CTA** (`.shine` class on #50fad38)
```css
.shine a.elementskit-btn { position: relative; overflow: hidden; }
.shine a.elementskit-btn:before {
  content: ''; position: absolute; top: 0; left: -100%;
  width: 60%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.6), transparent);
  transform: skewX(-25deg);
  animation: shine 1.5s linear infinite;
  opacity: 1; z-index: auto;
}
@keyframes shine { 0% { left: -100%; } 100% { left: 120%; } }
```

**Not present in this section:** tabs, accordions, carousels/swipers, counters, marquees, video embeds/lightboxes, Elementor entrance-animation classes (`fadeInUp` etc.) — the header root's `data-settings` contains no `animation` key.

---

#### Typography

| Role | Font-family | Size (D / T / M) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|
| Nav item (top level) | `"Inter Tight", Sans-serif` | 16 / 16 / 16 px | 400 | not set | not set | `#14140F` desktop → `#000000` ≤1024px | not set |
| Nav item — hover / focus / active | same | same | 400 | — | — | `#61CE70` | — |
| Nav item — current page / ancestor | same | same | 400 | — | — | `#707070` | — |
| Submenu-panel link (defined, unused) | inherits | inherits | inherits | not set | not set | `#000000`; hover `#707070` | not set |
| `Contact Sales` button | `"Inter Tight", Sans-serif` | 16 px | 400 | not set | not set | `#14140F` → hover `#98bc46` | not set |
| `Log In` button | `"Inter Tight", Sans-serif` | 16 px | 400 | not set | not set | `#14140F` → hover `#FFFFFF` | not set |
| `Get Free Access` button | `"Inter Tight", Sans-serif` | 18 px base rule, **overridden to 16 px** at both desktop and ≤1024px | 500 | not set | not set | `#FFFFFF` | not set |
| Drawer CTA pills (`.menu-item-3945/3946 a`) | inherits nav | 16 px | 400 | not set | not set | `#fff !important`, `text-align: center` | not set |
| Dead nav-menu #0afda52 | `"Inter Tight", Sans-serif` | 16 px | 400 | — | — | `#14140F`, hover `#61CE70` | — |
| Dead nav-menu #543439f | `"Helvetica Neue", Sans-serif` | — / — / 18 px | 500 | — | — | not set | — |

Kit 7 global tokens in force on this template: `--e-global-typography-primary` = Inter Tight 600 · `secondary` = Inter Tight 400 · `text` = Inter Tight 400 · `accent` = Inter Tight 500. `.elementor-widget-button .elementor-button` inherits `background-color: var(--e-global-color-accent)` and `font-family: var(--e-global-typography-accent-font-family)` before the per-element overrides above.

---

#### Iconography & media

**Logo (#adc1a04, `theme-site-logo` widget)**
- `<a href="https://pickyassist.com">` wrapping
- `src="https://pickyassist.com/wp-content/uploads/2025/08/Layer-1-optimized.png"`
- intrinsic `width="105" height="33"` (aspect ≈ 3.18:1), `class="attachment-full size-full wp-image-163"`, **`alt=""`**, no `srcset`, no `loading` attribute, no `object-fit`
- widget `text-align: left`
- rendered `img { width: 142px }` desktop + tablet → `width: 100px` at ≤767px (height auto — the image is upscaled from its 105px intrinsic width on desktop)

**Drawer logo (`.elementskit-nav-logo > img`)**
- `src="https://pickyassist.in/wp-content/uploads/2025/08/Layer-1-optimized.png"` — served from the **`.in` domain**, not `.com`
- `title="Layer 1"`, `alt="Layer 1"`, `decoding="async"`, no width/height attributes
- ≤1024px: `max-width:160px; max-height:60px` · ≤767px: `max-width:120px; max-height:50px`

**Hamburger icon** — inline SVG, not the configured URL asset
- `data-hamburger-icon="https://pickyassist.in/wp-content/uploads/2025/08/menu-02.svg"`, `data-hamburger-icon-type="url"` are set on the `<nav>`, but the button renders an **inline SVG** instead
- `<svg width="30" height="30" viewBox="0 0 30 30" fill="none">` with a single path, `fill="#78CA0D"` (= `--e-global-color-primary`)
- Three staggered rounded bars, 2.5 units thick: top `x 5→20` (15 wide), middle `x 5→25` (20 wide), bottom `x 5→15` (10 wide)
- Forced to `25px × 25px` at ≤767px by site custom CSS

**Submenu chevron** — `<svg class="elementskit-submenu-indicator ekit-svg-icon icon-down-arrow1" viewBox="0 0 32 32">`, ElementsKit icon set, single chevron-down path; colour/fill `#101010`, `border-style: none`; `#61CE70` on hover/focus/active; `#707070` on `current-menu-ancestor`.

**`Get Free Access` arrow icon** — inline SVG, `width="31" height="32" viewBox="0 0 31 32" fill="none"`
- `<rect y="0.93396" width="31" height="31" rx="15.5" fill="#F2F2F2">` — light-grey circle chip
- arrow path `stroke="#0A3D2A"` (deep forest green), `stroke-linecap="round"`, `stroke-linejoin="round"`, no fill
- sized by `.elementskit-btn > :is(i, svg) { font-size: 31px }`, `margin-left: 10px`

**Elementor dead-widget icons** (rendered but on hidden elements): `.elementor-menu-toggle__icon--open` = the same 30×30 `#78CA0D` hamburger SVG; `.elementor-menu-toggle__icon--close` = `e-font-icon-svg e-eicon-close`, `viewBox="0 0 1000 1000"`; submenu icon for both nav-menu widgets = `fa-solid` `fa-svg-chevron-down` (`e-fas-chevron-down`, `viewBox="0 0 448 512"`) supplied via `data-settings.submenu_icon`.

---

#### Notes for rebuild

1. **Two of the four nav widgets are dead weight.** `#0afda52` carries `elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile` and `#543439f` carries the same trio — both render full `<ul>` + dropdown-clone markup (and #543439f's 8 links all point at `#` with stale copy such as `Solution By  Roles`). All of their CSS (`e--pointer-underline e--animation-fade`, `elementor-nav-menu--stretch`, `--nav-menu-icon-size:30px`, the `"Helvetica Neue"` 500 typography) is unreachable. Do **not** port them; the only live nav is the ElementsKit widget `#60d104b`.
2. **Transparent-at-rest is the trap.** `.she-header-transparent-yes` applies `position: absolute !important` and `background-color: rgba(0,0,0,0) !important`, taking the bar out of flow. The first page container `#b72e0d1` has only `--padding-top: 10px` (desktop/tablet) / `15px` (mobile) and no compensating offset, so a naive rebuild will have the hero's badge image `#8a77477` slide under the logo. The reason it reads correctly on the live site is that `#b72e0d1`'s gradient is `linear-gradient(180deg, #EDFFF3 0%, #F7FBF9 100%)` — the **same `#EDFFF3`** as the header background, so the two surfaces are indistinguishable. Either reserve header height with a spacer or replicate the exact colour match.
3. **z-index flip on scroll:** `99` while transparent → `9999` once `.she-header` engages. Popup Maker sits far above both at `1999999999`.
4. **Breakpoint mismatch quirk.** The ElementsKit nav collapses at **≤1024px**, but the custom CSS that reveals the in-drawer `Log In` / `Get Free Access` pills uses `min-width:768px and max-width:1010px`. Between **1011px and 1024px** the drawer is active yet both CTA items are `display: none` — and the desktop CTA cell `#5688267` is already `elementor-hidden-tablet`. In that 14px window the header exposes **no** sign-up affordance at all. Reproduce or fix deliberately.
5. **Pill backgrounds are mobile-only.** `.menu-item-3945 { background:#7ECB2A }` and `.menu-item-3946 { background:#0A3D2A }` live only inside `@media (max-width: 767px)`. At 768–1010px the two items are visible as plain unstyled text links.
6. **The hamburger is invisible-by-default in two of its three layers.** `.elementskit-menu-hamburger-icon { background-color: #00000003 }` and `> .ekit-menu-icon { color: #00000003 }` are ~1% alpha; only the inline `#78CA0D` SVG actually shows. The hover states (`#FFFFFF` button bg, `rgba(0,0,0,0.5)` bars) apply to those near-invisible layers, so hover produces a white box behind the green icon.
7. **The off-canvas scrim is disabled site-wide** by `.elementskit-menu-overlay { display: none !important; }`. The drawer opens with no dimming and no click-outside-to-close target.
8. **`.one-line-button` custom class** on `#2bc3683` and `#0352014` overrides Elementor's block layout:
   ```css
   .one-line-button { display: inline-block !important; width: auto !important; }
   .one-line-button .elementor-widget-container { display: inline-block !important; white-space: nowrap !important; width: auto !important; }
   ```
   This is what defeats `#0352014`'s own `elementor-align-justify` class — without it the Log In pill would stretch full width.
9. **Desktop width maths over-constrain.** `#9daf046` = 105px, `#366a660` = 61%, `#5688267` = 33% → 94% + 105px inside a container already padded 20px each side. `#9daf046` and `#366a660` are pinned with `--flex-grow:0; --flex-shrink:0`, so **`#5688267` absorbs the entire overflow by shrinking**. Preserve the flex-shrink asymmetry or the CTA cluster will wrap.
10. **Logo is upscaled.** Intrinsic 105×33 px rendered at `width:142px` on desktop and tablet (≈135%). Supply a larger source if rebuilding for retina; there is no `srcset`.
11. **Cross-domain asset leak.** The drawer logo and the configured hamburger icon both resolve to `pickyassist.**in**`, while the header logo uses `pickyassist.**com**`. Likely a staging-domain artefact.
12. **The `she_padding: {top:0, bottom:0}` setting is the only sticky-state geometry change.** There is no configured background swap, no border-bottom, no shadow, no height shrink and no logo swap for the scrolled state — the header simply keeps `#EDFFF3` and loses its 10px vertical padding once fixed. All of the plugin's `border-bottom-width` / `border-bottom-color` / `height` transition hooks are declared but unused.
13. **Base ElementsKit stylesheet is absent from the working set.** Default `.elementskit-megamenu-panel` geometry (closed-state translate offset, transition duration, panel shadow/radius/background) and the off-canvas drawer's slide animation are not recoverable from these files — only the site's `:hover` override and the Elementor-level settings documented above are verified.
14. `.elementskit-navbar-nav .elementskit-submenu-panel { min-width: 220px }`, the `15px 0` panel padding and all `> li > a` submenu rules are configured but never exercised — no item on this header uses a classic dropdown, all six use mega-menu panels.


### Mega menu — Products / Channels / Integrations

**Purpose / role in the page:** The hover-triggered mega-menu panel behind the "Products" item in the primary header nav — a single white card that indexes the entire product surface in three link columns (11 Products, 5 Channels, 10 Integrations).

**Elementor container id(s):**
Rendered from a separate ElementsKit content template, post id **7914** (`<div data-elementor-type="wp-post" data-elementor-id="7914" class="elementor elementor-7914" data-elementor-post-type="elementskit_content">`), injected into `<div class="elementskit-megamenu-panel">` inside the nav `<li>`.

```
LI.menu-item-7913  (data-vertical-menu=900px)
└ DIV.elementskit-megamenu-panel
  └ .elementor-7914
    └ #5a83884   CONTAINER  e-flex e-con-boxed e-con e-parent   ← panel card
      └ .e-con-inner
        └ #4527f55  CONTAINER  e-con-full e-flex e-con e-child  ← 3-column row
          ├ #42d1086  CONTAINER (column 1 — Products)
          │  ├ #f96f2ff  heading "Products"
          │  └ 11 × elementskit-icon-box
          ├ #53be794  CONTAINER (column 2 — Channels)
          │  ├ #7a7cd3f  heading "Channels"
          │  └ 5 × elementskit-icon-box
          └ #b20e5e9  CONTAINER (column 3 — Integrations)
             ├ #4cc5ef6  heading "Integrations"
             └ 10 × elementskit-icon-box
```

All 324 CSS rules for this panel live in `css/scope-7914.css` (duplicated verbatim as BLOCK 10 and BLOCK 16 — the same stylesheet is emitted twice). No rule for any of these 34 element ids exists in `kit7.css`, `scope-_global.css`, `scope-1789.css` or `scope-4389.css`.

---

#### Layout

##### Trigger `<li>` (owns the panel geometry)
```html
<li class="menu-item menu-item-type-custom menu-item-object-custom menu-item-7913 nav-item
           elementskit-dropdown-has top_position elementskit-dropdown-menu-custom_width
           elementskit-megamenu-has elementskit-mobile-builder-content"
    data-vertical-menu=900px>
```
- `elementskit-dropdown-menu-custom_width` + `data-vertical-menu=900px` → **panel width = 900px**. (ElementsKit applies this at runtime; there is no `width` declaration for `.elementskit-megamenu-panel` anywhere in the captured CSS.)
- `top_position` → panel anchors below the nav bar.
- Parent menu container is `ekit-nav-dropdown-hover` → panel opens on **hover**, not click.
- Nav wrapper: `<nav class="ekit-wid-con ekit_menu_responsive_tablet" data-responsive-breakpoint="1024">` → at **≤1024px** the whole mega menu collapses into the hamburger/off-canvas menu (hamburger icon `https://pickyassist.in/wp-content/uploads/2025/08/menu-02.svg`, fallback inline SVG 30×30 with `fill="#78CA0D"`).

##### `#5a83884` — the panel card (`e-con-boxed`, `data-settings={"background_background":"classic"}`)
| Property | Desktop | Responsive block (≤1024px) |
|---|---|---|
| `--display` | `flex` | — |
| `--flex-direction` | `row` | — |
| `--container-widget-width` | `initial` | — |
| `--container-widget-height` | `100%` | — |
| `--container-widget-flex-grow` | `1` | — |
| `--container-widget-align-self` | `stretch` | — |
| `--flex-wrap-mobile` | `wrap` (applies at ≤767px) | — |
| background-color | `#FFFFFF` | — |
| border | `1px solid #F1F1F1` (all four sides) | — |
| `--border-radius` | `20px 20px 20px 20px` | — |
| box-shadow | `0px 4px 10px 1px rgba(0, 0, 0, 0.09)` | — |
| `--margin` | `25px 0 0 0` (top 25px) | `0 0 0 0` |
| `--padding` | `50px 50px 50px 50px` | `15px 20px 15px 20px` |
| `--align-self` (on `.e-con`) | `center` | — |
| `.e-con-inner` max-width | `1140px` (from kit7 `.e-con{--container-max-width:1140px}`) | `1024px` at ≤1024px; `767px` at ≤767px |
| min-height | not set | not set |

Because the container is `e-con-boxed`, the 50px padding is applied to `.e-con-inner`, not to the outer `.e-con`. The 25px top margin creates the visible gap between the nav bar and the card.

##### `#4527f55` — 3-column row (`e-con-full`)
| Property | Desktop | Responsive |
|---|---|---|
| `--display` / `--flex-direction` | `flex` / `row` | no override |
| `--gap` | `0px 40px` (`--row-gap:0px`, `--column-gap:40px`) | no override |
| `--padding` | `0 0 0 0` | no override |
| `--flex-wrap-mobile` | `wrap` | — |
| width | not set (Elementor container default) | — |

##### `#42d1086` / `#53be794` / `#b20e5e9` — the three columns (`e-con-full`)
All three share an identical desktop declaration:
| Property | Desktop (all 3) |
|---|---|
| `--display` / `--flex-direction` | `flex` / `column` |
| `--container-widget-width` | `100%` |
| `--container-widget-height` | `initial` |
| `--container-widget-flex-grow` | `0` |
| `--container-widget-align-self` | `initial` |
| `--gap` | `9px 20px` (`--row-gap:9px`, `--column-gap:20px`) |
| `--margin` | `0 0 0 0` |
| `--padding` | `0 0 0 0` |
| width / flex-basis | **not set** |

Responsive block (≤1024px) — the three diverge:
| Column | `--gap` | `--margin` |
|---|---|---|
| `#42d1086` Products | `15px 15px` | not overridden |
| `#53be794` Channels | `15px 20px` | `10px 0 0 0` |
| `#b20e5e9` Integrations | `15px 15px` | `10px 0 0 0` |

**Breakpoints actually found:** `scope-7914.css` contains exactly **one** responsive tier (the `@media` wrapper was stripped by the capture; the values sit in a single contiguous block after the desktop rules and match Elementor's tablet tier, `max-width:1024px` — which is also the ElementsKit nav breakpoint). No separate ≤767px tier exists for this template. The only mobile-specific hook is `--flex-wrap-mobile:wrap`, which Elementor applies at ≤767px.

---

#### Content (verbatim)

**Column 1 heading:** `Products`
1. `Teambox`
2. `Sales CRM`  *(source h3 carries trailing whitespace)*
3. `Chatbot Builder`
4. `Funnel Builder`
5. `WhatsApp Catalog`
6. `WhatsApp Flow`
7. `Smart Reply`
8. `WhatsApp Payment Automation`
9. `Connector`
10. `AI Mate`
11. `Broadcaster`

**Column 2 heading:** `Channels`
1. `WhatsApp`
2. `Messenger`
3. `Instagram`
4. `Email`
5. `Call Tracking (Android)`

**Column 3 heading:** `Integrations`
1. `SaaS WhatsApp Widget` — badge: `New`
2. `Facebook Lead Ads`
3. `Zoho CRM`
4. `Paypal`
5. `Razorpay`
6. `PayU`
7. `Stripe`
8. `Zapier`
9. `Pabbly`
10. `WhatsMail`

**Trigger label in the nav bar:** `Products` (plus a chevron SVG, `class="elementskit-submenu-indicator ekit-svg-icon icon-down-arrow1"`, `viewBox="0 0 32 32"`).

No eyebrow, subheading, body copy, description paragraph, caption, stat or CTA exists anywhere in this panel. Every `.box-body` contains only its `<h3>`. No `<img>` elements → **no alt text anywhere in this panel**; all icons are inline `<svg>` with no `role`/`aria-label`/`<title>`.

---

#### Components / cards

Widget type for every item: `elementskit-icon-box.default`, each wrapped `.elementor-widget-container > .ekit-wid-con > a.ekit_global_links > .elementskit-infobox`.

Two anatomies exist:

**A. Icon + title row (16 items — all of Products and Channels)**
`<div class="elementskit-infobox text- text-left icon-lef-right-aligin elementor-animation-grow media">`
→ `.elementskit-box-header.elementor-animation- > .elementskit-info-box-icon.text-center` (inline SVG)
→ `.box-body > h3.elementskit-info-box-title`
The `media` class produces the horizontal flex row (icon left, title right).

**B. Title only (10 items — all of Integrations)**
`<div class="elementskit-infobox text- text- icon-lef-right-aligin elementor-animation-grow">`
→ `.box-body > h3.elementskit-info-box-title`  (no `media` class, no `.elementskit-box-header`, no icon at all)
Item 1 additionally carries `<div class="ekit-icon-box-badge ekit_position_custom"><span class="ekit-badge">New</span></div>`.

##### Per-item box styling

| # | Item | id | `.elementskit-infobox` padding | base radius | hover bg | hover padding | hover radius | title margin |
|---|---|---|---|---|---|---|---|---|
| P1 | Teambox | `#7c14d86` | `9px 9px 5px 9px` | **`6px`** | `#F5F5F55E` | `9px 9px 5px 9px` | *(none declared — inherits base 6px)* | `0 0 8px 16px` |
| P2 | Sales CRM | `#cbd8c77` | `9px 9px 5px 9px` | `0px` | `#F5F5F55E` | `9px 9px 5px 9px` | `6px` | `0 0 8px 16px` |
| P3 | Chatbot Builder | `#795b8c9` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P4 | Funnel Builder | `#a5ab646` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P5 | WhatsApp Catalog | `#96e876d` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P6 | WhatsApp Flow | `#81bbe7b` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P7 | Smart Reply | `#fd0e688` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P8 | WhatsApp Payment Automation | `#e3d1c33` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P9 | Connector | `#5266eb1` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P10 | AI Mate | `#3378a76` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| P11 | Broadcaster | `#e0db300` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| C1 | WhatsApp | `#0bd88bc` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| C2 | Messenger | `#e039e77` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| C3 | Instagram | `#ba8da6b` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 16px` |
| C4 | Email | `#11804a7` | same | `0px` | `#F5F5F55E` | same | **`5px`** | `0 0 8px 16px` |
| C5 | Call Tracking (Android) | `#71a347a` | same | `0px` | `#F5F5F55E` | same | **`5px`** | `0 0 8px 16px` |
| I1 | SaaS WhatsApp Widget | `#faec3e8` | `9px 9px 5px 9px` | `0px` | `#F5F5F55E` | `9px 9px 5px 9px` | `6px` | `0 0 8px 0` |
| I2 | Facebook Lead Ads | `#0e43f0e` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I3 | Zoho CRM | `#2a0ab6a` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I4 | Paypal | `#c92e439` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I5 | Razorpay | `#433633c` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I6 | PayU | `#3e0a178` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I7 | Stripe | `#f4709e3` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I8 | Zapier | `#add7f00` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I9 | Pabbly | `#aea141d` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |
| I10 | WhatsMail | `#3080b25` | same | `0px` | `#F5F5F55E` | same | `6px` | `0 0 8px 0` |

Common to all 26: `border-style:none`, no box-shadow, no border. `#F5F5F55E` = `rgba(245,245,245,0.369)`.
All 26 also carry the equal-height stub selector `.ekit-equal-height-enable{height:100%}` — but every widget in the DOM has `ekit-equal-height-disable`, so it is dead CSS.
Only `#7c14d86` carries `elementor-widget__width-inherit` and the extra rule `width:100%; max-width:100%`.

##### "New" badge (`#faec3e8` only)
```css
.elementor-element-faec3e8 .ekit-badge{
  background-color:transparent;
  background-image:radial-gradient(at center center, #7ECB2A 0%, #7ECB2A 100%);
  color:#fff;
  font-size:11px;
  padding:6px 6px 6px 6px;
  border-radius:25px 25px 25px 25px;
}
.elementor-element-faec3e8 .ekit-wid-con .ekit-icon-box-badge{ left:202px; top:9px; }
```
Absolutely positioned (`.ekit-icon-box-badge` is `position:absolute` from the ElementsKit stylesheet) with `ekit_position_custom`, offset **202px from the left, 9px from the top** of `.ekit-wid-con`. The "gradient" is a flat lime — both stops are `#7ECB2A`.

---

#### Buttons & interactive elements

No buttons. 22 of the 26 tiles are plain text links (`<a class="ekit_global_links">` wrapping the whole tile); **4 tiles have no `<a>` at all** and are non-clickable.

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| Teambox | tile link (icon) | `/products/whatsapp-multi-agent-teambox/` | transparent bg, title `#686868` Inter Tight 18/500, icon 24px, pad `9px 9px 5px 9px`, radius 6px, no border | bg `#F5F5F55E`, title `#7ECB2A` | `.elementor-animation-grow` → `transform:scale(1.1)`, `transition:.3s transform` |
| Sales CRM | tile link (icon) | `/products/all-in-one-management-crm/` | as above, radius 0 | bg `#F5F5F55E`, radius 6px, title `#7ECB2A` | same |
| Chatbot Builder | tile link (icon) | `/products/whatsapp-nocode-chatbot-builder/` | as above | same | same |
| Funnel Builder | tile link (icon) | `/products/conversational-funnel/` | as above | same | same |
| WhatsApp Catalog | tile link (icon) | `/products/whatsapp-catalog-automation/` | as above | same | same |
| WhatsApp Flow | tile link (icon) | `/products/whatsapp-flows/` | as above | same | same |
| Smart Reply | tile link (icon) | `/products/smart-replies/` | as above | same | same |
| WhatsApp Payment Automation | tile link (icon) | `/products/whatsapp-payment-automation/` | as above | same | same |
| Connector | tile link (icon) | `/products/connector/` | as above | same | same |
| AI Mate | tile link (icon) | `/products/ai-mate/` | as above | same | same |
| Broadcaster | tile link (icon) | `/products/broadcast-messages-on-whatsapp/` | as above | same | same |
| WhatsApp | tile link (icon) | `/channels/whatsapp-business-api/` | as above | same | same |
| Messenger | tile link (icon) | `/channels/facebook-messenger-integration/` | as above | same | same |
| Instagram | tile link (icon) | `/channels/instagram-direct-message-integration/` | as above | same | same |
| Email | tile link (icon) | `/channels/email-marketing-automation/` | as above | bg `#F5F5F55E`, **radius 5px**, title `#7ECB2A` | same |
| Call Tracking (Android) | tile link (icon) | `/channels/call-tracking-android/` | as above | bg `#F5F5F55E`, **radius 5px**, title `#7ECB2A` | same |
| SaaS WhatsApp Widget | tile link (text + badge) | `/whatsapp-widget-saas-platform/` | title only, margin-left 0; lime pill badge "New" at `left:202px; top:9px` | bg `#F5F5F55E`, radius 6px, title `#7ECB2A` (badge unchanged) | same |
| Facebook Lead Ads | tile link (text) | `/integrations/get-facebook-leads-in-whatsapp/` | title only | same | same |
| Zoho CRM | tile link (text) | `/integrations/zoho/` | title only | same | same |
| Paypal | **non-link text tile** | *(no `<a>`)* | title only | bg/title hover still fires (CSS is on `.elementskit-infobox:hover`) | same |
| Razorpay | **non-link text tile** | *(no `<a>`)* | title only | as above | same |
| PayU | **non-link text tile** | *(no `<a>`)* | title only | as above | same |
| Stripe | **non-link text tile** | *(no `<a>`)* | title only | as above | same |
| Zapier | tile link (text) | `/integrations/zapier/` | title only | same | same |
| Pabbly | tile link (text) | `https://help.pickyassist.com/setting-up-guide/setting-up-ad-ons/setting-up-pabbly-connect` **`target="_blank"`** | title only | same | same |
| WhatsMail | tile link (text) | `/integrations/whatsmail/` | title only | same | same |

**Panel open/close:**
```css
.elementskit-navbar-nav-default.ekit-nav-dropdown-hover .elementskit-megamenu-has:hover > .elementskit-megamenu-panel{
  opacity:1; visibility:visible;
  -webkit-transform:translateY(0); transform:translateY(0);
  pointer-events:auto;
}
```
Closed state (`opacity:0; visibility:hidden; translateY(-…); pointer-events:none`) and its transition timing come from the ElementsKit plugin stylesheet, which is **not present in the capture** — the reveal is a fade + slide-down-into-place on the `.elementskit-megamenu-panel`.

**Not present in this section:** no tabs, accordions, swiper/carousel, popup/modal trigger, counter, marquee, video embed, lightbox, sticky behaviour, or Elementor entrance-animation classes (`fadeInUp` etc.). No scroll animations. The trigger `<a class="ekit-menu-nav-link">` has **no `href`** — it is not keyboard-focusable.

---

#### Typography

| Role | Font-family | Size (desktop) | Size (≤1024px) | Size (mobile) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|---|---|
| Column heading `h2.elementor-heading-title` (`#f96f2ff`, `#7a7cd3f`, `#4cc5ef6`) | `"Inter Tight", Sans-serif` | `18px` | `18px` (re-declared, unchanged) | inherits | `700` | not set | not set | `#333333` | not set |
| Item title `h3.elementskit-info-box-title` (all 26) | `"Inter Tight", Sans-serif` | `18px` | `16px` | inherits | `500` | not set | not set | `#686868` | not set |
| Item title — hover | — | — | — | — | — | — | — | `#7ECB2A` | — |
| Item description `.box-body > p` (declared, **never rendered**) | `"Helvetica Neue", Sans-serif` | `14px` | — | — | `400` | `18.2px` | not set | `#686868` (hover: `#686868`) | not set |

Heading widget spacing: `.elementor-widget-container { margin:0 0 0 0; padding:0 0 12px 0 }` desktop → `padding:0 0 15px 0` at ≤1024px.

Global kit tokens available but **not referenced** by this panel: `--e-global-color-primary #78CA0D`, `--e-global-color-secondary #54595F`, `--e-global-color-text #575756`, `--e-global-color-accent #61CE70`. The panel hard-codes `#333333`, `#686868`, `#7ECB2A`, `#656565`, `#F1F1F1`, `#F5F5F55E`, `#FFFFFF`.

---

#### Iconography & media

- **Source:** every icon is an **inline `<svg>`** pasted into the widget (ElementsKit "SVG" icon type). There are **zero `<img>` tags**, zero external icon-font glyphs, zero remote asset URLs in this panel.
- **Sizing control:** `.elementskit-info-box-icon { font-size: 24px; transform: rotate(0deg); }` desktop, `18px` at ≤1024px; `.elementskit-box-header .elementskit-info-box-icon { margin:0 0 0 0 }`. ElementsKit sizes inline SVG from this `font-size` via `svg{width:1em;height:1em}` — **that rule is in the plugin stylesheet and is not present in the capture**, so the SVGs' intrinsic `width`/`height` attributes below must be neutralised in a rebuild.
- **Colour override:** `.elementskit-info-box-icon { color:#656565; fill:#656565; }` is declared on all 16 icon items but is **inert** — every path/rect in the markup carries its own `fill` attribute.
- **Integrations column has no icons at all** (10 title-only tiles).

| Item | SVG `width`×`height` | viewBox | Technique | Fill / palette |
|---|---|---|---|---|
| Teambox | 25×26 | `0 0 25 26` | 5 vector `<path>` | `#7ECB2A` (all paths) |
| Sales CRM | 25×26 | `0 0 25 26` | 1 vector `<path>` (`fill-rule="evenodd" clip-rule="evenodd"`) | `#7ECB2A` |
| Chatbot Builder | 25×30 | `0 0 25 30` | 5 vector `<path>` | `#7ECB2A` |
| Funnel Builder | 26×32 | `0 0 26 32` | 5 vector `<path>` | `#7ECB2A` |
| WhatsApp Catalog | 20×27 | `0 0 20 27` | 3 vector `<path>` | `#7ECB2A` |
| WhatsApp Flow | 128×128 | `0 0 128 128` | raster: `<rect fill="url(#pattern0_10_6)">` → `<image id="image0_10_6" width="128" height="128" preserveAspectRatio="none" xlink:href="data:image/png;base64,…">`, `transform="scale(0.0078125)"` | full-colour PNG |
| Smart Reply | 64×64 | `0 0 64 64` | raster `pattern0_10_3` / `image0_10_3` 64×64, `scale(0.015625)` | full-colour PNG |
| WhatsApp Payment Automation | 128×128 | `0 0 128 128` | raster `pattern0_10_5` / `image0_10_5` 128×128, `scale(0.0078125)` | full-colour PNG |
| Connector | 64×64 | `0 0 64 64` | raster `pattern0_10_7` / `image0_10_7` 64×64, `scale(0.015625)` | full-colour PNG |
| AI Mate | 128×128 | `0 0 128 128` | raster `pattern0_10_4` / `image0_10_4` 128×128, `scale(0.0078125)` | full-colour PNG |
| Broadcaster | 61×61 | `0 0 61 61` | raster `pattern0_9_2` / `image0_9_2` **64×64** drawn into a 61×61 rect, `scale(0.015625)` | full-colour PNG |
| WhatsApp | 25×26 | `0 0 25 26` | 3 vector paths + `clipPath#clip0_384_427` (`rect 25×25 translate(0,0.755859)`) | `linearGradient paint0` `#1FAF38`→`#60D669`; `paint1` `#F9F9F9`→`#F7F7F7`; third path `white` |
| Messenger | 25×26 | `0 0 25 26` | raster `<rect y="0.755859" width="25" height="25" fill="url(#pattern0_384_438)">` → `image0_384_438` **1024×1024**, `scale(0.000976562)` | full-colour PNG |
| Instagram | 64×64 | `0 0 64 64` | raster `pattern0_102_83` / `image0_102_83` 64×64, `scale(0.015625)` | full-colour PNG |
| Email | 24×19 | `0 0 24 19` | 5 vector paths + `clipPath#clip0_384_456` (`rect 24×18 translate(0,0.755859)`) | Gmail palette: `#4285F4`, `#34A853`, `#EA4335`, `#FBBC04`, `#C5221F` |
| Call Tracking (Android) | 64×36 | `0 0 64 36` | raster `pattern0_125_2` / `image0_125_2` **128×128** with `transform="matrix(0.015625 0 0 0.0277778 -0.5 -1.05556)"` (non-uniform scale + offset crop) | full-colour PNG |

`preserveAspectRatio="none"` on every embedded raster → aspect ratio is not preserved; there is no `object-fit` anywhere.

---

#### Notes for rebuild

1. **Panel width is data-driven, not CSS.** `data-vertical-menu=900px` on the `<li>` is the only source of the 900px panel width; nothing in the captured CSS declares it. Combined with `--container-max-width:1140px` on `.e-con`, the inner boxed wrapper never actually hits its max-width — the 900px panel minus 2×50px padding gives an **800px content box**, split into three flex columns with a 40px column gap.
2. **The columns have no explicit width or flex-basis.** All three are `--container-widget-flex-grow:0` / `--container-widget-width:100%`; their relative widths come from Elementor's container defaults plus content, not from any authored value. If you rebuild in plain CSS you must decide the split yourself (rendered result ≈ Products wide enough for "WhatsApp Payment Automation", Integrations wide enough for the badge at `left:202px`).
3. **The badge offset is a hard-coded magic number.** `left:202px` assumes the Integrations column is ≥ ~240px wide. It is absolute-positioned against `.ekit-wid-con` and will detach visually if the column reflows. There is no z-index declared on it.
4. **Radius inconsistencies to preserve (or fix):**
   - `#7c14d86` (Teambox) is the only tile with a **base** radius of 6px and no hover-radius rule.
   - `#11804a7` (Email) and `#71a347a` (Call Tracking) hover to **5px**, not 6px.
   All 23 others: base 0px → hover 6px.
5. **Four dead tiles.** Paypal, Razorpay, PayU, Stripe render with no `<a>` wrapper — they still show the hover background and the lime title colour, so they *look* clickable but are not. This is almost certainly a content bug; decide deliberately whether to reproduce it.
6. **`elementor-animation-grow` scales the whole tile.** From Elementor's `animations.min.css` (not in the capture): `transition-duration:.3s; transition-property:transform;` and `:hover/:focus/:active { transform: scale(1.1) }`. A 1.1× scale on a tile inside a 9px-padded column with only 9px row gap means **adjacent tiles visually overlap on hover** — no `z-index` or `position` is set, so stacking follows DOM order (later tiles paint over earlier ones).
7. **A global custom-CSS rule almost — but does not — apply here:** `.elementskit-infobox.text-.text-left.icon-lef-right-aligin.elementor-animation-.media:hover{transform:scale(0.99)}` (in `scope-_global.css`) requires the class `elementor-animation-` (empty suffix) on the infobox. These tiles carry `elementor-animation-grow`, so the 0.99 shrink does **not** override the 1.1 grow. Only the inner `.elementskit-box-header` carries the empty `elementor-animation-` class. Easy to get wrong.
8. **Only `transform` transitions.** No transition is declared for `background-color`, `padding` or `color`, so the hover background, the padding re-application and the lime title colour all snap instantly while the scale eases over 300ms.
9. **Hover-only, no keyboard path.** `ekit-nav-dropdown-hover` + a trigger `<a>` with no `href` means the panel is unreachable by keyboard and invisible to a click-only interaction model. No `aria-expanded`, `aria-haspopup`, or `role="menu"` anywhere.
10. **Accessibility gap on icons:** all 16 SVGs are decorative-by-accident — no `aria-hidden`, no `<title>`, no `role="img"`. There is no image alt text in the entire panel.
11. **Icon assets are mixed vector/raster.** Only 7 icons (Teambox, Sales CRM, Chatbot Builder, Funnel Builder, WhatsApp Catalog, WhatsApp, Email) are true vectors; the other 9 are base64 PNGs wrapped in `<pattern>`/`<image>` — these will not recolour, will not respond to `currentColor`, and bloat the header HTML by ~380KB on every page load. Replacing them with real SVGs or external `<img>` files is the single biggest rebuild win.
12. **Call Tracking (Android)'s icon is a cropped raster** — `matrix(0.015625 0 0 0.0277778 -0.5 -1.05556)` non-uniformly squashes a 128×128 PNG into a 64×36 box with a negative offset. Reproduce the matrix exactly or re-export the artwork at 64×36.
13. **Vestigial description styling.** Every tile carries a full set of `.box-body > p` rules (Helvetica Neue 14/400, line-height 18.2px, `#686868`, `margin:0 0 0 16px`) plus a `:hover` colour, but no tile has a description paragraph. Safe to drop.
14. **`ekit-equal-height-enable{height:100%}` is dead** — every widget in the DOM has `ekit-equal-height-disable`.
15. **The stylesheet is emitted twice** (BLOCK 10 and BLOCK 16 are byte-identical, 58,255 chars each). Deduplicate on rebuild.
16. **Below 1024px the panel does not render as a dropdown at all** — the ElementsKit nav switches to the hamburger/off-canvas mode (`data-responsive-breakpoint="1024"`, `ekit_menu_responsive_tablet`), where the panel becomes an inline stacked block: card padding drops 50px→15px/20px, top margin 25px→0, column gaps go to 15px, Channels and Integrations gain a 10px top margin, item titles 18px→16px and icons 24px→18px.


### Mega menu — Industries

**Purpose / role in the page:** Full-width hover-triggered mega-menu panel under the header's "Industries" nav item — a 4 × 4 grid of 16 industry entry points (icon + name + one-line outcome promise) plus a 2-up auto-playing social-proof carousel at the bottom.

**Elementor container id(s):**
`LI.menu-item-189` (trigger, `data-vertical-menu=1300px`) → `div.elementskit-megamenu-panel` → `div.elementor.elementor-1915` (template post id **1915**, `data-elementor-type="wp-post"`, `data-elementor-post-type="elementskit_content"`)
- **#e2a6723** — panel shell (`e-flex e-con-boxed e-con e-parent`, `data-settings={"background_background":"classic"}`)
  - `> .e-con-inner`
    - **#6a08cfd** — icon-grid row (`e-con-full e-child`)
      - **#1a6aef6** — column 1 → widgets #52eed08, #a4f1f52, #c216f2f, #1b25624
      - **#706b7a0** — column 2 → widgets #ceae7f3, #8bc6252, #f626651, #ea36c5a
      - **#c476958** — column 3 → widgets #378a610, #10285dc, #7d0479f, #fb5dfd9
      - **#c3661fa** — column 4 → widgets #59019e5, #fc64f9b, #b1ae1e4, #3ff5015
    - **#9ee5100** — testimonial row (`e-con-full e-child`)
      - **#dec1a11** — testimonial inner row
        - **#e587b40** — `elementskit-testimonial` widget (swiper)

---

#### Layout

**Panel shell — #e2a6723**

| Property | Desktop (>1024px) | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| `--display` | `flex` | inherit | inherit |
| `--flex-direction` | `column` | inherit | inherit |
| `--gap` / `--row-gap` / `--column-gap` | `0px 0px` / `0` / `0` | inherit | inherit |
| `--content-width` (boxed inner) | `1353px` (applied via `@media(min-width:768px)`) | `1353px` | not applied below 768px |
| `--margin` (T/B/L/R) | `25px / 0 / 170px / 0` | `25px / 0 / 0 / 0` | `0 / 0 / 0 / 0` |
| `--padding` (T/B/L/R) | `50px / 50px / 50px / 50px` | `20px / 20px / 20px / 20px` | `15px / 15px / 20px / 20px` |
| background | `#FFFFFF` | same | same |
| border | `1px solid #F1F1F1` (all sides) | same | same |
| `--border-radius` | `20px 20px 20px 20px` | same | same |
| `box-shadow` | `0px 4px 10px 1px rgba(0, 0, 0, 0.09)` | same | same |
| `--align-self` (`.e-con`) | `center` | same | same |
| `--container-widget-width` | `100%` | — | — |
| `--flex-wrap-mobile` | `wrap` | — | — |
| min-height | not set | not set | not set |

Panel width is additionally constrained by the ElementsKit menu setting `data-vertical-menu=1300px` on the `<li>` (custom dropdown width = **1300px**), while the boxed inner content column is **1353px**. The `170px` left margin on desktop is what visually centres/offsets the panel under the navbar — it is a hard-coded nudge, not a computed centring.

**Icon-grid row — #6a08cfd** (`e-con-full`)
- `--display:flex`, `--flex-direction:row`
- `--gap:20px 40px` → `--row-gap:20px`, `--column-gap:40px`
- `--padding: 0 0 0 0`
- `--container-widget-height:100%`, `--container-widget-flex-grow:1`, `--container-widget-align-self:stretch`
- `--flex-wrap-mobile:wrap`
- No responsive overrides in the captured CSS — the grid stays `row` at every breakpoint; on mobile it relies on `--flex-wrap-mobile:wrap` (Elementor's mobile wrap flag).

**Columns — #1a6aef6 / #706b7a0 / #c476958 / #c3661fa** (identical rule sets, `e-con-full`)
- `--display:flex`, `--flex-direction:column`
- `--gap:5px 20px` → `--row-gap:5px`, `--column-gap:20px`
- `--padding: 0 0 0 0`
- `--container-widget-width:100%`, `--container-widget-flex-grow:0`, `--container-widget-align-self:initial`
- **No explicit width is set on any column** — they are flex children that share the row equally (4 equal columns, minus 3 × 40px column gaps). No responsive overrides at all.

**Grid summary:** 4 columns × 4 rows = **16 items**. Column gap **40px**, row gap between the grid's own rows **20px**, vertical gap between items inside a column **5px**.

**Testimonial row — #9ee5100** (`e-con-full`)
- `--display:flex`, `--flex-direction:row`, `--margin-top:28px`, all other margins `0`, `--padding: 0 0 0 0`
- `--container-widget-height:100%`, `--container-widget-flex-grow:1`, `--container-widget-align-self:stretch`

**Testimonial inner — #dec1a11** (`e-con-full`)
- `--display:flex`, `--flex-direction:row`, `--margin: 0 0 0 0`, `--padding: 0 0 0 0`

**Breakpoints actually present in the CSS for this section:** `@media(min-width:768px)`, `@media(max-width:1024px)`, `@media(max-width:767px)`. The ElementsKit nav itself carries `data-responsive-breakpoint="1024"` and `ekit_menu_responsive_tablet`, so at **≤1024px** the whole mega menu collapses into the hamburger/off-canvas menu and the panel is rendered as an accordion-style mobile builder content (`elementskit-mobile-builder-content` on the `<li>`).

---

#### Content (verbatim)

Trigger link text: **Industries** (followed by a chevron-down SVG indicator)

Grid items, in DOM order (column 1 top→bottom, then column 2, 3, 4):

1. **Education** — Automate Follow-Ups & Enquiries
2. **Real Estate** — Convert Inquiries to Site Visits.
3. **Automotive** — Sell More Vehicles, Faster.
4. **Hair Transplant** — Nurture Leads. Book Consultations.
5. **Health** — Get Bookings. Retain Patients
6. **Travel** — Get More Bookings, Hassle-Free.
7. **Finance** — Capture Leads. Automate Reminders.
8. **Gym & Fitness** — Drive Renewals. Engage Members.
9. **Hospitality** — Delight Guests. Upsell Smarter.
10. **IT / SaaS** — Automate Sales. Scale Support Fast.
11. **Water Purifier** — Remind Service. Collect Payments.
12. **Dental Clinics** — Follow Up. Reduce No-Shows.
13. **Salon & Spa** — Fill Appointments. Increase Repeats.
14. **Dietitians & Apps** — Personalize Plans. Retain Clients.
15. **Laundry** — Schedule Pick-up. Build Loyalty
16. **Derma Clinics** — Convert Inquiries. Retain Patients.

> Note the deliberate copy inconsistencies to preserve: item 1 uses an ampersand and **no** terminal period; items 5 and 15 have **no** terminal period; all others end with a period. Source markup encodes `&amp;` in "Automate Follow-Ups &amp; Enquiries", "Gym &amp; Fitness", "Dietitians &amp; Apps".

Testimonial carousel copy (4 slides = 2 unique quotes, each repeated once):

- Slide 1 (`elementor-repeater-item-27003f4`):
  “We automated job applications and billing follow-ups—our HR and finance teams now work faster with less back-and-forth.”
  — Operations Manager, ClariPay Solutions
- Slide 2 (`elementor-repeater-item-e1b5400`):
  “Picky Assist helped us automate most support queries, reduce calls, and give our customers faster service they actually appreciate.”
  — Sales Head, Nexoma ERP Solutions
- Slide 3 (`elementor-repeater-item-59da430`): identical to slide 1
- Slide 4 (`elementor-repeater-item-11d2dfb`): identical to slide 2

Quotes use curly quotation marks `“ ”` and an em dash `—` (both in the quote body and as the attribution prefix). The `<span class="elementskit-author-des">` (designation) is present but **empty** on all 4 slides.

No eyebrow, no panel heading, no "View all" CTA, no badges, no images, no alt text anywhere in this panel (all graphics are inline SVG).

---

#### Components / cards

##### A. Industry tile — `elementskit-icon-box` widget × **16**

Full instance list with element ids and targets:

| # | Element id | Title | Descriptor | href | Icon SVG (w×h, viewBox) | paths |
|---|---|---|---|---|---|---|
| 1 | #52eed08 | Education | Automate Follow-Ups & Enquiries | `/industries/education/` | 25×21, `0 0 25 21` | 4 |
| 2 | #a4f1f52 | Real Estate | Convert Inquiries to Site Visits. | `/industries/real-estate/` | 25×23, `0 0 25 23` | 10 |
| 3 | #c216f2f | Automotive | Sell More Vehicles, Faster. | `/industries/automotive/` | 25×26, `0 0 25 26` | 9 |
| 4 | #1b25624 | Hair Transplant | Nurture Leads. Book Consultations. | `/industries/hair-transplant/` | 25×24, `0 0 25 24` | 6 |
| 5 | #ceae7f3 | Health | Get Bookings. Retain Patients | `/industries/health/` | 25×20, `0 0 25 20` | 1 |
| 6 | #8bc6252 | Travel | Get More Bookings, Hassle-Free. | `/industries/travel/` | 25×25, `0 0 25 25` | 3 |
| 7 | #f626651 | Finance | Capture Leads. Automate Reminders. | `/industries/finance/` | 32×25, `0 0 32 25` | 4 |
| 8 | #ea36c5a | Gym & Fitness | Drive Renewals. Engage Members. | `/industries/gym-fitness/` | 26×34, `0 0 26 34` | 3 |
| 9 | #378a610 | Hospitality | Delight Guests. Upsell Smarter. | `/industries/hospitality/` | 26×26, `0 0 26 26` | 6 |
| 10 | #10285dc | IT / SaaS | Automate Sales. Scale Support Fast. | `/industries/it-saas/` | 28×23, `0 0 28 23` | 1 |
| 11 | #7d0479f | Water Purifier | Remind Service. Collect Payments. | `/industries/water-purifier/` | 25×25, `0 0 25 25` | 4 |
| 12 | #fb5dfd9 | Dental Clinics | Follow Up. Reduce No-Shows. | `/industries/dental-clinics/` | 26×26, `0 0 26 26` | 1 |
| 13 | #59019e5 | Salon & Spa | Fill Appointments. Increase Repeats. | `/industries/salon-spa/` | 26×23, `0 0 26 23` | 6 |
| 14 | #fc64f9b | Dietitians & Apps | Personalize Plans. Retain Clients. | `/industries/dietitians-apps/` | 26×27, `0 0 26 27` | 4 |
| 15 | #b1ae1e4 | Laundry | Schedule Pick-up. Build Loyalty | `/industries/laundry/` | 25×25, `0 0 25 25` | 16 |
| 16 | #3ff5015 | Derma Clinics | Convert Inquiries. Retain Patients. | `/industries/derma-clinics/` | 25×29, `0 0 25 29` | 7 |

**Per-tile anatomy (identical markup for all 16):**

```
div.elementor-element.elementor-element-<id>.ekit-equal-height-disable
  .elementor-widget.elementor-widget-elementskit-icon-box
  > div.elementor-widget-container
    > div.ekit-wid-con
      > a[href=…].ekit_global_links                          ← whole tile is the link
        > div.elementskit-infobox.text-.text-left.icon-lef-right-aligin.elementor-animation-grow.media
          > div.elementskit-box-header.elementor-animation-
            > div.elementskit-info-box-icon.text-center
              > svg (inline, fill="none", paths fill="#7ECB2A")
          > div.box-body
            > h3.elementskit-info-box-title  → industry name
            > p                              → descriptor
```

**Box styling (identical for all 16):**

| Token | Default | Hover |
|---|---|---|
| `.elementskit-infobox` background | none (transparent) | `#F5F5F55E` (= `#F5F5F5` @ ~37% alpha, `rgba(245,245,245,0.369)`) |
| padding | `9px 9px 9px 9px` | `9px 9px 9px 9px` (unchanged) |
| border | `border-style:none` | — |
| border-radius | `0px 0px 0px 0px` | `6px 6px 6px 6px` |
| box-shadow | not set | not set |
| transform | — | `.elementor-animation-grow` (Elementor "Grow" hover animation) |
| title colour | `#333333` | `#7ECB2A` |
| body-copy colour | `#686868` | `#686868` (explicitly re-declared — no change) |

Layout inside the tile: media object (`icon-lef-right-aligin media` = icon left, text right, left-aligned). Icon wrapper margin `0 0 0 0`; title margin `0px 0px 8px 16px`; paragraph margin `0px 0px 0px 16px` — the **16px left margin** on both text nodes is the only gutter between icon and text.

`ekit-equal-height-disable` is applied in markup, so the `.ekit-equal-height-enable` rules (which would set `height:100%` on the widget, its `> div`, `.ekit-wid-con` and `.elementskit-infobox`) are present in CSS but **inactive**.

##### B. Testimonial carousel — `elementskit-testimonial` widget #e587b40 × 1 (4 slides)

Root: `div.elementskit-testimonial-slider.ekit_testimonial_style_5.arrow_inside` → `div.ekit-main-swiper.swiper` → `.swiper-wrapper` → 4 × `.swiper-slide > .swiper-slide-inner > .elementskit-single-testimonial-slider.elementskit-testimonial-slider-block-style.elementskit-testimonial-slider-block-style-two`

Card anatomy: watermark quote icon (`.elementskit-commentor-header > .elementskit-icon-content.elementskit-watermark-icon`) → quote paragraph (`.elementskit-commentor-content > p`) → attribution (`.elementskit-commentor-bio > .elementkit-commentor-details > .elementskit-profile-info > strong.elementskit-author-name` + empty `span.elementskit-author-des`).

Card box styling:
- background `#FFFFFF`
- padding `21px 19px 21px 19px`
- box-shadow `0px 0px 4px 0px rgba(0, 0, 0, 0.1)`
- border-radius `14px 14px 14px 14px`
- border `1px solid #5EC941` (all sides) — bright green outline
- `.swiper-wrapper` padding `0px 0px 0px 0px`
- Slide gutter variable `--ekit_testimonial_left_right_spacing`: **15px** desktop → **10px** at ≤1024px and ≤767px
- `--ekit_testimonial_slidetoshow: 2`
- `ekit_testimonial_style_5 .elementskit-watermark-icon { position: unset }` (overrides the style-5 absolute watermark placement)
- No avatar images used, though CSS reserves `.elementskit-commentor-bio .elementskit-commentor-image > img { height:70px; width:70px }`

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| Industries | Nav trigger (`a.ekit-menu-nav-link`, **no href attribute** — non-navigating) | — | Inter Tight, 16px, 400, `#14140F`, padding `0 6px 0 6px`; trailing chevron SVG `.elementskit-submenu-indicator.ekit-svg-icon.icon-down-arrow1` (viewBox `0 0 32 32`) coloured `#101010` / `fill:#101010`, `border-style:none` | link + indicator → `#61CE70` on `:hover`, `:focus`, `:active` and on `li:hover > a`; `li:hover > a { border-style:none }`; `.current-menu-item` / `.current-menu-ancestor` → `#707070` | Panel reveal via custom CSS: `.elementskit-navbar-nav-default.ekit-nav-dropdown-hover .elementskit-megamenu-has:hover > .elementskit-megamenu-panel { opacity:1; visibility:visible; transform:translateY(0); pointer-events:auto; }` (the hidden/offset default state lives in the ElementsKit plugin stylesheet, which is **not** in the captured CSS) |
| Education | Tile link (whole card is the anchor, `.ekit_global_links`) | `/industries/education/` | see tile table above | bg `#F5F5F55E`, radius 6px, title `#7ECB2A` | `.elementor-animation-grow` |
| Real Estate | Tile link | `/industries/real-estate/` | ” | ” | ” |
| Automotive | Tile link | `/industries/automotive/` | ” | ” | ” |
| Hair Transplant | Tile link | `/industries/hair-transplant/` | ” | ” | ” |
| Health | Tile link | `/industries/health/` | ” | ” | ” |
| Travel | Tile link | `/industries/travel/` | ” | ” | ” |
| Finance | Tile link | `/industries/finance/` | ” | ” | ” |
| Gym & Fitness | Tile link | `/industries/gym-fitness/` | ” | ” | ” |
| Hospitality | Tile link | `/industries/hospitality/` | ” | ” | ” |
| IT / SaaS | Tile link | `/industries/it-saas/` | ” | ” | ” |
| Water Purifier | Tile link | `/industries/water-purifier/` | ” | ” | ” |
| Dental Clinics | Tile link | `/industries/dental-clinics/` | ” | ” | ” |
| Salon & Spa | Tile link | `/industries/salon-spa/` | ” | ” | ” |
| Dietitians & Apps | Tile link | `/industries/dietitians-apps/` | ” | ” | ” |
| Laundry | Tile link | `/industries/laundry/` | ” | ” | ” |
| Derma Clinics | Tile link | `/industries/derma-clinics/` | ” | ” | ” |

All 16 tile anchors are relative paths, no `target`, no `rel`, no `title`, no `aria-label`.

**Carousel (swiper) — exact `data-config` on #e587b40:**

```json
{"rtl":false,"arrows":false,"dots":false,"pauseOnHover":true,"autoplay":true,
 "speed":1000,"slidesPerGroup":1,"slidesPerView":2,"loop":true,"spaceBetween":15,
 "breakpoints":{
   "320": {"slidesPerView":1,"slidesPerGroup":1,"spaceBetween":10},
   "768": {"slidesPerView":2,"slidesPerGroup":1,"spaceBetween":10},
   "1024":{"slidesPerView":2,"slidesPerGroup":1,"spaceBetween":15}}}
```

- Autoplay: **on**, pause on hover: **on**, loop: **on**, transition speed **1000ms**
- Navigation arrows: **hidden** (`arrows:false`) — the wrapper still carries the `arrow_inside` class
- Pagination dots: **hidden** (`dots:false`)
- Autoplay delay is not specified in the config (ElementsKit default applies)

**Not present in this section:** tabs, accordions, popups/modals, counters, marquees, video embeds/lightboxes, scroll (`fadeInUp`-style) animation classes, sticky behaviour. The only entrance motion is the panel's own hover reveal.

---

#### Typography

| Role | Font family | Size (desktop / tablet ≤1024 / mobile ≤767) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|
| Nav trigger "Industries" | `"Inter Tight", Sans-serif` | 16px / 16px / 16px (mobile off-canvas: colour `#000000`, padding `10px 15px`) | 400 | not set | not set | `#14140F` (hover `#61CE70`) | none |
| Tile title `h3.elementskit-info-box-title` | `"Inter Tight", Sans-serif` | **18px** / 18px / **16px** | 500 | not set | not set | `#333333` → hover `#7ECB2A` | none |
| Tile descriptor `.box-body > p` | `"Inter Tight", Sans-serif` | 14px / 14px / 14px | 400 | `18.2px` (=1.3) | not set | `#686868` (hover unchanged) | none |
| Testimonial quote `.elementskit-commentor-content > p` | `"Inter Tight", Sans-serif` | **18px** / **16px** / **16px** | 400 | not set | `-0.18px` | `#14140F` | none |
| Testimonial author `strong.elementskit-author-name` | `"Inter Tight", Sans-serif` | **18px** / **16px** / **16px** | 500 | `21px` | `-0.444px` | `#78CA0D` (`--e-global-color-primary`) | none |
| Testimonial designation `.elementskit-author-des` | — | — | — | — | — | — | empty element |

Kit 7 global typography tokens in force: `--e-global-typography-primary-font-family:"Inter Tight"` / weight 600; secondary 400; text 400; accent 500. Every explicit declaration in this section names `"Inter Tight", Sans-serif` directly rather than through a token.

Margins on text nodes: title `margin:0px 0px 8px 16px; padding:0`; descriptor `margin:0px 0px 0px 16px`; quote `margin:10px 0px 18px 0px`; author `margin-bottom:0`; `.elementskit-commentor-bio { margin: 0 }`.

---

#### Iconography & media

- **Source/set:** 16 bespoke inline `<svg>` icons (uploaded through the ElementsKit icon-box SVG picker) — not an icon-font set. Each `<svg>` carries `xmlns`, explicit `width`/`height`, matching `viewBox`, and `fill="none"` on the root; every `<path>` carries a hard-coded `fill="#7ECB2A"`.
- **Intrinsic sizes:** see the tile table — mostly 25–26px on the long edge, ranging 25×20 (Health) to 26×34 (Gym & Fitness) and 32×25 (Finance). Aspect ratios are per-icon; no `object-fit` involved (inline vector).
- **CSS icon colour:** `.elementskit-info-box-icon { color:#656565; fill:#656565 }` — **overridden** by the per-path `fill="#7ECB2A"`, so the icons render leaf-green, not grey.
- **CSS icon size:** `.elementskit-infobox .elementskit-info-box-icon { font-size:25px; transform:rotate(0deg) }`, dropping to `font-size:18px` at ≤767px — these affect the wrapper's font-size only; the SVGs have explicit pixel `width`/`height` attributes so they do **not** scale with it (unless the missing ElementsKit plugin CSS sizes `svg` in `em`).
- Icon wrapper: `.elementskit-info-box-icon.text-center`, margin `0 0 0 0` inside `.elementskit-box-header`.
- **Submenu indicator:** inline SVG chevron, `viewBox="0 0 32 32"`, classes `elementskit-submenu-indicator ekit-svg-icon icon-down-arrow1`, colour `#101010` → `#61CE70` on hover.
- **Testimonial watermark:** inline SVG double-quote glyph, `width="48" height="37" viewBox="0 0 48 37"`, single path `fill="#B6B6B6" fill-opacity="0.35"`. CSS caps it at `width:47px` (`.elementskit-watermark-icon > svg`) / `font-size:47px` (`> i`), `margin-bottom:0`, `padding:0`, `border-radius:0`.
- **No raster images, no `<img>`, no `srcset`, no alt text anywhere in this panel.**

---

#### Notes for rebuild

1. **Panel reveal mechanics.** The `<li>` carries `class="… nav-item elementskit-dropdown-has top_position elementskit-dropdown-menu-custom_width elementskit-megamenu-has elementskit-mobile-builder-content"` and `data-vertical-menu=1300px`. The parent nav container is `#ekit-megamenu-primary.elementskit-menu-container.elementskit-navbar-nav-default.ekit-nav-menu-one-page-no.ekit-nav-dropdown-hover`, list `ul#menu-primary.elementskit-navbar-nav.elementskit-menu-po-center.submenu-click-on-icon`. Reveal is **hover-based** (`ekit-nav-dropdown-hover`) and the only reveal rule in the captured CSS is the theme custom-CSS block that sets `opacity:1; visibility:visible; transform:translateY(0); pointer-events:auto`. The corresponding closed state (opacity 0 / translateY offset / transition duration) lives in the ElementsKit plugin stylesheet, which is **not** in the captured files — rebuild it as a translateY-in fade.
2. **`.elementor-animation-grow` is not defined in any captured stylesheet** (Elementor's `hover-animation.min.css` was not downloaded). Its stock definition is `transition-duration:.3s; transition-property:transform;` with `:hover { transform: scale(1.1) }`. Treat as "class applied, definition external".
3. **A near-miss custom rule to be aware of:** the theme custom CSS contains
   `.elementskit-infobox.text-.text-left.icon-lef-right-aligin.elementor-animation-.media:hover { transform: scale(0.99,0.99) }`.
   It requires the class `elementor-animation-` (empty) on the infobox; these tiles carry `elementor-animation-grow`, so **the 0.99 shrink does NOT apply here** — only the inner `.elementskit-box-header` has `elementor-animation-`. Do not copy the shrink into this panel.
4. **Another near-miss:** custom CSS `span.elementskit-profile-info { background:linear-gradient(45deg,#0b3f2a,#17632d); padding:18px 30px; border-bottom-left-radius:15px; border-bottom-right-radius:15px }` targets a `span`. Here `.elementskit-profile-info` is a **`div`**, so the dark-green gradient footer does **not** render on these testimonial cards. Keep the element a `div` or you will accidentally introduce a green block.
5. **`.elementskit-commentor-content { margin-bottom: 0 !important }`** is forced at `@media (min-width:768px) and (max-width:1010px)` and at `@media (max-width:767px)` — this collapses the 18px bottom margin of the quote paragraph on tablet/mobile.
6. **`.elementskit-menu-overlay { display: none !important }`** — the off-canvas dimmer is globally disabled.
7. **Hover background alpha:** `#F5F5F55E` is an 8-digit hex; `5E` = 94/255 ≈ **0.369 alpha**. Many builders will silently drop the alpha — write it as `rgba(245,245,245,0.369)` if 8-digit hex is unsupported.
8. **Radius appears only on hover.** Tiles are square-cornered at rest (`border-radius:0`) and become `6px` on hover — the padding stays `9px` in both states, so there is no layout shift, only a background/rounding change.
9. **Column count is hard-structured**, not a CSS grid: four sibling flex containers each holding four widgets. There are **no responsive overrides on the row or the columns**, so on narrow viewports the four columns only reflow via Elementor's `--flex-wrap-mobile:wrap`. In practice the panel is replaced by the mobile builder content at ≤1024px (`data-responsive-breakpoint="1024"`).
10. **Desktop offset quirk:** `--margin-left:170px` on #e2a6723 pushes the whole panel right on desktop and is zeroed at ≤1024px. Combined with `--align-self:center` and `--content-width:1353px` this produces an intentionally off-centre panel — do not "fix" it to centred.
11. **Elementor global tokens present:** `--e-global-color-primary:#78CA0D` is used for the testimonial author name. The tile title `#333333`, body `#686868`, icon-CSS `#656565`, tile hover green `#7ECB2A`, testimonial border `#5EC941` and quote ink `#14140F` are all literal values, **not** tokens — `#7ECB2A` (leaf/lime) and `#5EC941` are two different greens and both differ from `--e-global-color-primary #78CA0D`; keep all three distinct.
12. **`z-index` / stacking:** nothing set on any element in this section; the panel relies on ElementsKit's own dropdown stacking. No absolute positioning, no decorative shapes, no overlays inside the panel.
13. Elementor base container CSS (`.e-con`, `.e-con-inner` width resolution) is **absent from the captured stylesheets**; only kit-level `.e-con{--container-max-width:1140px}` (1024px at ≤1024, 767px at ≤767) and `.elementor-widget:not(:last-child){margin-block-end:20px}` / `--widgets-spacing:20px 20px` are present. The element-level `--content-width:1353px` is what governs this panel's inner width above 768px.
14. Every tile widget also carries `ekit-equal-height-disable`; the matching `ekit-equal-height-enable` rules exist in CSS but never fire — tiles are **not** height-matched.


### Mega menu — Solutions by role + Problems We Solve

**Purpose / role in the page:** Two hover-triggered mega-menu panels in the sticky header nav — panel (a) routes visitors by job role, panel (b) routes them by the business pain they want fixed; both are pure link-directories into `/solutions/*` landing pages.

**Elementor container id(s):**

Panel A — "Solutions" (ElementsKit content template **post id 3483**, `.elementor-3483`)
```
LI.menu-item-190 (data-vertical-menu=799px)
└ A.ekit-menu-nav-link "Solutions" + SVG.elementskit-submenu-indicator
└ DIV.elementskit-megamenu-panel
  └ #73d6168  e-con-boxed / e-parent   (white card)
    └ .e-con-inner
      └ #605ae24  e-con-full  (row, gap 20px)
        ├ #9906f31  (column, gap 5px) → #55e6e62, #065cf94, #0ec873b
        └ #715a669  (column, gap 5px) → #7813626, #43d1403, #bc8a562
```

Panel B — "Problems We Solve" (ElementsKit content template **post id 5545**, `.elementor-5545`)
```
LI.menu-item-5544 (data-vertical-menu=1077px)
└ A.ekit-menu-nav-link "Problems We Solve" + SVG.elementskit-submenu-indicator
└ DIV.elementskit-megamenu-panel
  └ #92b994d  e-con-boxed / e-parent   (white card)
    └ .e-con-inner
      └ #591bc82  e-con-full  (row, row-gap 20px / column-gap 40px)
        ├ #8a710b0  (column, gap 10px) → #7f0d78e (H2) + #d7c3929, #4044efa, #652da25, #138c9d7, #becf154
        ├ #ca9f8e1  (column, gap 10px) → #bc966e7 (H2) + #04c8f2e, #f58e389, #cf84dc7
        └ #6f431d2  (column, gap 10px) → #ab30e2b (H2) + #5b21d93, #0f2ed1f, #d50a9f0, #7680e95
```

Both panels sit inside nav widget **#60d104b** (`ekit-nav-menu.default`) in header template **1789**, inside `#ekit-megamenu-primary.elementskit-navbar-nav-default.ekit-nav-dropdown-hover` → `ul#menu-primary.elementskit-navbar-nav.elementskit-menu-po-center.submenu-click-on-icon`.

---

#### Layout

##### Panel A shell — `#73d6168`
| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| panel width | `data-vertical-menu=799px` (ElementsKit custom dropdown width) | menu collapses to hamburger drawer | as tablet |
| `--display` / `--flex-direction` | `flex` / `row` | — | — |
| `--content-width` (on `.e-con-inner`) | **699px** (`@media(min-width:768px)`) | — | — |
| `--gap` | not set → inherits Kit `--widgets-spacing: 20px 20px` | — | — |
| padding | `50px 50px 50px 50px` | `20px 20px 20px 20px` | `15px 20px 15px 20px` |
| margin | `25px 0 0 0` (top gap under the nav link) | `0 0 0 0` | inherits tablet `0` |
| background | `#FFFFFF` | — | — |
| border | `1px solid #F1F1F1` (all four sides) | — | — |
| `--border-radius` | `20px 20px 20px 20px` | — | — |
| box-shadow | `0px 4px 10px 1px rgba(0,0,0,0.09)` | — | — |
| `--align-self` (as `.e-con`) | `center` | — | — |
| `--flex-wrap-mobile` | `wrap` | — | — |
| `--container-widget-height` / `-flex-grow` / `-align-self` | `100%` / `1` / `stretch` | — | — |
| min-height | not set | not set | not set |

- `#605ae24` (`e-con-full`): `--display:flex; --flex-direction:row; --gap:20px 20px (row 20 / col 20); padding 0; --flex-wrap-mobile:wrap; --container-widget-height:100%; --container-widget-flex-grow:1; --container-widget-align-self:stretch`.
- `#9906f31` and `#715a669` (both `e-con-full`, identical): `--display:flex; --flex-direction:column; --gap:5px 20px (row 5 / col 20); --container-widget-width:100%; --container-widget-flex-grow:0; margin 0; padding 0; --flex-wrap-mobile:wrap`. **No `--width` is set** on either column — they share the row per Elementor's default child-container flex behaviour (2 equal columns of ~340px inside the 699px inner).

##### Panel B shell — `#92b994d`
| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| panel width | `data-vertical-menu=1077px` | hamburger drawer | as tablet |
| `--display` / `--flex-direction` | `flex` / `row` | — | — |
| `--content-width` | **1076px** (`@media(min-width:768px)`) | — | — |
| padding | `50px 50px 50px 50px` | `20px 20px 20px 20px` | `15px 20px 15px 20px` |
| margin | `25px 0 0 0` | `0 0 0 0` | inherits tablet `0` |
| background | `#FFFFFF` | — | — |
| border | `1px solid #F1F1F1` | — | — |
| `--border-radius` | `20px 20px 20px 20px` | — | — |
| box-shadow | `0px 4px 10px 1px rgba(0,0,0,0.09)` | — | — |
| `--align-self` | **not set** (unlike Panel A) | — | — |
| `--flex-wrap-mobile` | `wrap` | — | — |

- `#591bc82` (`e-con-full`): `--display:flex; --flex-direction:row; --gap:20px 40px` → **row-gap 20px, column-gap 40px**; padding 0; `--flex-wrap-mobile:wrap`; `--container-widget-height:100%; --container-widget-flex-grow:1; --container-widget-align-self:stretch`.
- `#8a710b0`, `#ca9f8e1`, `#6f431d2` (all `e-con-full`, byte-identical CSS): `--display:flex; --flex-direction:column; --gap:10px 0px` → **row-gap 10px, column-gap 0**; `--container-widget-width:100%; --container-widget-flex-grow:0`; margin 0; padding 0; `--flex-wrap-mobile:wrap`. No `--width` set → 3 equal columns.

##### Breakpoints actually found
- `@media(min-width:768px)` — sets `--content-width` on both panel shells only.
- `@media(max-width:1024px)` — panel padding drops 50px → 20px; panel margin-top 25px → 0. Also the whole ElementsKit nav switches to the hamburger/off-canvas drawer (`nav.ekit-wid-con.ekit_menu_responsive_tablet` + `data-responsive-breakpoint="1024"`), so both panels render as drawer content, not floating cards, at ≤1024px.
- `@media(max-width:767px)` — panel padding `15px 20px`; all icon-box titles 18px → **16px**; all icon `font-size` 25px/24px → **18px**; Panel B group-heading widget-container bottom padding 5px → **15px**.

---

#### Content (verbatim)

**Panel A — Solutions** (no eyebrow, no heading, no CTA — six entries only)

| # | Title (H3) | Descriptor (P) |
|---|---|---|
| 1 | `Sales` | `Faster Closures. Zero Missed Leads.` |
| 2 | `Marketing` | `Track ROI. Data Driven Funnels` |
| 3 | `Support` | `Reduce Tickets. Delight Customers.` |
| 4 | `Accounts` | `Collect Payments. Improve Cash Flow.` |
| 5 | `HR` | `Automate Hiring. Streamline Onboarding.` |
| 6 | `Management / Owner` | `Shape the Strategy. Scale Success.` |

Trigger label: `Solutions`

**Panel B — Problems We Solve** (three group headings, twelve items, no descriptors)

Trigger label: `Problems We Solve`

Group 1 heading (H2): `Marketing & Sales` (markup: `Marketing &amp; Sales`)
1. `Don’t Know Ad ROI` (curly apostrophe U+2019)
2. `No Repeat Customers`
3. `Missed Follow-ups`
4. `No Sales Visibility`
5. `No Call Tracking`

Group 2 heading (H2): `Team & Operations` (markup: `Team &amp; Operations`)
6. `Need to Grow Without Hiring`
7. `Can’t Track Field Team` (curly apostrophe)
8. `Key Staff Quit Suddenly`

Group 3 heading (H2): `Communication Chaos`
9. `Scattered WhatsApp Conversations`
10. `Too Many Support Requests`
11. `Messy Sales Stack`
12. `Lost Customers Never Reached`

No image `alt` text exists anywhere in this section — every icon is an inline `<svg>` with no `<title>`/`aria-label`, and the one raster icon is a base64 `<image>` inside an SVG with no alt.

---

#### Components / cards

Both panels use the same widget: **`elementskit-icon-box.default`**, wrapper markup identical for all 18 instances:

```html
<div class="elementor-element elementor-element-XXXXXXX ekit-equal-height-disable elementor-widget elementor-widget-elementskit-icon-box" data-id="XXXXXXX" data-element_type="widget" data-widget_type="elementskit-icon-box.default">
  <div class="elementor-widget-container">
    <div class="ekit-wid-con">
      <a href="…" class="ekit_global_links">
        <div class="elementskit-infobox text- text-left icon-lef-right-aligin elementor-animation-grow media  ">
          <div class="elementskit-box-header elementor-animation-">
            <div class="elementskit-info-box-icon  text-center"> <svg …/> </div>
          </div>
          <div class="box-body">
            <h3 class="elementskit-info-box-title"> Title </h3>
            <p>Descriptor</p>   <!-- Panel A only -->
          </div>
        </div>
      </a>
    </div>
  </div>
</div>
```
Layout classes: `icon-lef-right-aligin` + `media` = horizontal media object (icon left, text block right), `text-left` = left-aligned copy, icon block itself `text-center`. `ekit-equal-height-disable` on all 18 (the `.ekit-equal-height-enable{height:100%}` rules are emitted but never active).

##### Panel A — role cards (exactly 6)

| # | elid | href | Icon SVG (w×h, viewBox) | Icon paint |
|---|---|---|---|---|
| 1 | `#55e6e62` | `/industries/sales/` | 25×25, `0 0 25 25` | 1 path `fill="#7ECB2A"` |
| 2 | `#065cf94` | `/solutions/marketing/` | 25×22, `0 0 25 22` | 1 path `fill="#7ECB2A"` |
| 3 | `#0ec873b` | `/solutions/support/` | 19×25, `0 0 19 25` | 1 path `fill="#7ECB2A"` |
| 4 | `#7813626` | `/solutions/accounts/` | 32×25, `0 0 32 25` | 4 paths `fill="#7ECB2A"` |
| 5 | `#43d1403` | `/solutions/hr/` | 26×26, `0 0 26 26` | 1 path `fill="#7ECB2A"` |
| 6 | `#bc8a562` | `/solutions/management/` | 57×57, `0 0 57 57` | **raster**: `<rect fill="url(#pattern0_76_3)">` → `<pattern>` → `<use transform="scale(0.0078125)">` → `<image id="image0_76_3" width="128" height="128" preserveAspectRatio="none" xlink:href="data:image/png;base64,iVBORw0…">` |

Per-card box styling (identical for all 6):
- Box (`.elementskit-infobox`): `padding: 9px 9px 9px 9px; border-style: none; border-radius: 0 0 0 0;` background not set (transparent).
- **Hover** (`.elementskit-infobox:hover`): `background-color:#F5F5F55E` (≈ `#F5F5F5` at 37% alpha), `padding: 9px 9px 9px 9px` (unchanged → no layout shift), `border-radius: 6px 6px 6px 6px`.
- Title (`.elementskit-info-box-title`): `margin: 0 0 8px 16px; padding: 0;` — the `16px` left margin is the icon↔text gutter.
- Body `<p>`: `margin: 0 0 0 16px`.
- Icon wrapper: `color:#656565; fill:#656565` (inert — the inline SVGs carry their own `fill="#7ECB2A"`), `font-size:25px` (18px ≤767px), `transform: rotate(0deg)`, `margin: 0` inside `.elementskit-box-header`.
- No per-card shadow, no per-card border.

##### Panel B — problem cards (exactly 12)

| # | elid | Column | href | Icon SVG (w×h, viewBox) | Icon paint |
|---|---|---|---|---|---|
| 1 | `#d7c3929` | `#8a710b0` | `/solutions/dont-know-ad-roi/` | 683×683, `0 0 683 683` | 17 paths `stroke="#7ECB2A"`, `stroke-width="20"`, `stroke-linecap/linejoin="round"`, `stroke-miterlimit="10"`; uses `<mask id="mask0_4479_82">` + `<clipPath id="clip0_4479_82">` |
| 2 | `#4044efa` | `#8a710b0` | `/solutions/no-repeat-customers/` | 512×512, `0 0 512 512` | 2 paths `fill="#7ECB2A"` |
| 3 | `#652da25` | `#8a710b0` | `/solutions/missed-follow-ups/` | 566×566, `0 0 566 566` | 7 paths `fill="#7ECB2A"` |
| 4 | `#138c9d7` | `#8a710b0` | `/solutions/no-sales-visibility/` | 623×623, `0 0 623 623` | 3 paths `fill="#7ECB2A"` |
| 5 | `#becf154` | `#8a710b0` | `/no-call-tracking/` ← **no `/solutions/` prefix** | 683×683, `0 0 683 683` | 2 paths `fill="#7ECB2A"` |
| 6 | `#04c8f2e` | `#ca9f8e1` | `/solutions/need-to-grow-without-hiring/` | 509×509, `0 0 509 509` | 2 paths `fill="#7ECB2A"` |
| 7 | `#f58e389` | `#ca9f8e1` | `/solutions/cant-track-field-team/` | (see note) | `fill="#7ECB2A"` |
| 8 | `#cf84dc7` | `#ca9f8e1` | `/solutions/key-staff-quit-suddenly/` | 512×512, `0 0 512 512` | 1 path `fill="#7ECB2A"` |
| 9 | `#5b21d93` | `#6f431d2` | `/solutions/scattered-whatsapp-conversations/` | 733×733, `0 0 733 733` | 1 path `fill="#7ECB2A"` |
| 10 | `#0f2ed1f` | `#6f431d2` | `/solutions/too-many-support-requests/` | 551×551, `0 0 551 551` | 4 paths `fill="#7ECB2A"` |
| 11 | `#d50a9f0` | `#6f431d2` | `/solutions/messy-sales-stack-page/` | 512×512, `0 0 512 512` | 1 path `fill="#7ECB2A"` |
| 12 | `#7680e95` | `#6f431d2` | `/solutions/lost-customers-never-reached/` | 645×645, `0 0 645 645` | 2 paths `fill="#7ECB2A"` |

Per-card box styling (identical for 11 of 12):
- Box: `padding: 9px 9px 5px 9px;` (note the **asymmetric 5px bottom**, vs 9px in Panel A) `border-style: none; border-radius: 0 0 0 0;`
- **Hover**: `background-color:#F5F5F55E; padding: 9px 9px 5px 9px; border-radius: 6px 6px 6px 6px;`
- Title: `margin: 0 0 8px 16px; padding: 0;`
- `<p>` rule emitted (`margin: 0 0 0 16px`, `Helvetica Neue` 14px/400/18.2px `#686868`) but **no `<p>` exists** in any Panel-B card — dead CSS.
- Icon wrapper: `color:#656565; fill:#656565; font-size:24px` (18px ≤767px), `transform: rotate(0deg)`, `margin:0`.

**Exception — `#cf84dc7` "Key Staff Quit Suddenly":** its `:hover` rule is `padding:9px 9px 5px 9px; border-radius:6px 6px 6px 6px;` with **no `background-color`**. This card therefore does not get the `#F5F5F55E` tint on hover (only the title colour change). The rule order is also inverted (base rule emitted before hover) versus the other 11. Reproduce or fix deliberately.

##### Group headings (Panel B only, exactly 3)
`.elementor-widget-heading` → `<h2 class="elementor-heading-title elementor-size-default">`
- Widget container: `margin: 0 0 0 0; padding: 0 0 5px 0` (desktop/tablet) → `padding: 0 0 15px 0` at ≤767px.
- Title: `font-family:"Inter Tight", Sans-serif; font-size:18px; font-weight:700; color:#333333;` line-height / letter-spacing / text-transform **not set**.
- Base rule the panel also emits (immediately overridden): `.elementor-widget-heading .elementor-heading-title{font-family:var(--e-global-typography-primary-font-family), Sans-serif; font-weight:var(--e-global-typography-primary-font-weight); color:var(--e-global-color-primary)}`.
- Headings are **not** indented 16px like the item titles — they sit flush at the column's left edge, so each list is optically indented 16px + 9px box padding = 25px relative to its heading.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Solutions` | top-level nav item (mega-menu trigger) | **none** — `<a class="ekit-menu-nav-link">` rendered with no `href` attribute | Inter Tight 16px/400, `#14140F`, padding `0 6px`; trailing `svg.elementskit-submenu-indicator.ekit-svg-icon.icon-down-arrow1` (viewBox `0 0 32 32`) coloured `#101010` (`color` + `fill`), `border-style:none`; item margin `0` | link `#61CE70` on `:hover`, `:focus`, `:active` and on `li:hover > a`; chevron `#61CE70` in all four states; `li.current-menu-item/ancestor > a` = `#707070` | panel reveal via `.elementskit-navbar-nav-default.ekit-nav-dropdown-hover .elementskit-megamenu-has:hover > .elementskit-megamenu-panel { opacity:1; visibility:visible; transform: translateY(0); pointer-events:auto; }` — the hidden state + transition duration live in ElementsKit's own stylesheet, **not captured** in these dumps |
| `Problems We Solve` | top-level nav item (mega-menu trigger) | **none** (no `href`) | identical to above | identical to above | identical to above |
| 6 role links (`Sales` … `Management / Owner`) | full-tile link (icon-box wrapped in `<a class="ekit_global_links">`) | `/industries/sales/`, `/solutions/marketing/`, `/solutions/support/`, `/solutions/accounts/`, `/solutions/hr/`, `/solutions/management/` | whole tile clickable; no button chrome; title `#333333` 18px/500 Inter Tight, descriptor `#686868` 14px/400 Inter Tight | tile bg `#F5F5F55E`, radius `6px`; title → `#7ECB2A`; descriptor stays `#686868` (explicit no-change hover rule) | class `elementor-animation-grow` on `.elementskit-infobox` → Elementor's stock grow effect (`transition-property: transform; transition-duration: .3s; :hover{transform: scale(1.1)}`), from `hover-animations` CSS not present in the captured files. No `href` target, no rel, no `aria-*` |
| 12 problem links | full-tile link | see table above | title `#686868` 18px/500 Inter Tight (dimmer than Panel A), no descriptor | tile bg `#F5F5F55E`, radius `6px`; title → `#7ECB2A`. **Except `#cf84dc7`: no bg tint** | same `elementor-animation-grow` |

Other interactive behaviour in this section:
- **Trigger mode:** hover (`ekit-nav-dropdown-hover` on `#ekit-megamenu-primary`). `submenu-click-on-icon` on `ul#menu-primary` means in the collapsed/mobile drawer the sub-panel toggles only when the chevron icon is tapped, not the label.
- **Custom-width dropdown:** `li` carries `elementskit-dropdown-menu-custom_width` + `top_position` + `elementskit-megamenu-has` + `elementskit-mobile-builder-content`, with the width in an **unquoted** attribute: `data-vertical-menu=799px` (Solutions) / `data-vertical-menu=1077px` (Problems).
- **Sticky:** panels inherit the header's sticky behaviour (header template 1789); nothing sticky is declared on the panels themselves.
- **No** tabs, accordions, swipers/carousels, counters, marquees, video, lightboxes or Elementor popups in this section. **No** Elementor entrance-animation classes (`fadeInUp` etc.) and **no** `animation_delay` on any element here.
- `#605ae24`, `#591bc82`, `#92b994d`, `#73d6168` all declare `--flex-wrap-mobile:wrap`, so columns wrap/stack once the drawer is narrow.

---

#### Typography

| Role | Font-family | Size (desktop / tablet / mobile) | Weight | Line-height | Letter-spacing | Colour | Text-transform |
|---|---|---|---|---|---|---|---|
| Nav trigger (`Solutions`, `Problems We Solve`) | `"Inter Tight", Sans-serif` | 16 / 16 / 16 px | 400 | not set | not set | `#14140F` (hover `#61CE70`) | not set |
| Panel B group heading (H2) | `"Inter Tight", Sans-serif` | 18 / 18 / 18 px | 700 | not set | not set | `#333333` | not set |
| Panel A role title (H3) | `"Inter Tight", Sans-serif` | 18 / 18 / **16** px | 500 | not set | not set | `#333333` → hover `#7ECB2A` | not set |
| Panel A role descriptor (P) | `"Inter Tight", Sans-serif` | 14 / 14 / 14 px | 400 | **18.2px** | not set | `#686868` (hover `#686868`) | not set |
| Panel B problem title (H3) | `"Inter Tight", Sans-serif` | 18 / 18 / **16** px | 500 | not set | not set | `#686868` → hover `#7ECB2A` | not set |
| Panel B `<p>` rule (unused) | `"Helvetica Neue", Sans-serif` | 14px | 400 | 18.2px | not set | `#686868` | not set |

Global tokens available but **not** referenced by any final value in this section: `--e-global-color-primary #78CA0D`, `--e-global-color-secondary #54595F`, `--e-global-color-text #575756`, `--e-global-color-accent #61CE70` (the accent value `#61CE70` is however used literally for nav-link hover). Every colour in the two panels is a hard-coded hex.

---

#### Iconography & media

- **Source:** all icons are hand-authored inline `<svg>` markup injected as Elementor "SVG" icon type (no icon font, no `<img>`, no sprite). One exception below.
- **Brand colour:** every vector icon is painted `#7ECB2A` (leaf/lime) — Panel A cards use `fill`, Panel B card #1 (`Don’t Know Ad ROI`) is the only **outline/stroke** icon (`stroke="#7ECB2A"`, `stroke-width="20"`, `stroke-linecap:round`, `stroke-linejoin:round`, `stroke-miterlimit:10`, wrapped in a luminance `<mask>` + `<clipPath>`); all other Panel B icons are solid `fill`.
- **Rendered size:** `.elementskit-info-box-icon` `font-size` = **25px** (Panel A) / **24px** (Panel B), dropping to **18px** at ≤767px. The SVG `width`/`height` attributes are the authoring artboard sizes (25–57px in Panel A, 509–733px in Panel B) and are normalised to `1em` by ElementsKit's widget stylesheet (external — not in the captured CSS); without that constraint the 683px artboards would render at full size, so any rebuild must force `.elementskit-info-box-icon svg{width:1em;height:1em}`.
- **Icon colour rule that does nothing:** `.elementskit-info-box-icon{color:#656565; fill:#656565}` is emitted for all 18 widgets, but every path carries an explicit inline `fill`/`stroke`, so `#656565` never paints. Do not read `#656565` as the icon colour.
- **Raster exception:** `#bc8a562` (`Management / Owner`) is not vector. It is a 57×57 `<svg>` whose `<rect>` is filled by `url(#pattern0_76_3)`, which `<use>`s `<image id="image0_76_3" width="128" height="128" preserveAspectRatio="none">` carrying a base64 PNG data-URI, scaled `0.0078125` (= 1/128). Aspect ratio 1:1; effective object-fit `fill` (`preserveAspectRatio="none"`). Extract or re-draw this as SVG for parity with its five siblings.
- **Chevron:** `svg.elementskit-submenu-indicator.ekit-svg-icon.icon-down-arrow1`, `viewBox="0 0 32 32"`, single path, colour set via CSS `color`/`fill` = `#101010`, hover `#61CE70`. No explicit size rule in the captured CSS.
- No `<img>` tags, no `srcset`, no `alt` attributes, no background images anywhere in this section.

---

#### Notes for rebuild

1. **Panel widths come from an HTML attribute, not CSS.** ElementsKit reads `data-vertical-menu` off the `<li>` (`799px` / `1077px`) and applies it to `.elementskit-megamenu-panel` at runtime. The attribute is written **unquoted** in the source (`data-vertical-menu=799px`). The panel's positioning, hidden state (`opacity:0; visibility:hidden; translateY(...)`) and transition duration all live in ElementsKit's plugin stylesheet, which is **absent from the captured CSS** — the only captured rule is the reveal state on `:hover`.
2. **Panel A's box maths is exact, Panel B's is not.** 799px panel − 2×50px padding = 699px = `--content-width:699px` exactly. Panel B: 1077px − 100px = 977px available, but `--content-width` is set to **1076px**, so the inner max-width never binds; the real inner width is 977px. Either treat 1076px as decorative, or set it to 977px in a clean rebuild.
3. **The 25px top margin is the hover bridge.** `#73d6168`/`#92b994d` carry `--margin-top:25px`, opening a 25px gap between the nav bar and the card. Because `.elementskit-megamenu-panel` (the positioned wrapper) still covers that strip, the pointer can cross it without closing the panel. Removing the margin, or moving it onto the wrapper, breaks that hover bridge.
4. **Two different title colours across the two panels** — `#333333` (roles) vs `#686868` (problems) — at the same 18px/500. This is intentional hierarchy: in Panel B the `#333333` weight-700 group headings are the dark tier and the items are the muted tier. Do not unify them.
5. **`#F5F5F55E` is 8-digit hex** = `rgba(245,245,245,0.369)`. Some tooling silently drops the alpha pair; verify it survives.
6. **Bug to preserve or fix, your call:** `#cf84dc7` ("Key Staff Quit Suddenly") has no hover background — the only one of 18 tiles that behaves differently. Also `#becf154` ("No Call Tracking") points at `/no-call-tracking/` while its 11 siblings all live under `/solutions/…`; and `#55e6e62` ("Sales") points at `/industries/sales/`, not `/solutions/sales/`, so the Sales role tile leaves the Solutions namespace entirely.
7. **The `<a>` triggers have no `href` at all** (not `href=""`, the attribute is simply absent) and no `role`/`aria-expanded`/`aria-haspopup`. They are not keyboard-focusable as links. Any accessible rebuild must add `role="button"`, `tabindex="0"`, `aria-expanded`, and a focus-visible state — none exists today.
8. **Dead CSS to skip:** (a) every `.ekit-equal-height-enable{height:100%}` block — all 18 widgets render with `ekit-equal-height-disable`; (b) the Panel B `.box-body > p` typography (`Helvetica Neue` 14px) — no `<p>` is ever emitted there; (c) the `.elementskit-info-box-icon{color/fill:#656565}` rules; (d) the global custom rule `.elementskit-infobox.text-.text-left.icon-lef-right-aligin.elementor-animation-.media:hover{transform:scale(0.99)}` — it targets `elementor-animation-` (empty), while these cards use `elementor-animation-grow`, so the tiles scale **up** 1.1×, they do not shrink.
9. **Nested-hover interaction:** the tile scales 1.1× (`elementor-animation-grow` on `.elementskit-infobox`) *and* gains a background tint + 6px radius simultaneously. Because the tint is on the same element being transformed, the tinted rectangle scales with it. With `--gap` of only 5px (Panel A) / 10px (Panel B), a 1.1× scale on an ~18px-tall tile visibly overlaps its neighbours. There is **no `z-index`** declared anywhere in this section, so overlap order is pure DOM order (later tiles paint over earlier ones).
10. **Class-name typos to copy verbatim** if you reuse ElementsKit markup: `icon-lef-right-aligin` (sic), and the stray empty class token `text-` plus the double trailing space in `…elementor-animation-grow media  `.
11. **No decorative shapes, no absolute positioning, no gradients, no overlays** inside either panel — the visual is entirely: white card + 1px `#F1F1F1` border + 20px radius + `0 4px 10px 1px rgba(0,0,0,0.09)` shadow.
12. **Duplicate nav in the header:** a plain Elementor `nav-menu.default` widget (`#0afda52`, `ul#menu-1-0afda52` / `ul#menu-2-0afda52`) carries the same top-level labels (`Products`, `Industries`, `Solutions`, `Problems We Solve`, `Resources`, `Pricing & ROI`, `Free Tools`, `Log In`, `Get Free Access`) with **no** mega panels and `<a class="elementor-item">` with no href. It coexists with the ElementsKit nav `#60d104b`. Only the ElementsKit one owns these two panels — do not wire the panels to the wrong menu.
13. **Elementor Kit default `.elementor-widget:not(:last-child){margin-block-end:20px}`** is in force globally. Inside these flex containers the intended spacing is the container `--gap` (5px / 10px); confirm your rebuild zeroes the widget bottom margin inside containers, otherwise every row grows by 20px.
14. **Below 1024px there is no floating panel.** `nav.ekit-wid-con` is `ekit_menu_responsive_tablet` with `data-responsive-breakpoint="1024"`, and the hamburger is `https://pickyassist.in/wp-content/uploads/2025/08/menu-02.svg` (inline fallback SVG 30×30, `fill="#78CA0D"`). Both panels then render as `elementskit-mobile-builder-content` inside the off-canvas drawer, with panel padding `20px` (≤1024px) / `15px 20px` (≤767px) and margin-top 0.


### Mega menu — Resources + Case Studies panel

**Purpose / role in the page:** Header dropdown panel for the "Resources" nav item — a two-column link index (company/help/tools) plus app-store badges, an in-panel Login / Get Free Access block, and a "Latest Case Study's" promo carousel of 10 industry tiles.

**Elementor container id(s):**
```
<li class="menu-item … menu-item-3528 nav-item elementskit-dropdown-has top_position
        elementskit-dropdown-menu-custom_width elementskit-megamenu-has
        elementskit-mobile-builder-content" data-vertical-menu=737px>
  <a class="ekit-menu-nav-link">Resources <svg …icon-down-arrow1></a>
  <div class="elementskit-megamenu-panel">
    <div data-elementor-type="wp-post" data-elementor-id="3529" class="elementor elementor-3529">
      #5bec79b   e-flex e-con-boxed e-con e-parent      ← panel root (CSS scope .elementor-3529)
        .e-con-inner
          #912a710   column, gap 0 / 40                  ← panel body
            #7944121   row, gap 20px 60px                ← 2-column link grid
              #2cd38b6   column, width 50%               ← Resources column 1
                #6a3fad7 #f10e783 #fbda8ce #6915076 #9f362e8   (icon-box links)
                #0c5b2b7   row, gap 10px                 ← app-store badge row
                  #0b5c8c5 #1108849 #f88f2c2             (image widgets)
              #7243c17   column                          ← Resources column 2
                #8a14fd3 #bdd23ab #1d1ccca #90872df #5332cbf #8344a21 #58a4dda
                #20e858f   bordered auth box
                  #123499e (Login)  #018081f (Get Free Access)
            #a499bf7   row, margin-top 67px              ← case-study promo band
              #5f39aa4   column, align-self flex-start
                #6f351df   icon-box → "Latest Case Study’s​"
                #1c19c25   widget n-carousel (nested carousel, 10 slides)
```

---

#### Layout

##### Panel root `#5bec79b` (`e-con-boxed`, so an inner `.e-con-inner` is capped at `--content-width`)

| Property | Desktop (>1024px) | Tablet `@media(max-width:1024px)` | Mobile `@media(max-width:767px)` |
|---|---|---|---|
| `--display` / `--flex-direction` | `flex` / `row` | inherit | inherit |
| `--gap` | `0px 0px` | inherit | `0px 0px` (re-declared) |
| `--content-width` (inner max-width) | `737px` (from `@media(min-width:768px)`) | `737px` (same rule, ≥768px) | falls back to kit `--container-max-width:767px` |
| margin | `25px 0 0 130px` | `25px 0 0 0` (left inset removed) | `0` |
| padding | `50px` all round | `20px` all round | `15px` all round |
| border | `1px solid #F1F1F1` | same | same |
| `--border-radius` | `20px 20px 20px 20px` | same | same |
| `box-shadow` | `0px 4px 10px 1px rgba(0,0,0,0.09)` | same | same |
| background | `#FFFFFF` (`background_background:classic`) | same | same |
| `--align-self` (`.e-con`) | `center` | same | same |
| `--container-widget-height` / `-flex-grow` / `-align-self` | `100%` / `1` / `stretch` | — | — |
| `--flex-wrap-mobile` | `wrap` | — | — |

The `<li>` carries `data-vertical-menu=737px` — ElementsKit reads this to size the custom-width panel; it matches `--content-width:737px`.

##### `#912a710` — panel body (column)
`--display:flex; --flex-direction:column; --gap:0px 40px` (row-gap 0, column-gap 40px — column-gap is inert in a column flow); padding `0`; `--container-widget-width:100%`.
Mobile: `--gap:0`, margin `0`, padding `0`.

##### `#7944121` — 2-column link grid (row)
`--flex-direction:row; --gap:20px 60px` (row-gap 20px, column-gap 60px); padding `0`; `--flex-wrap-mobile:wrap`.
Mobile: `--gap:0px 0px`, margin `0`, padding `0`.

##### `#2cd38b6` — Resources column 1
`--display:flex; --flex-direction:column; --gap:0`; padding `0`; `.e-con{--flex-grow:0; --flex-shrink:0}`; `--width:50%` (declared inside `@media(min-width:768px)`, so ≥768px only).
Mobile: margin `0`, padding `0`, width auto.

##### `#0c5b2b7` — app-store badge row
`--display:flex; --flex-direction:row; --gap:10px 10px`; margin `0`; padding `0`; `--flex-wrap-mobile:wrap`. No responsive overrides — it stays a row and wraps on mobile because the images are forced to `width:150px`.

##### `#7243c17` — Resources column 2
`--display:flex; --flex-direction:column; --gap:0`; padding `0`; no explicit width.
Mobile: margin `0`, `padding-top:15px`, other paddings `0`.

##### `#20e858f` — auth box (holds Login + Get Free Access)
`--display:flex; --flex-direction:column; --gap:0`; `--background-transition:0.3s`; border `1px solid #ECECEC`; `--border-radius:10px 10px 10px 10px`; margin-top `10px`; padding `10px` all round; background `#F4F4F42E` (≈ `rgba(244,244,244,0.18)`); **hover** background `#FFFFFF`. No responsive overrides.

##### `#a499bf7` — case-study promo band
`--display:flex; --flex-direction:row`; padding `0`; margin-top **67px** desktop → **30px** tablet → **40px** mobile.

##### `#5f39aa4` — promo inner column
`--display:flex` (Elementor container default direction = column); `--min-height:80px` desktop → **150px** mobile; margin `0`; padding `0`; `.e-con{--align-self:flex-start}`.

**Breakpoints actually found in the CSS:** only `@media(max-width:1024px)`, `@media(min-width:768px)` and `@media(max-width:767px)` — Elementor defaults, no extra breakpoints (kit7 emits only `max-width:1024px` and `max-width:767px` container widths). Note the container/slide `--width` values live in the **`min-width:768px`** block, so they are dropped entirely below 768px.

---

#### Content (verbatim)

Trigger (in the header nav, outside the panel): `Resources`

**Resources column 1 (`#2cd38b6`)** — H3 inside each icon-box:
1. `About Us`
2. `Contact Us ` *(trailing space in source)*
3. `Trust & Security ` *(markup `Trust &amp; Security `; trailing space)* — **hidden at every breakpoint** (`elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`)
4. `Blog`
5. `Help Desk ` *(trailing space)*

App-store badges (image widgets, `alt=""` on all three).

**Resources column 2 (`#7243c17`)** — H3 inside each icon-box:
1. `Careers`
2. `Roadmap`
3. `Affiliate Program`
4. `Demo Chatbots`
5. `WhatsApp Pricing Calculator`
6. ` ROI calculator` *(leading space in source)*
7. `WhatsApp Embed`

Auth box:
- `Login`
- `Get Free Access`

**Case-study promo:**
- Heading (H3, icon-box title): `Latest Case Study’s​` — curly apostrophe U+2019 plus a trailing **zero-width space U+200B**.
- Carousel slide labels (H2, in slide order): `Health care`, `Education ` *(trailing space)*, `Travel`, `Finance`, `Electronics`, `Retail`, `Logistics`, `Education`, `Travel`, `Ironing`.
- Carousel a11y strings: `role="region"`, `aria-roledescription="carousel"`, `aria-label="Carousel"`; each slide `aria-label="N of 10"`; arrows `aria-label="Previous"` / `aria-label="Next"`.
- Editor slide titles (in `data-settings.carousel_items`, not rendered): `Healthcare`, `Slide #2`, `Slide #3`, `Slide #4`, `Slide #5`, `Slide #7`, `Slide #6`, `Slide #6`, `Slide #8`, `Slide #8`.

No eyebrows, body copy, captions, stats or badge text beyond the above. All icon-boxes render `<div class="box-body">` with an H3 only — no `<p>` description and no icon SVG.

---

#### Components / cards

##### A. Resources link tiles — 12 instances (11 visible)

All twelve are `elementskit-icon-box.default` widgets with identical styling. Markup shape:

```html
<div class="ekit-wid-con">
  <a href="…" [target="_blank"] class="ekit_global_links">
    <div class="elementskit-infobox text- text- icon-lef-right-aligin elementor-animation-grow   ">
      <div class="box-body">
        <h3 class="elementskit-info-box-title">Label</h3>
      </div>
    </div>
  </a>
</div>
```

| # | id | Label | href | `target` |
|---|---|---|---|---|
| 1 | `#6a3fad7` | About Us | `/about-us/` | (same tab) |
| 2 | `#f10e783` | Contact Us | `/contact-us/` | (same tab) |
| 3 | `#fbda8ce` | Trust & Security | `https://pickyassist.in/terms-conditions/` | (same tab) — hidden all breakpoints |
| 4 | `#6915076` | Blog | `https://pickyassist.com/blog/` | `_blank` |
| 5 | `#9f362e8` | Help Desk | `https://help.pickyassist.com/` | `_blank` |
| 6 | `#8a14fd3` | Careers | `/careers` | `_blank` |
| 7 | `#bdd23ab` | Roadmap | `https://help.pickyassist.com/general-guidelines/roadmap` | `_blank` |
| 8 | `#1d1ccca` | Affiliate Program | `/affilate-partners` *(sic — misspelled slug)* | `_blank` |
| 9 | `#90872df` | Demo Chatbots | `/whatsapp-chatbot-demo/` | `_blank` |
| 10 | `#5332cbf` | WhatsApp Pricing Calculator | `/whatsapp-pricing-calculator/` | `_blank` |
| 11 | `#8344a21` | ROI calculator | `/picky-assist-roi-calculator/` | `_blank` |
| 12 | `#58a4dda` | WhatsApp Embed | `/whatsapp-widget-saas-platform/` | `_blank` |

Per-tile box styling (identical for all 12, and also for the `#6f351df` promo heading tile):

| State | Rule |
|---|---|
| `.elementskit-infobox` | `padding:9px 9px 9px 9px; border-style:none; border-radius:0px 0px 0px 0px;` |
| `.elementskit-infobox:hover` | `background-color:#F5F5F55E` (≈ `rgba(245,245,245,0.37)`); `padding:9px 9px 9px 9px`; `border-radius:6px 6px 6px 6px` |
| title | `margin:0; padding:0; color:#686868; font-family:"Inter Tight",Sans-serif; font-size:18px; font-weight:500` |
| title hover | `color:#7ECB2A` (brand leaf/lime) |
| `.box-body > p` (inert — no `<p>` rendered) | `color:#686868; font-family:"Helvetica Neue",Sans-serif; font-size:14px; font-weight:400; line-height:18.2px` |
| `.box-body > p:hover` | `color:#686868` |
| `.elementskit-infobox p` | `margin:0px 0px 0px 16px` |
| `.ekit-equal-height-enable` variants | `height:100%` — inert, all widgets carry `ekit-equal-height-disable` |
| Mobile ≤767px | title `font-size:16px` |

No shadow, no border, no explicit transform except the `elementor-animation-grow` class (see Buttons table).

##### B. App-store badges — 3 instances (image widgets in `#0c5b2b7`)

| id | Store | href (`target="_blank"`) | `src` | intrinsic w×h | class on `<img>` | alt |
|---|---|---|---|---|---|---|
| `#0b5c8c5` | Google Play | `https://play.google.com/store/apps/details?id=com.pickyassistcrm&pcampaignid=web_share` | `https://pickyassist.com/wp-content/uploads/2025/08/Google-Play-optimized.png` | 166×49 | `elementor-animation-grow attachment-full size-full wp-image-87` | `""` |
| `#1108849` | App Store | `https://apps.apple.com/in/app/picky-crm/id6745926152` | `https://pickyassist.com/wp-content/uploads/2025/08/App-Store-optimized.png` | 166×49 | `elementor-animation-grow attachment-full size-full wp-image-86` | `""` |
| `#f88f2c2` | Chrome Web Store | `https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?pli=1` | `https://pickyassist.com/wp-content/uploads/2025/08/image-72-1-optimized.png` | 170×49 | `elementor-animation-grow attachment-full size-full wp-image-84` | `""` |

Styling:

| id | Desktop | Mobile ≤767px |
|---|---|---|
| `#0b5c8c5` | wrapper `padding:12px 0 0 0`; `text-align:left`; `img{width:100%}` | wrapper `padding:15px 0 0 0`; `text-align:center`; `img{width:150px}` |
| `#1108849` | wrapper `padding:12px 0 0 0`; `text-align:left`; `img{width:100%}` | wrapper `padding:15px 0 0 0`; `text-align:center`; `img{width:150px}` |
| `#f88f2c2` | wrapper `padding:10px 0 0 0`; `text-align:left`; `img{width:100%}` | wrapper `padding:15px 0 0 0`; `text-align:center`; `img{width:150px}` |

No srcset, no `loading`/`decoding` attributes, no radius, no shadow.

##### C. Case-study carousel tiles — 10 instances

Every slide is a full-bleed background-image card with a dark chip overlay bottom-left. Per-slide anatomy:

```html
<div class="swiper-slide" data-slide="N" role="group" aria-roledescription="slide" aria-label="N of 10">
  <a class="eael-wrapper-link-{cardId} --eael-wrapper-link-tag" href="{href}"></a>   <!-- empty overlay anchor -->
  <div|a data-eael-wrapper-link="eael-wrapper-link-{cardId}"
        class="elementor-element elementor-element-{cardId} e-con-full e-flex e-con e-child">
     <div class="elementor-element elementor-element-{chipId} e-con-full e-flex e-con e-child">   <!-- absolute chip -->
        <div class="elementor-element elementor-element-{headingId} elementor-widget-heading">
           <h2 class="elementor-heading-title elementor-size-default">{Label}</h2>
```

| Slide | Card id | Chip id | Heading id | Label | href | Background image |
|---|---|---|---|---|---|---|
| 1 | `#302e5f9` | `#7868873` | `#13ae21a` | Health care | `/health-yana-ivf/` | `…/2025/11/9-optimized.png` |
| 2 | `#35709fe` | `#54ad987` | `#f04284c` | Education␠ | `/case-study/bizz-international/` | `…/2025/11/8-optimized.png` |
| 3 | `#5fb1592` | `#cb99cc9` | `#62486ad` | Travel | `/case-study/travel-zappy/` | `…/2025/11/7-optimized.png` |
| 4 | `#31e5b37` | `#0b693ec` | `#fbb45ac` | Finance | `/case-study/nirmal-bang/` | `…/2025/11/6-optimized.png` |
| 5 | `#55630e9` | `#7bdc4ca` | `#14a4511` | Electronics | `/case-study/gold-medal-electricals/` | `…/2025/11/Goldmedal-optimized.png` |
| 6 | `#badaee0` | `#8738be3` | `#2c7c585` | Retail | `/trason-traders-case-study/` | `…/2025/11/5-optimized.png` |
| 7 | `#57a6f3c` | `#7baf5b3` | `#a9ca387` | Logistics | `/jbc-express-freight/` | `…/2025/11/1-optimized.png` |
| 8 | `#a51befa` | `#7127d8b` | `#02d2145` | Education | `/explorlife-kochi/` | `…/2025/11/3-optimized.png` |
| 9 | `#97a9f78` | `#0a209dc` | `#1dc8e45` | Travel | `/case-study/journey-empires/` | `…/2026/06/journey-empire-casr-study-optimized.png` *(sic — "casr")* |
| 10 | `#39c13ab` | `#c83eb5c` | `#26cc1af` | Ironing | `/case-study/mysa-steam-ironing-whatsapp-crm-automation/` | `…/2025/11/mysa-2-optimized.png` |

All paths are prefixed `https://pickyassist.com/wp-content/uploads`.

**Card box (all 10, unless noted):**

| Property | Desktop | `min-width:768px` | Mobile ≤767px |
|---|---|---|---|
| `--display` | `flex` | — | — |
| `--min-height` | `165px` | — | `100px` (`#57a6f3c` = `145px`) |
| `--width` | not set (Swiper computes) | `165px` | not set |
| `--justify-content` | `flex-end` (`#5fb1592` = `flex-start`) | — | `#5fb1592` = `flex-end`; `#57a6f3c` = `space-around` |
| `--align-items` | not set (`#5fb1592` = `flex-start`) | — | `#5fb1592` = `center`; `#57a6f3c` = `flex-end` |
| `--gap` | `0px 0px` | — | — |
| border | `border-style:none` | — | — |
| `--border-radius` | `16px 16px 16px 16px` | — | — |
| padding | `30px 20px 30px 20px` | — | — |
| background | `background-image:url(…); background-position:center center; background-size:cover` | — | — |
| `--background-transition` | `0.3s` (**only** on `#302e5f9`) | — | — |
| Swiper-level slide bg/border | `:where(#1c19c25 .swiper-slide) > .e-con { background-color:#FFFFFF; border:1px solid #E2E2E2 }` (low-specificity `:where()` fallback; the per-card `background-image` sits on top) | | |

**Chip overlay (all 10, identical):**

| Property | Value |
|---|---|
| `--display` / `--position` | `flex` / `absolute` |
| `--flex-direction` | `column` |
| `--justify-content` / `--align-items` | `center` / `center` |
| offset | `top:13px`; `body:not(.rtl) → left:0px`; `body.rtl → right:0px` |
| margin | `1px 1px 1px 015px` (top/right/bottom/**left `015px` = 15px**) |
| padding | top `10px`, right `8px`, bottom `8px`, left `10px` |
| `--border-radius` | `20px 20px 20px 20px` |
| background | `#080808B8` ≈ `rgba(8,8,8,0.72)` |
| `--width` | `100px` (declared in both `min-width:768px` and `max-width:767px` blocks — i.e. always) |
| `.e-con` | `--align-self:center; --order:-99999 /* order start hack */` |
| `--container-widget-width` | `calc((1 - var(--container-widget-flex-grow)) * 100%)` |
| tablet ≤1024px | `#7868873` and `#54ad987` only: `--justify-content:center` (redundant re-declaration) |

Chip heading (`h2.elementor-heading-title`, all 10): `font-family:"Inter Tight",Sans-serif; font-size:13px; font-weight:500; color:#FFFFFF`. No responsive override.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Login` (`#123499e`) | Ghost / text link styled as button | `https://app.pickyassist.com/` (`target="_blank"`) | `.elementskit-btn` — bg `#02010100` (transparent), padding `0`, font `"Inter Tight"` 18px/700, `line-height:18px`, color+fill `#7ECB2A`, `border-style:none`, `border-color:#0A3D2A` (inert), radius `0`; wrapper `.ekit-btn-wraper .elementskit-btn{justify-content:flex-start}`; widget class `elementor-align-left`; **mobile ≤767px: font-size 16px** | bg `#FFFFFF`, color+fill `#686868` | none declared on the button; parent `#20e858f` has `--background-transition:0.3s` and hovers to `#FFFFFF` |
| `Get Free Access` (`#018081f`) | Ghost / text link styled as button | `https://app.pickyassist.com/signup/` (`target="_blank"`) | identical to Login, plus `> .elementor-widget-container{margin:6px 0 0 0}` | bg `#FFFFFF`, color+fill `#686868` | same as above |
| 12 × Resources links | Text link (icon-box) | see table above | title `Inter Tight` 18px/500 `#686868`; box padding 9px | box bg `#F5F5F55E`, radius `6px`; title `#7ECB2A` | `.elementor-animation-grow{transition-duration:.3s; transition-property:transform}` → `:hover/:focus/:active{transform:scale(1.1)}` |
| 3 × store badges | Image link | see table above | image `width:100%` (desktop) / `150px` (mobile) | — | `elementor-animation-grow` on the `<img>` → `scale(1.1)` over `.3s` |
| `Latest Case Study’s​` (`#6f351df`) | Text link (icon-box) | `/case-study/` (same tab) | same infobox styling as the 12 links | box bg `#F5F5F55E`, radius `6px`; title `#7ECB2A` | class is `elementor-animation-` (empty) → **no grow animation** |
| 10 × case-study tiles | Whole-card link (Essential Addons "wrapper link") | see card table | full-bleed background card, radius 16px | no hover style declared | none declared |
| Carousel prev/next | Icon buttons | — | `.elementor-swiper-button.elementor-swiper-button-prev/-next` — `font-size: var(--e-n-carousel-arrow-size,25px)`; `color`/`svg fill`: `var(--e-n-carousel-arrow-normal-color, hsla(0,0%,93%,.9))`; `z-index:2`; `border-style: var(--e-n-carousel-arrow-normal-border-type)` (unset). No per-widget arrow colour/size overrides in `.elementor-3529` → defaults apply. Positioned by `--e-n-carousel-arrow-prev-left-align:0%`, `-left-position:0px`, `-top-align:50%`, `-translate-y:-50%`, `-translate-x:0px`; next: `-right-align:0%`, `-right-position:0px`, `-top-align:50%`, `-translate-y:-50%`, `-translate-x:0%`. Widget class `elementor-arrows-position-inside` | `color`/`fill` → `var(--e-n-carousel-arrow-hover-color, hsla(0,0%,93%,.9))` (no override, so no visible change) | `transition-duration:.25s` |

##### Carousel `#1c19c25` (Elementor Pro nested carousel, `nested-carousel.default`, Pro v3.33.0)

`data-settings` (decoded):

```json
{"slides_to_show":"3","slides_to_scroll":"1","offset_sides":"right",
 "offset_width":{"unit":"px","size":100},"image_spacing_custom":{"unit":"px","size":20},
 "slides_to_show_tablet":"3","slides_to_scroll_tablet":"1",
 "slides_to_show_mobile":"2","slides_to_scroll_mobile":"1",
 "offset_width_mobile":{"unit":"px","size":100},
 "offset_width_tablet":{"unit":"px","size":""},
 "autoplay":"yes","autoplay_speed":4000,"infinite":"yes","speed":500,"arrows":"yes",
 "image_spacing_custom_tablet":{"unit":"px","size":""},
 "image_spacing_custom_mobile":{"unit":"px","size":""}}
```

- Slides per view: **3** desktop, **3** tablet (≤1024px), **2** mobile (≤767px). Scroll 1 at a time at every breakpoint.
- Loop: infinite (`"infinite":"yes"`). Autoplay: on, 4000 ms dwell, 500 ms transition.
- Offset: right side, 100px desktop and mobile; tablet value empty (inherits 100px). CSS: `--e-n-carousel-swiper-offset-size:100px` desktop and mobile.
- Slide gap: `--e-n-carousel-swiper-slides-gap:20px` (desktop only; tablet/mobile blank → inherits 20px).
- `--e-n-carousel-slide-height:auto`; `--e-n-carousel-slide-container-height:100%`.
- Pagination: **none** — no `swiper-pagination` element rendered, no `elementor-pagination-type-*` class.
- Widget container padding forced to `0px 0px 0px 0px` at **all three** breakpoints.

##### Panel reveal / sticky
- Reveal is hover-driven, from the site's custom CSS block:
  `.elementskit-navbar-nav-default.ekit-nav-dropdown-hover .elementskit-megamenu-has:hover > .elementskit-megamenu-panel { opacity:1; visibility:visible; -webkit-transform:translateY(0); transform:translateY(0); pointer-events:auto; }`
  The closed state (opacity 0 / translateY offset / transition duration) lives in the ElementsKit plugin stylesheet, which is **not present in this capture** — "not set" in the dump.
- `.elementskit-menu-overlay { display:none !important; }` (site custom CSS) — the ElementsKit backdrop overlay is suppressed.
- The panel rides the sticky header (Sticky Header Effects: `.she-header` → `position:fixed; top:0; z-index:9999; transition: all .4s ease-in-out …`).
- No popups/modals, no accordions, no tabs, no counters, no marquees, no video embeds/lightboxes, and **no Elementor entrance-animation classes** (`fadeInUp` etc.) anywhere in this panel.

---

#### Typography

| Role | Family | Size (desktop / tablet / mobile) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|
| Resources link title (`h3.elementskit-info-box-title`, 12×) | `"Inter Tight", Sans-serif` | 18px / 18px / **16px** | 500 | not set | not set | `#686868`; hover `#7ECB2A` | not set |
| Promo heading `Latest Case Study’s​` (`h3`) | `"Inter Tight", Sans-serif` | 18px / 18px / **16px** | 500 | not set | not set | `#686868`; hover `#7ECB2A` | not set |
| Icon-box description `p` (declared, never rendered) | `"Helvetica Neue", Sans-serif` | 14px | 400 | 18.2px | not set | `#686868` | not set |
| `Login` / `Get Free Access` (`a.elementskit-btn`) | `"Inter Tight", Sans-serif` | 18px / 18px / **16px** | 700 | 18px | not set | `#7ECB2A`; hover `#686868` | not set |
| Case-study chip label (`h2.elementor-heading-title`, 10×) | `"Inter Tight", Sans-serif` | 13px (all breakpoints) | 500 | not set | not set | `#FFFFFF` | not set |

Kit tokens in play: `--e-global-typography-primary/secondary/text/accent-font-family:"Inter Tight"` with weights 600/400/400/500. Note the panel does **not** reference the global typography vars — every rule hard-codes `"Inter Tight", Sans-serif`. Hover green `#7ECB2A` is the brand leaf/lime, **not** `--e-global-color-primary` (#78CA0D).

---

#### Iconography & media

- **Icons in the Resources tiles: none.** All 12 icon-boxes render `box-body` + `h3` only — no `<svg>`, no icon `<i>`. (Contrast with the Products/Industries/Solutions panels, which do carry SVG icons.) The classes `text- text- icon-lef-right-aligin` are ElementsKit layout classes left over from the icon-enabled preset.
- **Nav-item chevron** (on the `Resources` `<a>`, technically part of the header): inline SVG `class="elementskit-submenu-indicator ekit-svg-icon icon-down-arrow1"`, `viewBox="0 0 32 32"`, single path. Colour from the header widget `#60d104b`: `#101010` default; `#61CE70` on `:hover`, `:focus`, `:active` and on `li:hover`; `#707070` for `li.current-menu-ancestor`.
- **Carousel arrows**: Elementor eicon SVGs — `class="e-font-icon-svg e-eicon-chevron-left"` and `e-eicon-chevron-right`, `viewBox="0 0 1000 1000"`, `aria-hidden="true"`, wrapped in `div.elementor-swiper-button` with `role="button" tabindex="0"`. Default size 25px, default colour `hsla(0,0%,93%,.9)` (near-white) — no overrides in scope-3529, so the arrows are near-invisible against the white panel.
- **Store badge images**: 3 PNGs, 166×49 / 166×49 / 170×49 (≈3.4:1), no `object-fit`, empty `alt`. Full paths in the Components table.
- **Case-study tile art**: 10 PNGs used as CSS `background-image` with `background-position:center center; background-size:cover` — no intrinsic dimensions available from the DOM ("not set"); rendered box is 165×165px minimum on desktop (`--width:165px` at ≥768px, `--min-height:165px`), 100px min-height on mobile.

---

#### Notes for rebuild

1. **Panel width is driven twice**: the `<li>` attribute `data-vertical-menu=737px` (read by ElementsKit JS) and the CSS `--content-width:737px` inside `@media(min-width:768px)`. Keep both in sync. Below 768px the value disappears and the kit fallback `--container-max-width:767px` takes over.
2. **Desktop `margin-left:130px` on `#5bec79b`** offsets the whole panel to the right of the nav trigger. It is removed at ≤1024px. Combined with `.e-con{--align-self:center}` this is the only horizontal alignment control.
3. **Trust & Security is dead content** — `#fbda8ce` carries `elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`, so it never renders. Its CSS (including the mobile 16px title) is still emitted. Also note it points at `pickyassist.**in**`, a different TLD from the rest of the site.
4. **Whitespace/typo quirks to preserve verbatim**: trailing spaces after `Contact Us`, `Trust & Security `, `Help Desk `, and slide-2 `Education `; a **leading** space before ` ROI calculator`; the zero-width space (U+200B) terminating `Latest Case Study’s​`; the slug `/affilate-partners` (missing "i"); the asset filename `journey-empire-casr-study-optimized.png`.
5. **`margin-left:015px`** on all 10 chip overlays — a leading-zero value Elementor emitted; CSS parses it as `15px`. Harmless but reproduce as `15px`.
6. **Chip stacking**: chips are `--position:absolute` with `top:13px` and RTL-aware `left:0`/`right:0`, plus `--order:-99999 /* order start hack */` so they sort first in the flex order despite being absolutely positioned. **No `z-index` is set on the chip** — it stacks above the card background purely by source order. The EAEL overlay anchor `<a class="eael-wrapper-link-{id} --eael-wrapper-link-tag">` is an empty sibling *before* the card; **its positioning CSS is absent from this capture** (Essential Addons stylesheet not included) — you must supply `position:absolute; inset:0; z-index:…` yourself, and check it does not sit above the chip.
7. **Wrapper-link tag swap**: in the captured DOM, slides 1–2 keep `<div … data-eael-wrapper-link>` while slides 3–10 have been promoted to `<a … data-eael-wrapper-link>` by EAEL JS. Rebuild consistently — make every card an `<a>`.
8. **Per-card layout inconsistencies (authoring drift, reproduce only if pixel-matching)**: `#5fb1592` (Travel) uses `--justify-content:flex-start; --align-items:flex-start` on desktop where all others use `flex-end`, and gets `--width:100%; --justify-content:flex-end; --align-items:center` on mobile. `#57a6f3c` (Logistics) gets `--min-height:145px; --justify-content:space-around; --align-items:flex-end` on mobile where all others get `100px`. `#302e5f9` is the only card with `--background-transition:0.3s`.
9. **`:where()` slide fallback**: `:where(#1c19c25 .swiper-slide) > .e-con { background-color:#FFFFFF; border:1px solid #E2E2E2 }` has zero specificity from the `:where()` wrapper — it paints a white 1px-bordered plate under each card that the per-card `background-image` covers. Visible only if a card image fails to load.
10. **Carousel arrows are effectively invisible** at default `hsla(0,0%,93%,.9)` on the white panel. If the design intends visible chevrons, that colour must be authored (it is genuinely not set in this template).
11. **Kit widget spacing**: `.elementor-widget:not(:last-child){margin-block-end:20px;}` is emitted globally by Elementor Kit 7, while `#2cd38b6` and `#7243c17` set `--gap:0`. Elementor core's `frontend.css` (not captured here) is what decides whether that 20px survives inside `.e-con`; verify against the live page before hard-coding either 0 or 20px between the Resources links.
12. **The `--flex-wrap-mobile:wrap` custom property** is set on `#5bec79b`, `#912a710`, `#7944121`, `#2cd38b6`, `#0c5b2b7`, `#7243c17`, `#20e858f`, `#a499bf7` and all 10 chips — Elementor's container mobile-wrap switch. Below 767px the two link columns and the badge row wrap.
13. **CSS scope**: every rule is prefixed `.elementor-3529 .elementor-element.elementor-element-{id}` and lives in the ElementsKit content template with post id **3529** (`data-elementor-type="wp-post"`, `data-elementor-post-type="elementskit_content"`). The stylesheet is emitted twice verbatim in the page (BLOCK 14 and BLOCK 20 of `scope-3529.css`) — a duplicate, not a cascade override.
14. **No entrance animations, no scroll effects, no motion-effects layers** are configured, although the `:not(.elementor-motion-effects-element-type-background)` guard selectors are present on `#5bec79b`, `#20e858f`, all 10 cards and all 10 chips.


### Mega menu — Free Tools

**Purpose / role in the page:** Hover-revealed mega-menu panel under the header's "Free Tools" nav item; a two-column directory of six free standalone WhatsApp utilities (three live, three flagged "Soon").

**Elementor container id(s):**
`LI.menu-item-3017` (trigger) → `div.elementskit-megamenu-panel` → `div.elementor-3657` (ElementsKit content template, post id **3657**, `data-elementor-post-type="elementskit_content"`)
→ **#6837f6d** (`e-con-boxed`, `e-parent`, has `.e-con-inner`)
  → **#1d23a99** (row wrapper, `e-con-full`)
    → **#914811c** (left column) → widgets **#1834172**, **#15ec776**, **#6001cbd**
    → **#6bbcc4c** (right column) → widgets **#8563b33**, **#51db74d**, **#24092eb**

Also captured in this outline slice but belonging to the **header template (post 1789)**, not to the panel: **#5688267 → #ee3bc4b** (desktop CTA cluster: **#2bc3683** Contact Sales, **#0352014** Log In, **#50fad38** Get Free Access), the ElementsKit mobile identity panel, and the disabled nav-menu widget **#543439f**.

---

#### Layout

**Trigger (`li.menu-item-3017`)**
- Classes: `menu-item menu-item-type-custom menu-item-object-custom menu-item-3017 nav-item elementskit-dropdown-has top_position elementskit-dropdown-menu-custom_width elementskit-megamenu-has elementskit-mobile-builder-content`
- `data-vertical-menu=899px` → ElementsKit custom panel width for this item is **899px** (compare: Products 900px, Industries 1300px, Solutions 799px, Problems We Solve 1077px, Resources 737px). Applied by the ElementsKit script, not by any captured CSS rule.
- Link `a.ekit-menu-nav-link` (no `href` attribute — inert anchor, opens the panel only).
- Reveal: `.elementskit-navbar-nav-default.ekit-nav-dropdown-hover .elementskit-megamenu-has:hover > .elementskit-megamenu-panel { opacity:1; visibility:visible; transform:translateY(0); pointer-events:auto; }` (scope-_global.css). The *closed* state (`opacity:0; visibility:hidden; translateY(-n)`) lives in the ElementsKit plugin stylesheet, which is **not present in the captured CSS**.

**Panel shell — #6837f6d**

| Property | Desktop | Responsive pass 1 (tablet, ≤1024px) | Responsive pass 2 (mobile, ≤767px) |
|---|---|---|---|
| display / direction | `flex` / `row` | — | — |
| `--content-width` (boxed inner) | not set → inherits `--container-max-width: 1140px` from Kit 7 | `720px` | — (inherits 720px) |
| background | `#FFFFFF` (classic, `data-settings={"background_background":"classic"}`) | — | — |
| border | `1px solid #F1F1F1` (all sides) | — | — |
| border-radius | `20px 20px 20px 20px` | — | — |
| box-shadow | `0px 4px 10px 1px rgba(0,0,0,0.09)` | — | — |
| margin | `25px 0 0 200px` (top / right / bottom / **left 200px**) | `0 0 0 0` | — |
| padding | `50px 50px 50px 50px` | `20px` all round | `15px` all round |
| align-self | `center` (`.e-con` `--align-self:center`) | — | — |
| flex-wrap | `--flex-wrap-mobile: wrap` | — | — |
| min-height / z-index | not set | — | — |

**Row — #1d23a99** (`e-con-full`)
- `display:flex; flex-direction:row;` `--gap: 20px 40px` (row-gap 20px, column-gap 40px); padding `0`.
- `--container-widget-height:100%; --container-widget-flex-grow:1; --container-widget-align-self:stretch;` → the two columns stretch to equal height.
- No responsive overrides (single desktop declaration only). `--flex-wrap-mobile:wrap`.

**Left column — #914811c** (`e-con-full`)
- `display:flex; flex-direction:column;` margin `0`, padding `0`.
- gap: desktop `--gap: 8px 24px` (row 8px / column 24px) → mobile `--gap: 15px 10px` (row 15px / column 10px).
- `--container-widget-width:100%; --container-widget-flex-grow:0;`

**Right column — #6bbcc4c** (`e-con-full`)
- Identical base: `flex/column`, margin `0`, padding `0`, gap `8px 24px`.
- Mobile gap: `--gap: 15px 0px` (row 15px / column 0).

**Breakpoint caveat:** the capture stripped `@media` wrappers from the per-scope CSS files. Rule ordering inside `scope-3657.css` shows exactly three emission passes (desktop, then two responsive passes). Kit 7 declares only `@media(max-width:1024px)` and `@media(max-width:767px)`, so the two passes are mapped to tablet ≤1024px and mobile ≤767px above.

---

#### Content (verbatim)

Trigger label:
- `Free Tools`

Panel — left column, in order:
1. `WhatsApp Button for Website`
2. `WhatsApp Link ` *(one trailing space in source)*
3. `WhatsApp QR Code for Print ` *(one trailing space in source)*

Panel — right column, in order:
4. `Exit Intent Popup Builder`
   - badge: `Soon`
5. `WhatsApp Chat Widget ` *(one trailing space in source)*
   - badge: `Soon`
6. `WhatsApp Campaign Content ` *(one trailing space in source)*
   - badge: `Soon`

**There is no eyebrow, heading, subheading, descriptor paragraph, caption, stat, or promo/illustration art in this panel.** Every card's `.box-body` contains only the `<h3>` title. CSS *does* exist for a description paragraph (`.elementskit-infobox .box-body > p` and `.elementskit-infobox p`) on all six widgets, but no `<p>` is rendered — the descriptor field was left empty in Elementor. The icons themselves are the only imagery; there is no promo tile, banner, CTA card, or image widget inside `#6837f6d` (unlike the Products / Industries / Resources panels).

Adjacent header strings that fall inside this outline slice (header template 1789, not the panel): `Contact Sales`, `Log In`, `Get Free Access`, mobile identity-panel logo `alt="Layer 1"` / `title="Layer 1"`, mobile close button `X`.

---

#### Components / cards

**Count: 6** `elementskit-icon-box` widgets (widget type `elementskit-icon-box.default`), 3 per column.

Shared anatomy (identical DOM for all six):
```
div.elementor-widget-container
 └ div.ekit-wid-con
    └ [a.ekit_global_links]                      ← only cards 1–3
       └ div.elementskit-infobox.text-.text-left.icon-lef-right-aligin.elementor-animation-grow.media
          ├ div.elementskit-box-header.elementor-animation-
          │   └ div.elementskit-info-box-icon.text-center  → inline <svg> (raster pattern fill)
          ├ div.box-body
          │   └ h3.elementskit-info-box-title
          └ [div.ekit-icon-box-badge.ekit_position_top_right > span.ekit-badge]  ← only cards 4–6
```
`media` + `icon-lef-right-aligin` + `text-left` = horizontal media object, icon on the left, title on the right.

Shared box styling (every card, identical unless noted):

| Token | Value |
|---|---|
| `.elementskit-infobox` padding | `9px 9px 5px 9px` |
| border | `border-style:none` |
| border-radius (rest) | `0px 0px 0px 0px` |
| background (rest) | not set (transparent) |
| **hover** background | `#F5F5F55E` (= `#F5F5F5` @ ~37% alpha) |
| **hover** padding | `9px 9px 5px 9px` (unchanged) |
| **hover** border-radius | `6px 6px 6px 6px` — **except #24092eb which is `7px 7px 7px 7px`** |
| hover title colour | `#686868` → `#7ECB2A` |
| hover description colour | `#686868` → `#686868` (no change) |
| icon wrapper margin | `0px 0px 0px 0px` |
| title margin | `0px 0px 8px 16px` (the 16px left margin is the icon↔title gap) |
| description margin | `0px 0px 0px 16px` |
| equal-height | `ekit-equal-height-disable` on the widget → the `height:100%` rule set (emitted for `.ekit-equal-height-enable`) is inert |
| box-shadow | not set |
| hover transform | `.elementor-animation-grow` (Elementor hover-animation library: `transition-duration:.3s; transition-property:transform; :hover{transform:scale(1.1)}`) — **library CSS not present in the captured files** |

Per-card instances:

| # | Widget id | Column | Title (verbatim) | Link `href` | `target` | Widget width | Badge | Icon SVG box |
|---|---|---|---|---|---|---|---|---|
| 1 | **#1834172** | left #914811c | `WhatsApp Button for Website` | `/whatsapp-button-generator/` | `_blank` | not set → 100% | — | 140×140 |
| 2 | **#15ec776** | left #914811c | `WhatsApp Link ` | `/whatsapp-qr-code-generator/` | none (same tab) | `67%` (`elementor-widget__width-initial`; `width:var(--container-widget-width,67%); max-width:67%; --container-widget-flex-grow:0`) | — | 148×148 |
| 3 | **#6001cbd** | left #914811c | `WhatsApp QR Code for Print ` | `/whatsapp-qr-code-generator/` | none (same tab) | not set → 100% | — | 142×142 |
| 4 | **#8563b33** | right #6bbcc4c | `Exit Intent Popup Builder` | **none — no `<a>` rendered** | — | `89%` (`elementor-widget__width-initial`) | `Soon` | 124×124 |
| 5 | **#51db74d** | right #6bbcc4c | `WhatsApp Chat Widget ` | **none — no `<a>` rendered** | — | `89%` (`elementor-widget__width-initial`) | `Soon` | 136×136 |
| 6 | **#24092eb** | right #6bbcc4c | `WhatsApp Campaign Content ` | **none — no `<a>` rendered** | — | `100%` (`elementor-widget__width-initial`, explicit) | `Soon` | 148×148 |

Badge styling (cards 4, 5, 6 — identical on all three):
- `.ekit-badge { background-color:#7ECB2A; padding:7px 10px 7px 10px; border-radius:15px 15px 15px 15px; color:#fff; }`
- Badge font-family / font-size / weight: **not set** in scope-3657.css → plugin defaults.
- Positioning wrapper `.ekit-icon-box-badge.ekit_position_top_right`: **no `top`/`left`/`right` override is emitted for these three widgets** (contrast the Products panel widget `#faec3e8`, which does get `left:202px; top:9px`). These therefore use the ElementsKit default top-right absolute placement, which is not in the captured CSS.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Free Tools` | Mega-menu trigger (`a.ekit-menu-nav-link`, no href) | — (inert) | Inter Tight 16px/400, `#14140F`, padding `0 6px`; trailing `svg.elementskit-submenu-indicator.ekit-svg-icon.icon-down-arrow1` (32×32 chevron-down path), colour+fill `#101010`, `border-style:none` | link → `#61CE70`; indicator → `#61CE70`. `li.current-menu-item/ancestor > a` → `#707070`. Tablet pass: colour `#000000`, padding `10px 15px` | Panel reveal via `opacity/visibility/translateY` on `:hover` of the parent `li` (transition timing lives in plugin CSS, not captured) |
| Card 1 `WhatsApp Button for Website` | Whole-card link (`a.ekit_global_links`) | `/whatsapp-button-generator/` | inherits card box (transparent, radius 0, padding 9/9/5/9); title `#686868` | card bg `#F5F5F55E`, radius `6px`; title `#7ECB2A` | `.elementor-animation-grow` scale(1.1), 0.3s |
| Card 2 `WhatsApp Link ` | Whole-card link | `/whatsapp-qr-code-generator/` | as above | as above (radius `6px`) | as above |
| Card 3 `WhatsApp QR Code for Print ` | Whole-card link | `/whatsapp-qr-code-generator/` | as above | as above (radius `6px`) | as above |
| Card 4 `Exit Intent Popup Builder` | Non-interactive tile (no anchor) | — | as above + `Soon` pill (`#7ECB2A` bg, `#fff` text, radius 15px, padding 7/10) | hover styles still fire on `.elementskit-infobox:hover` (bg `#F5F5F55E`, radius `6px`, title `#7ECB2A`) even though nothing is clickable | `.elementor-animation-grow` |
| Card 5 `WhatsApp Chat Widget ` | Non-interactive tile | — | as card 4 | as card 4 (radius `6px`) | `.elementor-animation-grow` |
| Card 6 `WhatsApp Campaign Content ` | Non-interactive tile | — | as card 4 | as card 4 but radius **`7px`** | `.elementor-animation-grow` |
| `Contact Sales` (**#2bc3683**, header cluster) | Ghost / text button, popup trigger — `a.elementor-button.elementor-size-sm[role="button"]`, wrapper classes `popmake-4436 one-line-button` | none (`<a>` has no href; opens Popup Maker popup) | bg `#14140F00` (transparent), Inter Tight **16px / 400**, colour + fill `#14140F`, `border-radius:0`, `padding:0`, `--align-self:center`; `.one-line-button` forces `display:inline-block!important; width:auto!important` and `white-space:nowrap!important` on `.elementor-widget-container` | `:hover, :focus` → colour `#98bc46`; `svg` fill `#98bc46` | no transition declared |
| `Log In` (**#0352014**, header cluster) | Secondary outline button | `https://app.pickyassist.com/` (`target="_blank"`) | bg `#14140F00`, Inter Tight 16px/400, colour+fill `#14140F`, border `1px solid #000000`, radius `25px`, padding `10px 20px 10px 15px`; content wrapper `justify-content:space-between`; classes `elementor-hidden-tablet elementor-hidden-mobile elementor-align-justify one-line-button` | `:hover, :focus` → bg `#000000`, colour `#FFFFFF`, svg fill `#FFFFFF` | none declared |
| `Get Free Access` (**#50fad38**, header cluster) | Primary pill button (`elementskit-button`, `a.elementskit-btn.whitespace--normal`) | `https://app.pickyassist.com/signup/` (`target="_blank"`) | bg `#7ECB2A`, Inter Tight **16px / 500**, colour+fill `#FFFFFF`, border `1px solid #7ECB2A`, radius `50px`, padding `3.5px 6px 3.5px 15px`, `justify-content:center`; trailing inline SVG 31×32 arrow-in-circle, `font-size:31px`, `margin-left:10px` (RTL: `margin-right:10px`) | `:hover` → colour `#ffffff`, fill `#ffffff` (no bg change) | wrapper class `shine`: `a.elementskit-btn{position:relative;overflow:hidden}` + `::before` 60%-wide `linear-gradient(120deg, transparent, rgba(255,255,255,0.6), transparent)`, `transform:skewX(-25deg)`, `animation: shine 1.5s linear infinite` (keyframes `0%{left:-100%} 100%{left:120%}`) |

**Popup triggered:** `Contact Sales` and `Schedule Meeting` both carry `popmake-4436` → Popup Maker popup **#pum-4436**, slug `booking-popup`, theme 4361 (`pum-theme-lightbox`), trigger `click_open`, size `custom` (`custom_width:97%`, `custom_height:380px`, `custom_height_auto:1`), location `center`, animation `fade` @ `350ms` from `center top`, `z-index:1999999999`, cookie `pum-4436` set `on_popup_close` for `1 month`. Overlay click / ESC / F4 close all disabled.

**Not present in this panel:** tabs, accordions, carousels/swipers, counters, marquees, video embeds/lightboxes, sticky behaviour, or Elementor scroll-animation classes (`fadeInUp` etc.). No `data-settings` animation payload on any panel element.

---

#### Typography

| Role | Font-family | Size (desktop / tablet / mobile) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|
| Nav trigger `Free Tools` | `"Inter Tight", Sans-serif` | 16px / 16px / 16px | 400 | not set | not set | `#14140F` (hover `#61CE70`) | not set |
| Card title `h3.elementskit-info-box-title` (all 6) | `"Inter Tight", Sans-serif` | **18px / 18px / 16px** | **500** | not set | not set | `#686868`; hover `#7ECB2A` | not set |
| Card description `.box-body > p` (styled but **never rendered**) | `"Helvetica Neue", Sans-serif` | 14px | 400 | `18.2px` | not set | `#686868`; hover `#686868` | not set |
| Badge `.ekit-badge` (`Soon`) | not set → plugin default | not set | not set | not set | not set | `#fff` | not set |
| `Contact Sales` | `"Inter Tight", Sans-serif` | 16px | 400 | not set | not set | `#14140F`; hover `#98bc46` | not set |
| `Log In` | `"Inter Tight", Sans-serif` | 16px | 400 | not set | not set | `#14140F`; hover `#FFFFFF` | not set |
| `Get Free Access` | `"Inter Tight", Sans-serif` | 16px / 16px / 16px | 500 | not set | not set | `#FFFFFF` | not set |

Global Kit 7 defaults apply where unset: Primary `Inter Tight` 600, Secondary 400, Text 400, Accent 500.

---

#### Iconography & media

**Set / source:** not an icon font. Each of the six icons is a hand-rolled inline `<svg>` whose only content is a `<rect>` filled by a `<pattern>` that `<use>`s a **base64 data-URI PNG**, `128×128`, `preserveAspectRatio="none"`, `transform="scale(0.0078125)"` (= 1/128). No external image files; nothing to fetch.

| Card | Widget | SVG `width`/`height` + `viewBox` | pattern id / image id | PNG px | Artwork (decoded) |
|---|---|---|---|---|---|
| 1 | #1834172 | `140` / `140`, `0 0 140 140` | `pattern0_160_22` / `image0_160_22` | 128×128 | Green outlined WhatsApp bubble+handset with a dark-grey solid mouse-cursor arrow overlapping bottom-right |
| 2 | #15ec776 | `148` / `148`, `0 0 148 148` | `pattern0_161_24` / `image0_161_24` | 128×128 | Dark-grey diagonal chain-link glyph with a green `+` at bottom-right |
| 3 | #6001cbd | `142` / `142`, `0 0 142 142` | `pattern0_163_24` / `image0_163_24` | 128×128 | Dark-grey QR-code frame (corner brackets + modules) with a green rounded-square carrying a white `+` at centre |
| 4 | #8563b33 | `124` / `124`, `0 0 124 124` | `pattern0_160_23` / `image0_160_23` | 128×128 | Dark-grey speech/dialog rectangle with a green duplicate offset behind it (popup/overlay motif) |
| 5 | #51db74d | `136` / `136`, `0 0 136 136` | `pattern0_163_22` / `image0_163_22` | 128×128 | Dark-grey rounded chat bubble with three dots and a small green WhatsApp badge at bottom-right |
| 6 | #24092eb | `148` / `148`, `0 0 148 148` | `pattern0_163_23` / `image0_163_23` | 128×128 | Green rounded-square outline overlaid by a dark-grey pencil/edit glyph at top-right |

Palette inside the raster art: dark neutral ≈ `#333` and a WhatsApp/brand green ≈ `#35A83B`. Exact hexes are baked into the PNGs and are not expressible in CSS.

**Icon CSS (all six, identical):**
- `.elementskit-info-box-icon { color:#656565; fill:#656565; }` — has **no visual effect**, because the artwork is a raster fill, not a path.
- `.elementskit-infobox .elementskit-info-box-icon { font-size: 25px (desktop/tablet) → 18px (mobile); transform: rotate(0deg); }` — the effective rendered icon size therefore depends on the plugin's `svg { width:1em; height:1em }` rule (ElementsKit base stylesheet, **not in the capture**); the inline `width`/`height` attributes above are the raw authored values and are overridden by it.
- `.elementskit-infobox .elementskit-box-header .elementskit-info-box-icon { margin: 0px 0px 0px 0px; }`
- No `alt` text exists (SVG, no `<title>`/`aria-label`) — the six icons are **unlabelled for assistive tech**.

Other media inside the slice (header template, not the panel): mobile identity-panel logo `https://pickyassist.in/wp-content/uploads/2025/08/Layer-1-optimized.png`, `alt="Layer 1"`, `title="Layer 1"`, `decoding="async"`, no width/height attributes; constrained by `.elementskit-nav-logo > img { max-width:160px; max-height:60px }` (pass 2) → `max-width:120px; max-height:50px` (pass 3), wrapper `margin:5px 0`, `padding:5px` → `padding:10px`.

---

#### Notes for rebuild

- **Panel offset quirk:** `#6837f6d` carries `--margin-left: 200px` and `--margin-top: 25px` on desktop. The panel is not centred under its trigger — it is nudged 200px to the right of the ElementsKit-positioned panel origin and dropped 25px below the nav bar. Both margins reset to `0` in the first responsive pass. Reproduce this or the panel will land in the wrong place.
- **Panel width comes from JS, not CSS.** `data-vertical-menu=899px` on `li.menu-item-3017` is read by the ElementsKit script (`elementskit-dropdown-menu-custom_width`). There is no CSS rule anywhere in the capture that sets the panel's width. `#6837f6d` is `e-con-boxed`, so its inner `.e-con-inner` is additionally capped at `--content-width` (1140px desktop → 720px from the first responsive pass).
- **Three dead tiles.** Cards 4–6 render **no `<a>` element at all** — only the `Soon` badge signals the state. They still receive the full `:hover` treatment (background tint, radius, green title), so they *look* clickable. If that is undesirable, add `pointer-events:none` or suppress the hover state.
- **Duplicate href bug:** card 2 (`WhatsApp Link `) and card 3 (`WhatsApp QR Code for Print `) both point at `/whatsapp-qr-code-generator/`. Card 2 almost certainly should target a WhatsApp-link generator. Card 1 is the only link with `target="_blank"`; cards 2 and 3 open in the same tab. Inconsistent — decide one behaviour.
- **Ragged widget widths.** `#15ec776` 67%, `#8563b33` 89%, `#51db74d` 89%, `#24092eb` 100%, and `#1834172` / `#6001cbd` unset (100%). Because the hover background paints the `.elementskit-infobox` inside those widths, the hover pills are visibly different lengths down each column. These are authoring accidents, not a design system — normalise to 100% unless the ragged look is intentional.
- **Inconsistent hover radius:** five cards use `6px`, `#24092eb` uses `7px`.
- **Trailing spaces** exist inside four of the six `<h3>` titles (`WhatsApp Link `, `WhatsApp QR Code for Print `, `WhatsApp Chat Widget `, `WhatsApp Campaign Content `). Harmless visually; preserve or trim deliberately.
- **Empty description slot.** All six widgets carry full description typography rules (`"Helvetica Neue"` 14px/400/18.2px, `#686868`, `margin-left:16px`) with no `<p>` in the DOM. Note the font mismatch: descriptions were specced in Helvetica Neue while titles use Inter Tight. If descriptors get added later, they will not match the rest of the site.
- **Missing base CSS.** `.elementskit-megamenu-panel` (closed state, absolute positioning, z-index, transition), `.elementskit-infobox` / `.media` / `.icon-lef-right-aligin` layout, `.ekit-icon-box-badge.ekit_position_top_right` offsets, and `.elementor-animation-grow` all come from the ElementsKit + Elementor plugin stylesheets, which are **not in the captured files**. The badge has no per-widget `top`/`left` override here (unlike `#faec3e8` in the Products panel, which gets `left:202px; top:9px`), so it sits at the plugin default corner.
- **Dead custom-CSS rule:** scope-_global.css contains `.elementskit-infobox.text-.text-left.icon-lef-right-aligin.elementor-animation-.media:hover { transform: scale(0.99) }`. It targets `.elementor-animation-` (empty animation) whereas these cards carry `.elementor-animation-grow`, so it **does not apply** to the Free Tools panel. Do not port it.
- **CTA cluster is desktop-only.** `#5688267` has `elementor-hidden-tablet elementor-hidden-mobile`; `#0352014` (Log In) additionally repeats those classes. Widths: `#5688267` `--width:50%` then `33%` in later passes; `#ee3bc4b` is `flex/row` with `justify-content:flex-end`, zero margin/padding.
- **`#543439f`** (the second nav-menu widget in this slice) carries `elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile` — it is hidden at every breakpoint and renders a different menu (`Features / Industries / Solution By  Roles / Problems We Solve / Resources / Pricing & ROI / Log In / Get Free Access`, all `href="#"`, note the double space in `Solution By  Roles`). It is dead weight; omit it on rebuild.
- **Accessibility:** the trigger `<a>` has no `href`, no `role`, no `aria-expanded`, and no `aria-haspopup`; the panel has no `role="menu"`/`aria-label`; the six icons have no accessible name. Keyboard users cannot open the panel. Fix on rebuild.


---

## Part 7 — The landing page, section by section

*Every section in page order, top to bottom: layout, verbatim copy, card anatomy, button states, typography, media and rebuild notes.*



### Hero + trust bar

**Purpose / role in the page:** Above-the-fold value proposition — badge lockup, H1, subhead, dual CTA, product screenshot with a video-lightbox play button — followed immediately by a full-bleed social-proof strip (verified badge + "Trusted by 2000+…" line and an auto-playing 4-slide client-logo/quote carousel).

**Elementor container id(s):**

```
#b72e0d1   e-con-full  e-parent   ← HERO shell (gradient bg)
├── #e9fec8d  e-con-full e-child  ← inner stack (no padding)
│   ├── #7020fb1  e-con-full e-child   ← copy column
│   │   ├── WIDGET[image]        #8a77477   ← eyebrow / badge lockup
│   │   ├── WIDGET[heading]      #6036349   ← H1
│   │   └── WIDGET[text-editor]  #80fd346   ← subhead
│   ├── #6e3078e  e-con-full e-child   ← CTA row
│   │   ├── WIDGET[button]             #077215d  "Schedule Meeting"
│   │   └── WIDGET[elementskit-button] #ad01748  "Get Free Access"
│   └── #a5e0e1f  e-con-full e-child   ← hero visual (position:relative host)
│       ├── WIDGET[image] #b9a7160  ← product screenshot
│       ├── WIDGET[image] #e668c5b  ← ABSOLUTE play button → Fancybox YouTube
│       └── WIDGET[html]  #5f2b778  ← <link> to Fancybox CSS
└── WIDGET[html] #2cbcfe0            ← empty in capture (Fancybox init script, stripped)

#b7f894d   e-con-full  e-parent   ← TRUST BAR headline row (sibling of hero, NOT nested)
├── WIDGET[icon]                #2fd9316  ← 56px verified-shield SVG
└── WIDGET[elementskit-heading] #7f46317  ← "Trusted by 2000+ …"

#c3e8c69   e-con-full  e-parent   ← TRUST BAR carousel row
└── WIDGET[n-carousel] #df55423   (HTML id="bxxs")
    ├── slide 1  #e52cad4 > #92ae693 (id="none") > #1fdc10a  +  #95aa69c
    ├── slide 2  #3e2aead > #5aee8b0 (id="none") > #8bdad9d  +  #00dda3a
    ├── slide 3  #1d4c059 > #e2bd02e (id="none") > #c1b7f27  +  #03a2564
    └── slide 4  #b1c9d67 > #997b6d6 (id="none") > #e0305b9  +  #556a7c5
```

> `#b7f894d` and `#c3e8c69` are top-level (`e-parent`) siblings of the hero, not children of it. They therefore sit **outside** the hero gradient on a transparent (white page) background.

---

#### Layout

##### `#b72e0d1` — hero shell
| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--display` | `flex` | — | — |
| `--flex-direction` | `column` | — | — |
| `--gap` / `--row-gap` / `--column-gap` | `0px 0px` / `0` / `0` | — | — |
| `--padding` (T/B/L/R) | `10px / 0px / 50px / 50px` | `10px / 0px / 30px / 30px` | `15px / 0px / 15px / 15px` |
| `--flex-wrap-mobile` | `wrap` | — | — |
| `--container-widget-width` | `100%` | — | — |
| `--container-widget-height` | `initial` | — | — |
| `--container-widget-flex-grow` | `0` | — | — |
| `--container-widget-align-self` | `initial` | — | — |
| background | `background-color:transparent;` `background-image:linear-gradient(180deg, #EDFFF3 0%, #F7FBF9 100%)` (mint tint → near-white mint) | inherits | inherits |
| max-width | `e-con-full` → content is full-width; the Kit-7 `--container-max-width` (1140 / 1024 / 767px) does **not** box it | | |
| border-radius / box-shadow / min-height | not set | not set | not set |

`data-settings`: `{"background_background":"gradient","animation":"none"}`. Class list: `e-con-full animated-slow e-flex e-con e-parent`.

##### `#e9fec8d` — inner stack
`--display:flex; --flex-direction:column; --container-widget-width:100%; --container-widget-height:initial; --container-widget-flex-grow:0; --container-widget-align-self:initial; --flex-wrap-mobile:wrap; --padding: 0 0 0 0`. Gap not set → Kit-7 default `--widgets-spacing: 20px 20px`. No responsive overrides. Class `animated-fast`.

##### `#7020fb1` — copy column
`--display:flex; --flex-direction:column; --gap:0px 0px; --row-gap:0; --column-gap:0; --padding: 0 0 0 0; --container-widget-width:100%; --flex-wrap-mobile:wrap`. No responsive overrides. `data-settings`: `{"animation":"none","animation_mobile":"fadeInUp","animation_delay":0}`.

##### `#6e3078e` — CTA row
`--display:flex; --flex-direction:row; --justify-content:center; --gap:20px 20px (--row-gap:20px, --column-gap:20px); --padding:0 0 0 0; --container-widget-width:initial; --container-widget-height:100%; --container-widget-flex-grow:1; --container-widget-align-self:stretch; --flex-wrap-mobile:wrap`. No breakpoint overrides — buttons wrap on mobile only via `--flex-wrap-mobile:wrap`. `data-settings`: `{"animation":"none","animation_delay":600}`.

##### `#a5e0e1f` — hero visual row
`--display:flex; --flex-direction:row; --justify-content:center; --gap:20px 20px; --margin:0 0 0 0; --padding:0 0 0 0; --container-widget-width:initial; --container-widget-height:100%; --container-widget-flex-grow:1; --container-widget-align-self:stretch; --flex-wrap-mobile:wrap`. No responsive overrides. Acts as the positioning context for the absolute play button.

##### `#b7f894d` — trust headline row
| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--display` | `flex` | — | — |
| `--flex-direction` | `row` | `row` | `column` |
| `--justify-content` | `center` | — | — |
| `--align-items` | `center` | — | — |
| `--gap` | not set → `20px 20px` (Kit-7 default) | `10px 10px` | inherits `10px` |
| `--padding` T/B/L/R | `30 / 10 / 50 / 50` | `30 / 10 / 30 / 30` | `45 / 10 / 20 / 20` |
| `--margin` | not set | not set | `0 0 0 0` |
| `--container-widget-width` | `calc( ( 1 - var( --container-widget-flex-grow ) ) * 100% )` | — | `100%` |
| `--container-widget-height` | `100%` | — | `initial` |
| `--container-widget-flex-grow` | `1` | — | `0` |
| `--container-widget-align-self` | `stretch` | — | `initial` |
| background | not set (transparent) | | |

##### `#c3e8c69` — carousel row
| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--display` / `--flex-direction` | `flex` / `column` | — | — |
| `--padding` T/B/L/R | `0 / 40 / 50 / 0` | `0 / 50 / 30 / 0` | `0 / 50 / 20 / 0` |
| `--container-widget-width` | `100%` | — | — |
| `--gap` | not set → `20px 20px` | — | — |
| background | not set (transparent) | | |

**Right padding is deliberately `0` at every breakpoint** so the carousel (offset-right, 100px) bleeds off the right edge of the viewport.

**Breakpoints found in the CSS:** only two — `@media(max-width:1024px)` (tablet) and `@media(max-width:767px)` (mobile), matching Elementor defaults. Kit 7 sets `.e-con{--container-max-width:1140px}` desktop, `1024px` tablet, `767px` mobile.

---

#### Content (verbatim)

| Role | Copy |
|---|---|
| Eyebrow / badge (image, no text node) | `Frame-2095586196-optimized.png`, `alt=""` |
| **H1** | `Close more deals, faster with WhatsApp + CRM built to scale` |
| Subhead (`<p>`) | `Engage leads instantly, automate follow-ups, close more deals, retain customers, and manage all conversation in one WhatsApp automation platform.` |
| CTA 1 | `Schedule Meeting` |
| CTA 2 | `Get Free Access` |
| Hero screenshot alt | `Picky Assist product intro thumbnail` |
| Play-button image alt | `` (empty) |
| **Trust H2** | `Trusted by 2000+ customers in 80+ countries since 2018` |
| Card 1 quote | `“The platform helped us centralize all enquiries into one system, ensuring that no leads are missed. Team communication and CRM management are now much more efficient and organized.”` |
| Card 1 logo alt | `JBC freight LLC Positive Client Review for Picky Assist` |
| Card 2 quote | `We have done seamless integration of Zoho CRM with Picky Assist and have connected multiple channels. Clients are also happy as every sales person gets connected to whatsapp API channel and chats are available in CRM.` |
| Card 2 logo alt | `TeckVista- Positive Client Review for Picky Assist` |
| Card 3 quote | `“The Picky Assist platform helped us increase sales rapidly without running ads. The chatbot automation and order management are extremely easy to use, and the customer support team is excellent. We are very satisfied with the results.”` |
| Card 3 logo alt | `Haifabz Positive Client Review for Picky Assist` |
| Card 4 quote | `“The platform has helped us manage customer enquiries efficiently. All leads are now centralized in one place, ensuring that no enquiry is missed. Automation and catalogue features have significantly improved our communication process.”` |
| Card 4 logo alt | `CJ Farms & Agritech- Positive Client review for Picky Assist` (HTML-escaped `&amp;`) |

Exact H1 markup (note the **unclosed `<span>`**):

```html
<h1 class="elementor-heading-title elementor-size-default">Close more deals, faster with <span>WhatsApp + CRM built to scale</h1>
```

Exact trust H2 markup (double-nested spans + `<strong>`):

```html
<h2 class="ekit-heading--title elementskit-section-title ">Trusted by <span><span>2000+</span></span> customers in <span><span>80+</span></span> countries since <strong>2018</strong></h2>
```

Wrapper: `<div class="ekit-heading elementskit-section-title-wraper text_left   ekit_heading_tablet-   ekit_heading_mobile-text_center">` → **left-aligned desktop & tablet, centre-aligned mobile**.

Cards 1, 3, 4 quotes contain a trailing newline before `</p>` in the source; card 2 does not.

---

#### Components / cards

**Client-proof carousel — exactly 4 cards, all present in DOM (no duplication/cloning in markup; Swiper `loop` clones at runtime).**

| # | Slide `_id` | Logo image | Native size | Card wrapper link | Logo wrapped in own `<a>`? |
|---|---|---|---|---|---|
| 1 | `2e2a54c` | `2026/03/Untitled-design-16-optimized.png` (wp-image-10165) | 199×82 | `/case-study/jbc-express-freight/` | **Yes** → `/case-study/jbc-express-freight/` |
| 2 | `b371bf6` | `2026/03/Untitled-design-12-optimized.png` (wp-image-10170) | 199×82 | **none** | No |
| 3 | `5c2da7a` | `2026/03/Untitled-design-13-optimized.png` (wp-image-10167) | 199×82 | `/case-study/haifabz/` | No |
| 4 | `161affa` | `2026/03/Untitled-design-14-optimized.png` (wp-image-10166) | 199×82 | `/case-study/cj-farms-agritech/` | No |

Slide titles in `data-settings` are all literally `"Slide #1"`.

**Per-card anatomy** (outer container `#e52cad4 / #3e2aead / #1d4c059 / #b1c9d67` — identical rules):

```css
--display:flex;                    /* --flex-direction not set → row (default) */
--gap:0px 0px; --row-gap:0px; --column-gap:0px;
--padding-top:20px; --padding-bottom:20px; --padding-left:20px; --padding-right:20px;
```
```css
:where( #df55423 .swiper-slide ) > .e-con {   /* zero-specificity :where() */
  background-color:#FFFFFF;
  border-style:solid; border-width:1px 1px 1px 1px; border-color:#E2E2E2;
}
div#bxxs .elementor-element.e-con-full.e-flex.e-con.e-child { box-shadow:0px 0px 15px 0px rgb(0 0 0 / 13%); }
```
- border-radius: **not set** (square corners).
- min-height: not set; `--e-n-carousel-slide-height:auto`, `--e-n-carousel-slide-container-height:100%`.
- **No hover transform, no hover shadow, no hover background** anywhere on the cards.

**Inner logo wrapper** (`#92ae693 / #5aee8b0 / #e2bd02e / #997b6d6`), each carrying `id="none"` in the HTML:
```css
--display:flex; --flex-direction:column; --container-widget-width:100%;
--container-widget-height:initial; --container-widget-flex-grow:0;
--container-widget-align-self:initial; --flex-wrap-mobile:wrap;
div#none { box-shadow: unset !important; }   /* cancels the inherited #bxxs card shadow */
```

**Logo image widgets** (`#1fdc10a / #8bdad9d / #c1b7f27 / #e0305b9`): **zero CSS rules** — rendered at intrinsic 199×82, `loading="lazy" decoding="async"`, `class="attachment-large size-large"`. No `object-fit`, **no `filter: grayscale()` anywhere in any stylesheet** — the logos render in full colour.

**Quote text widgets** (`#95aa69c / #00dda3a / #03a2564 / #556a7c5`, identical): rendered as `<p class="elementor-heading-title elementor-size-default">` inside a `heading` widget.
```css
{ text-align:center; }
.elementor-heading-title { font-family:"Helvetica Neue", Sans-serif; font-size:14px; font-weight:500; color:#464646; }
```
Line-height / letter-spacing: not set. No responsive overrides.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Schedule Meeting` | Secondary / outline | **none** — `<a class="elementor-button elementor-size-sm" role="button">` with no `href`; widget carries class `popmake-4436` → opens Popup Maker popup `pum-4436` (slug `booking-popup`, theme 4361) | `background-color:#78CA0D00` (fully transparent primary green); `color:#0A3D2A`; `fill:#0A3D2A`; `border:1px solid #0A3D2A` (all 4 sides); `border-radius:50px 50px 50px 50px`; `padding:10px 20px 10px 20px`; `font-family:"Inter Tight",Sans-serif`; `font-size:18px` (→ **16px ≤1024px**); `font-weight:500`; `text-decoration:none`; letter-spacing not set; no icon | `background-color:#FFFFFF`; `color:#7ECB2A`; `border-color:#7ECB2A`; `svg{fill:#7ECB2A}` — `:hover` and `:focus` share the same rule | not set in captured CSS (Elementor's frontend default `transition: all .3s` applies) |
| `Get Free Access` | Primary / solid pill with trailing circular arrow icon | `https://app.pickyassist.com/signup/` — `target="_blank"` | ElementsKit button `a.elementskit-btn.whitespace--normal`; `background-color:#7ECB2A`; `color:#FFFFFF`; `fill:#FFFFFF`; `border:1px solid #7ECB2A`; `border-radius:50px 50px 50px 50px`; `padding:3.5px 6px 3.5px 15px` (tight right padding so the 31px icon disc sits flush); `font-family:"Inter Tight",Sans-serif`; `font-size:18px` (→ **16px ≤1024px**); `font-weight:500`; `justify-content:center`; icon after label, `font-size:31px`, `margin-left:10px` (`margin-right:10px` in RTL) | `.elementskit-btn:hover { color:#ffffff; fill:#ffffff; }` — i.e. **no visible colour change on hover**; the affordance is the shine sweep | Widget wrapper class `shine`: `a.elementskit-btn{position:relative;overflow:hidden}` + `::before{content:'';position:absolute;top:0;left:-100%;width:60%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,0.6),transparent);transform:skewX(-25deg);animation:shine 1.5s linear infinite;opacity:1;z-index:auto}` with `@keyframes shine{0%{left:-100%}100%{left:120%}}` — a continuous, always-on light sweep |
| Play button (image) | Icon / lightbox trigger | `https://www.youtube.com/watch?v=fmZW2tU9a70`, `data-fancybox=""` | 115×115 PNG, absolutely positioned; no border/radius/shadow set (baked into the PNG) | not set | entrance `fadeInUp`, delay 1000ms |
| Card wrapper links ×3 | Whole-card overlay link (Essential Addons "wrapper link") | `/case-study/jbc-express-freight/`, `/case-study/haifabz/`, `/case-study/cj-farms-agritech/` | `<a class="eael-wrapper-link-XXXXXXX --eael-wrapper-link-tag">` emitted immediately before the card `<div data-eael-wrapper-link="…">`; no CSS in the captured stylesheets | none | none |

**Popup / modal.** `Schedule Meeting` fires Popup Maker id **4436**:
`slug: booking-popup`, `theme_id: 4361` (`pum-theme-lightbox`), trigger `click_open`, cookie `pum-4436` set `on_popup_close` for `1 month`, `size: custom` → `custom_width: 97%`, `custom_height: 380px` with `custom_height_auto: 1`, `location: center`, `animation_type: fade`, `animation_speed: 350`, `animation_origin: center top`, `zindex: 1999999999`, `overlay_click: false`, `esc_press: false`, `stackable: false`, `scrollable_content: false`. Close button: `<button class="pum-close popmake-close" aria-label="Close">&times;</button>`. Popup body is empty in the capture (`<p></p>`) — the booking widget is injected by a stripped script.

**Video lightbox.** Fancybox (`@fancyapps/ui`). CSS loaded inline by HTML widget `#5f2b778`:
`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fancyapps/ui/dist/fancybox.css"/>`. HTML widget `#2cbcfe0` (a direct child of `#b72e0d1`, *after* `#e9fec8d`) is empty in the captured DOM — it held the Fancybox JS/init that was stripped. **This is the only `data-fancybox` element and the only occurrence of `watch?v=fmZW2tU9a70` on the page — the YouTube video does belong to the hero.**

**Carousel `#df55423` (`id="bxxs"`, `data-widget_type="nested-carousel.default"`).** Full `data-settings`:

| Setting | Value |
|---|---|
| `slides_to_show` | `4` desktop / `3` tablet / `1` mobile |
| `slides_to_scroll` | `1` desktop / `1` tablet |
| `autoplay` | `yes` |
| `autoplay_speed` | `2000` (ms between slides) |
| `speed` | `100` (ms transition — near-instant snap) |
| `infinite` | `yes` (loop) |
| `pause_on_interaction` | `yes` |
| `offset_sides` | `right` |
| `offset_width` | `100px` desktop; empty tablet & mobile |
| `image_spacing_custom` | `30px` desktop; empty tablet & mobile |
| Navigation arrows | **none** — no `.elementor-swiper-button-*` markup, no `--e-n-carousel-arrow-*` variables |
| Pagination dots | **none** — no `.swiper-pagination` markup |

Generated CSS variables:
```css
#df55423 { --e-n-carousel-swiper-slides-to-display:4;      /* 3 ≤1024px, 1 ≤767px */
           --e-n-carousel-swiper-offset-size:100px;
           --e-n-carousel-swiper-slides-gap:30px;
           --e-n-carousel-slide-height:auto;
           --e-n-carousel-slide-container-height:100%; }
div#bxxs .e-n-carousel.swiper.offset-right.swiper-initialized.swiper-horizontal.swiper-pointer-events {
  padding-top:30px; padding-bottom:30px; }
```

Swiper markup / a11y: `<div class="e-n-carousel swiper" role="region" aria-roledescription="carousel" aria-label="Carousel" dir="ltr">` → `<div class="swiper-wrapper" aria-live="off">` → `<div class="swiper-slide" data-slide="1..4" role="group" aria-roledescription="slide" aria-label="N of 4">`.

**Scroll / entrance animations** (Elementor `elementor-invisible` + `animated` classes):

| Element | `_animation` | Delay | Duration class |
|---|---|---|---|
| `#b72e0d1` | `none` | — | `animated-slow` |
| `#e9fec8d` | `none` | — | `animated-fast` |
| `#7020fb1` | `none` desktop, **`fadeInUp` mobile** (`animation_mobile`) | `0` | `animated-slow` |
| `#8a77477` | `none` desktop, `none` mobile | — | `animated-slow` |
| `#6e3078e` | `none` | `600` (declared but unused, animation is none) | `animated-slow` |
| `#a5e0e1f` | `none` | — | `animated-slow` |
| `#b9a7160` | `none` | — | `animated-slow` |
| `#e668c5b` | **`fadeInUp`** | **`1000`** | `animated-slow` + `elementor-invisible` |
| `#b7f894d` | **`fadeInUp`** | none | `animated-slow` + `elementor-invisible` |
| `#c3e8c69` | `none` | `300` (unused) | `animated-slow` |

`animated-slow` / `animated-fast` keyframe-duration definitions are **not present** in the captured CSS (Elementor's `animations.min.css` was stripped); Elementor's defaults are `animation-duration: 2s` and `800ms` respectively.

No sticky behaviour, no tabs, no accordions, no counters, no marquee element, and no `filter: grayscale` in this section.

---

#### Typography

| Role | Family | Size (D / T / M) | Weight | Line-height | Letter-spacing | Colour | Transform | Align |
|---|---|---|---|---|---|---|---|---|
| **H1** `#6036349` | `"Inter Tight", Sans-serif` | `63px` / `46px` / `33px` | `500` | `75px` / `56px` / `42px` | `-2px` (all bp) | `#14140F` | not set | `center`, `--align-self:center`, `width:var(--container-widget-width,1012px); max-width:1012px` → **mobile `max-width:254px`** |
| **Subhead** `#80fd346` | `"Inter Tight", Sans-serif` | `22px` / `16px` / `16px` (inherits tablet) | `400` | `30px` / `26px` / `26px` | `-0.22px` | `#575756` (= `--e-global-color-text`) | not set | `center`, `--align-self:center`, `max-width:1012px` at **all** breakpoints; `.elementor-widget-container{padding:10px 0 0 0}` |
| **Trust H2** `#7f46317` | `"Helvetica Neue", Sans-serif` | `24px` / `20px` / `20px` | `500` | not set | not set | `#14140F` | not set | `text_left` D+T, `text_center` M; `margin:0px 0px 5px 0px` |
| Trust H2 highlight spans (`2000+`, `80+`) | `"Helvetica Neue", Sans-serif` | inherits | `700` | — | — | `#78CA0D` (= `--e-global-color-primary`) | — | inline |
| Trust H2 highlight spans **:hover** | — | — | — | — | — | `#000000` | — | — |
| `<strong>2018</strong>` | inherits Helvetica Neue | inherits | browser `bold` (no rule) | — | — | inherits `#14140F` | — | inline |
| **Card quote** `#95aa69c / #00dda3a / #03a2564 / #556a7c5` | `"Helvetica Neue", Sans-serif` | `14px` (no responsive override) | `500` | not set | not set | `#464646` | not set | `center` |
| Button label — Schedule Meeting | `"Inter Tight", Sans-serif` | `18px` / `16px` / `16px` | `500` | not set | not set | `#0A3D2A` | not set | inherits |
| Button label — Get Free Access | `"Inter Tight", Sans-serif` | `18px` / `16px` / `16px` | `500` | not set | not set | `#FFFFFF` | not set | `justify-content:center` |

Kit-7 widget defaults that these override: `.elementor-widget-heading .elementor-heading-title { font-family: var(--e-global-typography-primary-font-family) /* Inter Tight */; font-weight: var(--e-global-typography-primary-font-weight) /* 600 */; color: var(--e-global-color-primary) /* #78CA0D */; }` and `.elementor-widget-text-editor { font-family: var(--e-global-typography-text-font-family); font-weight: 400; color: var(--e-global-color-text); }` and `.elementor-widget-button .elementor-button { background-color: var(--e-global-color-accent) /* #61CE70 */; font-family: var(--e-global-typography-accent-font-family); font-weight: 500; }`.

---

#### Iconography & media

| Asset | Element | Src / source | Intrinsic size | Alt | Notes |
|---|---|---|---|---|---|
| Eyebrow / badge lockup | `#8a77477` (image widget) | `https://pickyassist.com/wp-content/uploads/2025/08/Frame-2095586196-optimized.png` | 299×68 | `""` | `class="attachment-full size-full wp-image-203"`, `decoding="async"`, **no srcset**, **zero CSS rules of its own** — renders at intrinsic size, alignment inherited (start/left) from the column |
| Hero product screenshot | `#b9a7160` | `…/2025/11/website-1st-image2-optimized.png` | 1800×700 (aspect ≈ 2.571:1) | `Picky Assist product intro thumbnail` | `fetchpriority="high"`, `decoding="async"`, `class="attachment-full size-full wp-image-3644"`. **srcset:** `…website-1st-image2-optimized.png 1800w, …-300x117-optimized.png 300w, …-1024x398-optimized.png 1024w, …-768x299-optimized.png 768w, …-1536x597-optimized.png 1536w`; `sizes="(max-width: 1800px) 100vw, 1800px"`. Only CSS: `> .elementor-widget-container { margin: 30px 0 0 0 }`. No border-radius, no shadow, no object-fit |
| Play button | `#e668c5b` | `…/2025/11/log-2-optimized.png` | 115×115 (1:1) | `""` | `class="attachment-large size-large wp-image-4473"`; wrapped in `<a href="https://www.youtube.com/watch?v=fmZW2tU9a70" data-fancybox="">` |
| Verified-shield icon | `#2fd9316` (icon widget, `elementor-view-default`) | **Inline SVG**, `width="56" height="56" viewBox="0 0 56 56"` | rendered `font-size:55px` / `svg{height:55px}` desktop → `45px` tablet; mobile inherits tablet | — | `<rect width="55.3694" height="55.3694" rx="10.5132" fill="#0A3D2A"/>` (deep-forest rounded square, radius ≈ 10.5px) + starburst-badge path **`fill="#D0FA93"`** + checkmark path **`fill="#D0FA93"`**. `.elementor-icon-wrapper{text-align:center}` |
| Get-Free-Access arrow | inside `#ad01748` | **Inline SVG**, `width="31" height="32" viewBox="0 0 31 32"` | CSS `font-size:31px`, `margin-left:10px` | — | `<rect y="0.93396" width="31" height="31" rx="15.5" fill="#F2F2F2"/>` (light-grey circle) + right-arrow `<path stroke="#0A3D2A" stroke-linecap="round" stroke-linejoin="round"/>`; no `stroke-width` attribute (defaults to 1) |
| 4× client logos | `#1fdc10a #8bdad9d #c1b7f27 #e0305b9` | `…/2026/03/Untitled-design-16 / -12 / -13 / -14-optimized.png` | 199×82 each (≈ 2.43:1) | see Content table | `loading="lazy"`, `class="attachment-large size-large"`, no CSS, no greyscale, no object-fit |

Icon set: **all icons are hand-authored inline SVG** — no Font Awesome / icon-font glyphs anywhere in this section.

---

#### Notes for rebuild

1. **The "hero" is three sibling top-level containers, not one.** `#b72e0d1` (gradient) ends after the hero visual; `#b7f894d` and `#c3e8c69` are separate `e-parent` containers with **no background**, so the mint gradient stops abruptly and the trust bar sits on the page's white background. Reproduce the seam exactly.
2. **Absolute-positioned play button.** `#e668c5b` has classes `elementor-widget__width-inherit elementor-absolute elementor-invisible`, `data-settings:{"_position":"absolute","_animation":"fadeInUp","_animation_delay":1000}`. Offsets:
   - Desktop: `width:100%; max-width:100%; bottom:180px;` + `body:not(.rtl) … { left:-2px }` / `body.rtl … { right:-2px }`
   - Mobile ≤767: `bottom:-5px;` `> .elementor-widget-container{margin:0 0 0 0; padding:0 0 38px 0}` `img{width:30%}`
   - `z-index`: **not set** — relies on DOM order (it follows `#b9a7160`). Its positioning context is `#a5e0e1f` (Elementor gives `.e-con` `position:relative`).
   - The widget is 100% wide with the image at inherited (left/start) text-align, so the PNG hugs the **left** edge of the hero visual, 180px up from the container bottom.
3. **Broken H1 markup.** `<span>` opens after "faster with " and is **never closed** before `</h1>`. No CSS targets it — it produces no visual difference. Keep or fix at your discretion, but be aware nothing styles it.
4. **Mobile H1 width quirk.** At ≤767px the H1 widget is clamped to `max-width:254px` (`--container-widget-width:254px`) while the 33px/42px type stays put — this forces very aggressive wrapping. The subhead is **not** clamped (stays `max-width:1012px` ⇒ effectively 100%), so the two blocks have visibly different measures on phones. Reproduce only if intentional.
5. **Two typefaces in one section.** H1/subhead/buttons use `"Inter Tight"`; the trust H2 and all four card quotes use `"Helvetica Neue", Sans-serif` — a deviation from the Kit-7 global stack. No `@font-face` for Helvetica Neue is loaded, so it falls back to the system font.
6. **Transparent-hex trick.** The Schedule Meeting button's default background is `#78CA0D00` — 8-digit hex with `00` alpha. It reads as a ghost/outline button but becomes `#FFFFFF` on hover, so the hover is a *fill-in*, not a tint.
7. **Card shadow is applied by a broad custom selector and then cancelled.** `div#bxxs .elementor-element.e-con-full.e-flex.e-con.e-child { box-shadow: 0 0 15px 0 rgb(0 0 0 / 13%) }` hits **both** the outer card and the inner logo wrapper; the inner wrappers each carry a duplicate HTML `id="none"` which `div#none { box-shadow: unset !important }` uses to strip the doubled shadow. Four elements share `id="none"` — invalid HTML that the design depends on. Prefer a class on rebuild.
8. **Card background/border uses `:where()`** (`:where( … .swiper-slide ) > .e-con`) so it has **zero specificity** — trivially overridden by anything. Card `border-radius` is `0`.
9. **Right-edge bleed.** `#c3e8c69` has `--padding-right:0` at every breakpoint and the carousel uses `offset_sides:right` with `offset_width:100px` (desktop only), producing the classic "next card peeking off-screen" logo-strip effect. The `.offset-right` swiper gets `padding-top/bottom:30px` so the 15px card shadows aren't clipped.
10. **The logo strip is a Swiper, not a CSS marquee.** 2000ms dwell + 100ms transition + `loop` reads as a stepped ticker, not a continuous scroll. There are **no arrows and no dots** — it is entirely non-interactive apart from `pause_on_interaction:yes`.
11. **No greyscale filter on the logos** — despite the usual convention for trust strips, nothing in any stylesheet desaturates them.
12. **Slide 2 (TeckVista) is the odd one out** — it has no `eael-wrapper-link` and no image link, so it is the only non-clickable card. Slide 1 is doubly linked (wrapper link *and* an `<a>` around the logo), which nests interactive content.
13. **Two HTML widgets carry the lightbox dependency.** `#5f2b778` injects the Fancybox stylesheet from `cdn.jsdelivr.net` (an external CDN, inside the hero visual container); `#2cbcfe0` — a direct child of `#b72e0d1`, rendered *after* `#e9fec8d` — is empty in the capture and held the Fancybox JS + `Fancybox.bind("[data-fancybox]")` init. Both are required for the video to open.
14. **`Schedule Meeting` has no `href`** (`role="button"` only) — it is inert without Popup Maker's JS. Its accessible name comes from the label text; no `aria-*` beyond `role`.
15. `Get Free Access` opens in a new tab (`target="_blank"`) with **no `rel="noopener"`**.
16. The `.shine` sweep on the primary CTA runs **infinitely**, not on hover — it is a persistent attention loop with no `prefers-reduced-motion` guard.
17. Colour `#D0FA93` (the pale lime inside the verified badge) is **not** in the stated brand palette — add it as a token.
18. Global helper classes present in this section's markup but defined elsewhere: `animated-slow`, `animated-fast`, `elementor-invisible`, `shine`, `whitespace--normal`, `popmake-4436`, `elementor-align-center`, `elementor-widget__width-initial`, `elementor-widget__width-inherit`, `e-con-full`, `--eael-wrapper-link-tag`.


### "Feel the difference" — Before vs After Picky Assist

**Purpose / role in the page:** Full-bleed green pain-vs-gain comparison band that contrasts life *before* Picky Assist (red crosses) with life *after* (green ticks), placed between the client-testimonial carousel and the "Sell more. Engage faster." block.

**Elementor container id(s):**
```
#5e0cb87   top-level section container (e-con-full e-flex e-parent, gradient bg)
├── #ff2e611   widget[elementskit-heading]  — section title + description
└── #0af2f46   row container (e-con-full e-flex e-child, flex-direction:row)
    ├── #e26a68e   "Before" card (e-con-full e-flex e-child)
    │   ├── #8e49922  widget[heading]    "Before Picky Assist"
    │   ├── #59b4aa4  widget[icon-list]  5 items, red cross SVGs
    │   └── #073afe9  widget[image]      Before-Picky-Assist1-optimized.png
    └── #df71edc   "After" card (e-con-full e-flex e-child)
        ├── #57e63cc  widget[heading]    "After Picky Assist"
        ├── #d1c420b  widget[icon-list]  5 items, green tick SVGs
        └── #5fc9e1b  widget[image]      after-Picky-Assist1-optimized.png
```
Next sibling (outside this section): `#c43a054` → `#b6decda` ("Sell more. Engage faster. …").

---

#### Layout

**Section `#5e0cb87`** — `e-con-full` (no boxed inner, so `--container-max-width:1140px` does **not** apply; content is edge-to-edge minus its own padding).

| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--display` | `flex` | — | — |
| `--flex-direction` | `column` | — | — |
| `--container-widget-width` | `100%` | — | — |
| `--container-widget-height` | `initial` | — | — |
| `--container-widget-flex-grow` | `0` | — | — |
| `--container-widget-align-self` | `initial` | — | — |
| `--flex-wrap-mobile` | `wrap` | — | — |
| padding | `50px 50px 70px 50px` (T/R/B/L = 50/50/70/50) | `30px 30px 40px 30px` | `40px 15px 40px 15px` |
| gap | not set → Elementor default `--gap: var(--widgets-spacing)` = **20px 20px** (kit 7 sets `.elementor-element{--widgets-spacing:20px 20px}`) | same | same |
| background | `background-color:transparent;` + `background-image:linear-gradient(180deg, #049907 0%, #5EC941 100%)` (deep green → leaf green, top-to-bottom) | same | same |
| border-radius / box-shadow / min-height | not set | — | — |

`data-settings="{"background_background":"gradient"}"`.

**Row `#0af2f46`** — one rule only, desktop, no responsive override:
```
--display:flex; --flex-direction:row;
--container-widget-width:initial; --container-widget-height:100%;
--container-widget-flex-grow:1; --container-widget-align-self:stretch;
--flex-wrap-mobile:wrap;
--padding: 0 0 0 0;
```
- No `--gap` set → 20px column gap (kit default).
- No `--width` on either child card → both inherit Elementor's `.e-con` default `--width:100%` with `flex-shrink:1`, so they render **50 / 50**.
- **Stacking:** there is no `--flex-direction:column` override at any breakpoint. The columns stay side-by-side on tablet (≤1024px). They only stack at ≤767px via Elementor's base rule `@media(max-width:767px){.e-con.e-flex{--width:100%;--flex-wrap:var(--flex-wrap-mobile)}}` combined with `--flex-wrap-mobile:wrap`.
- Cards stretch to equal height (default `align-items:stretch`; `--container-widget-align-self:stretch`, `--container-widget-height:100%` make the child widgets fill).

**Card `#e26a68e` (Before)** and **card `#df71edc` (After)** — identical geometry, different background:

| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--display` | `flex` (column, default) | — | — |
| `--border-radius` | `15px 15px 15px 15px` | — | — |
| padding | `40px 40px 40px 40px` | `25px 25px 25px 25px` | `25px 20px 20px 20px` (T 25 / R 20 / B 20 / L 20) |
| background | Before `#FAFEFF` · After `#FFFFFF` | same | same |
| gap between the 3 widgets | not set → 20px (kit default) | same | same |
| border / box-shadow / min-height / hover | **not set** | — | — |

`data-settings="{"background_background":"classic","animation":"none"}"` on both cards (animation explicitly disabled at card level; the animation lives on the row).

---

#### Content (verbatim)

**Section heading (`#ff2e611`, `<h2 class="ekit-heading--title elementskit-section-title">`, wrapper class `text_center`):**

> Feel the difference. Experience the results.

Raw markup (highlight words are double-wrapped spans):
```html
Feel the <span><span>difference</span></span>. Experience the <span><span>results</span></span>.
```

**Section description (`.ekit-heading__description > p`):**

> Every missed conversation is a missed opportunity - Stop losing them!

**Before column heading (`#8e49922`, `<h2 class="elementor-heading-title elementor-size-default">`):**

> Before Picky Assist

**Before column list (`#59b4aa4`) — 5 items, in order:**
1. Conversations are scattered across devices and people
2. Leads go cold due to inconsistent follow-ups
3. WhatsApp replies are manual and often delayed
4. Sales, support, and marketing teams lack visibility and coordination
5. Juggling between multiple tools to manage CRM, chats and automation separately

**Before image alt (`#073afe9`):** `Loss happened without WhatsApp automation`

**After column heading (`#57e63cc`, `<h2 class="elementor-heading-title elementor-size-default">`):**

> After Picky Assist

**After column list (`#d1c420b`) — 5 items, in order:**
1. Conversations are centralized and organized for collaboration.
2. Smart automation keeps follow-ups on autopilot and closes more deals
3. WhatsApp messages are answered instantly - even during off-hours, ensuring the best customer satisfaction.
4. All teams collaborate on one shared platform with clear assignments and notes
5. CRM, WhatsApp, and workflows come together in one unified, easy-to-use platform to save time. ← *(source has a trailing space before `</span>`)*

**After image alt (`#5fc9e1b`):** `Success once after automating with Picky Assist`

Copy quirks to preserve: hyphen-minus `-` used as a dash in "opportunity - Stop", "instantly - even during off-hours"; only items After-1, After-3, After-5 end with a full stop; all Before items are unpunctuated.

---

#### Components / cards

**Count: exactly 2 comparison cards.** No repeated tiles, no slider, no toggle.

| | Card 1 — "Before" `#e26a68e` | Card 2 — "After" `#df71edc` |
|---|---|---|
| Background | `#FAFEFF` (near-white, faint blue cast) | `#FFFFFF` |
| Radius | 15px all corners | 15px all corners |
| Border | none | none |
| Shadow | none | none |
| Padding | 40px → 25px (≤1024) → 25/20/20/20 (≤767) | identical |
| Hover / transform | **none** (only the icon `fill`/`color` 0.3s transitions declared by Elementor's icon-list defaults, no colour change is actually defined) | identical |
| Widget stack | H2 → icon-list → image (20px gap) | H2 → icon-list → image (20px gap) |
| Heading | "Before Picky Assist" — 46px/500 `#0A3D2A`, widget-container `margin:0 0 10px 0` | "After Picky Assist" — same 46px/500 `#0A3D2A`, `margin:0 0 10px 0` |
| List icon | red circled cross SVG, `fill="#FF3737"` | green circled tick SVG, `fill="#8DE112"` |
| List text colour | `#464646` | `#464646` (identical — **the red/green coding lives only in the icons, not the text**) |
| Icon vertical align | `--icon-vertical-align:center;` `--icon-vertical-offset:0px` | `--icon-vertical-align:flex-start;` `--icon-vertical-offset:3px` |
| Trailing image | `Before-Picky-Assist1-optimized.png`, 1133×475, `width:100%` | `after-Picky-Assist1-optimized.png`, 1133×475, `width:100%` |
| Link | none — no card is clickable | none |

**Icon-list box model (identical CSS for both `#59b4aa4` and `#d1c420b`, except the two vertical-align vars above):**
```
--e-icon-list-icon-size: 26px;                     /* ≤1024px: 20px */
--e-icon-list-icon-align: left;
--e-icon-list-icon-margin: 0 calc(var(--e-icon-list-icon-size,1em) * 0.25) 0 0;   /* 6.5px gap desktop, 5px ≤1024 */
.elementor-icon-list-icon { padding-inline-end: 0px; }
li:not(:last-child)  { padding-block-end: calc(15px/2); }   /* 7.5px */
li:not(:first-child) { margin-block-start: calc(15px/2); }  /* 7.5px  → 15px between items */
.elementor-icon-list-icon i  { transition: color 0.3s; }
.elementor-icon-list-icon svg{ transition: fill 0.3s; }
.elementor-icon-list-text    { color:#464646; transition: color 0.3s; }
```
Widget classes: `elementor-icon-list--layout-traditional elementor-list-item-link-full_width` (vertical list; no inline layout, no dividers).

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover/active/focus | Animation/transition |
|---|---|---|---|---|---|
| — | — | — | — | — | — |

**There are no buttons, links, tabs, accordions, carousels, popups, counters, marquees or video embeds in this section.** Nothing in it is clickable; the images are plain `<img>` (no lightbox, no `data-elementor-open-lightbox`).

**Slider / toggle interaction:** none. This is a static two-column comparison, *not* an image-comparison slider or before/after toggle. Do not build a drag handle.

**Scroll (entrance) animations — the only interactivity:**

| Element | Elementor setting | Classes in DOM |
|---|---|---|
| `#ff2e611` (section heading) | `{"_animation":"fadeIn"}` | `animated-slow elementor-invisible` |
| `#0af2f46` (the whole two-card row) | `{"animation":"fadeInUp","animation_delay":200}` | `animated-slow elementor-invisible` |
| `#e26a68e`, `#df71edc` (cards) | `{"animation":"none"}` | `animated-slow` (no `elementor-invisible`) |

`animated-slow` = Elementor's slow speed (`animation-duration:2s`); `elementor-invisible` holds `opacity:0` until the element enters the viewport, then Elementor swaps in `animated fadeIn` / `animated fadeInUp` with a 200 ms delay on the row. Both cards animate together as one block — they are **not** staggered.

Sticky behaviour, z-index, motion effects: none set.

---

#### Typography

| Role | Element | Font-family | Size (desktop / ≤1024 / ≤767) | Weight | Line-height | Letter-spacing | Colour | Transform / align |
|---|---|---|---|---|---|---|---|---|
| Section H2 | `#ff2e611 .elementskit-section-title` | `"Helvetica Neue", Sans-serif` | 56px / 33px / 33px (inherits tablet) | 400 | not set | not set | `#FFFFFF` | none; centred via `text_center` wrapper class; `margin:0` |
| Section H2 highlight spans ("difference", "results") | `.elementskit-section-title > span`, `span:last-child` | `"Helvetica Neue", Sans-serif` | inherits | **500** | not set | not set | `#FFFFFF` (same as base — highlight reads as a weight change only) | — |
| Section H2 highlight **on hover** | `.elementskit-section-title:hover > span` | — | — | — | — | — | `#000000` | Hovering the headline turns the two highlighted words black on the green gradient |
| Section description | `#ff2e611 .elementskit-section-title-wraper p` | `"Helvetica Neue", Sans-serif` | 22px / 16px / 16px | 400 | not set | not set | `#FFFFFF` | centred |
| Card H2 (both) | `#8e49922` / `#57e63cc` `.elementor-heading-title` | `"Helvetica Neue", Sans-serif` | 46px / 28px / 28px | 500 | not set | not set | `#0A3D2A` (deep forest green) | none, left-aligned |
| List item text (both) | `#59b4aa4` / `#d1c420b` `.elementor-icon-list-item > .elementor-icon-list-text` | `"Helvetica Neue", Sans-serif` | 18px / 16px / 16px | 500 | not set | not set | `#464646` | none, left-aligned |

Widget-container margins: `#ff2e611 > .elementor-widget-container{margin:0 0 15px 0}`; `#8e49922`/`#57e63cc` `> .elementor-widget-container{margin:0 0 10px 0}`.

Global fallbacks that are **overridden** here: kit 7 defaults `.elementor-widget-heading .elementor-heading-title{font-family:var(--e-global-typography-primary-font-family) /*Inter Tight*/; font-weight:600; color:var(--e-global-color-primary) /*#78CA0D*/}` and `.elementor-widget-icon-list .elementor-icon-list-item>.elementor-icon-list-text{font-family:Inter Tight; font-weight:400}` / `.elementor-icon-list-text{color:var(--e-global-color-secondary)}`.

---

#### Iconography & media

**Icons — inline SVG, hand-pasted into the icon-list (not an icon font, not Font Awesome).** Both are `width="26" height="27" viewBox="0 0 26 27" fill="none"`, rendered at `--e-icon-list-icon-size` (26px desktop, 20px ≤1024px).

*Before — circled cross, `fill="#FF3737"` on both paths (a ring + an X, two paths):*
```html
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="27" viewBox="0 0 26 27" fill="none">
  <path d="M13 0.634766C5.85 0.634766 0 6.48477 0 13.6348C0 20.7848 5.85 26.6348 13 26.6348C20.15 26.6348 26 20.7848 26 13.6348C26 6.48477 20.15 0.634766 13 0.634766ZM13 24.0348C7.28 24.0348 2.6 19.3548 2.6 13.6348C2.6 7.91477 7.28 3.23477 13 3.23477C18.72 3.23477 23.4 7.91477 23.4 13.6348C23.4 19.3548 18.72 24.0348 13 24.0348Z" fill="#FF3737"></path>
  <path d="M16.38 8.43481L13 11.8148L9.62 8.43481L7.8 10.2548L11.18 13.6348L7.8 17.0148L9.62 18.8348L13 15.4548L16.38 18.8348L18.2 17.0148L14.82 13.6348L18.2 10.2548L16.38 8.43481Z" fill="#FF3737"></path>
</svg>
```

*After — open circle with an oversized tick breaking out of the ring, `fill="#8DE112"` on both paths:*
```html
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="27" viewBox="0 0 26 27" fill="none">
  <path d="M12.6713 26.1851C5.68379 26.1851 0 20.5004 0 13.5138C0 6.52724 5.68379 0.842529 12.6713 0.842529C14.9909 0.842529 17.2594 1.47581 19.2316 2.67274L17.7886 5.05267C16.2509 4.12039 14.4801 3.62639 12.6713 3.62639C7.21871 3.62639 2.78386 8.06124 2.78386 13.5138C2.78386 18.9664 7.21964 23.4012 12.6713 23.4012C18.122 23.4012 22.5569 18.9664 22.5569 13.5138C22.5569 12.7635 22.4724 12.016 22.3061 11.2908L25.0204 10.6705C25.2321 11.5991 25.3398 12.5565 25.3398 13.5147C25.3407 20.5004 19.6569 26.1851 12.6713 26.1851Z" fill="#8DE112"></path>
  <path d="M11.3553 19.1205L5.57867 13.329L7.5491 11.3641L11.3572 15.1815L24.0312 2.50928L25.9998 4.47785L11.3553 19.1205Z" fill="#8DE112"></path>
</svg>
```

Each icon is repeated 5× per column (10 SVG instances total, inlined verbatim — no `<use>`/sprite).

**Images**

| Widget | src | Intrinsic | CSS | Attributes |
|---|---|---|---|---|
| `#073afe9` | `https://pickyassist.com/wp-content/uploads/2025/11/Before-Picky-Assist1-optimized.png` | 1133 × 475 (≈2.385 : 1) | `img{width:100%}`; height auto; no radius, no object-fit, no shadow | `loading="lazy" decoding="async" class="attachment-full size-full wp-image-3590" alt="Loss happened without WhatsApp automation" sizes="auto, (max-width: 1133px) 100vw, 1133px"` |
| `#5fc9e1b` | `https://pickyassist.com/wp-content/uploads/2025/11/after-Picky-Assist1-optimized.png` | 1133 × 475 (≈2.385 : 1) | `img{width:100%}`; height auto; no radius, no object-fit, no shadow | `loading="lazy" decoding="async" class="attachment-full size-full wp-image-3648" alt="Success once after automating with Picky Assist" sizes="auto, (max-width: 1133px) 100vw, 1133px"` |

srcset (both, same pattern): `…-optimized.png 1133w, …-300x126-optimized.png 300w, …-1024x429-optimized.png 1024w, …-768x322-optimized.png 768w`.

No background images, no decorative shapes, no SVG dividers on the section.

---

#### Notes for rebuild

1. **Font deviation — this whole section is `"Helvetica Neue", Sans-serif`, not the site's Inter Tight.** Section H2, description, both card H2s and all 10 list items specify Helvetica Neue explicitly, overriding kit 7's Inter Tight globals. Helvetica Neue is not web-loaded, so on Windows/Android it silently falls back to the generic `Sans-serif`. Reproduce the declaration literally if you're matching the live site pixel-for-pixel; flag it as a likely bug if you're cleaning up.
2. **Colour values differ from the documented brand palette.** Gradient uses `#049907 → #5EC941` (neither is `#7ECB2A`); the cross icon is `#FF3737` (not `#EC3B3B`); the tick icon is `#8DE112` (not `#7ECB2A`); the "Before" card is `#FAFEFF` (a blue-white, not one of the mint tints). Use the literal hexes.
3. **Icon colours are hard-coded on the SVG `<path fill=…>` attributes**, so kit 7's `.elementor-widget-icon-list .elementor-icon-list-icon svg{fill:var(--e-global-color-primary)}` (#78CA0D) has no effect. If you convert these to CSS-driven icons you must set the colours per column yourself.
4. **The red/green semantics come from the icons only.** Both lists use the same `#464646` text and the same white-ish cards — there is no red tint, red border or strikethrough on the "Before" side.
5. **Asymmetry between the two lists (probably unintentional, but it is what ships):** Before aligns icons `center` with `0px` offset; After aligns icons `flex-start` with a `3px` offset. On wrapping multi-line items the After ticks sit at the first line, the Before crosses sit vertically centred.
6. **No stacking at tablet.** At 1024px the two 50% cards remain side by side with only 25px inner padding and a 20px gap — text gets tight. Stacking happens only below 768px, driven by Elementor's `--flex-wrap-mobile:wrap` + base `.e-con.e-flex{--width:100%}` mobile rule; there is no explicit `--flex-direction:column` override.
7. **Card widths are implicit.** Neither card declares `--width`; the 50/50 split relies on Elementor's `.e-con` default `--width:100%` plus `flex-shrink:1`. In a hand-rolled rebuild use `flex:1 1 0` on both cards and equal-height (`align-items:stretch`) so the images bottom-align.
8. **All spacing gaps are implicit 20px** (`.elementor-element{--widgets-spacing:20px 20px}` from kit 7, consumed as `--gap`). Nothing in this section overrides gap, so: 20px between headline block and the card row, 20px between the two cards, 20px between H2 / list / image inside each card.
9. **Section is `e-con-full`** — content is not capped at 1140px; on very wide screens the two cards keep growing. Only the 50px (desktop) / 30px / 15px side padding constrains it.
10. **Entrance animation is on the row wrapper**, not the cards (`fadeInUp`, delay 200 ms, `animated-slow` = 2s duration). Both cards therefore animate as a single unit while the heading does a plain `fadeIn`. `elementor-invisible` must be present pre-scroll (opacity 0) on `#ff2e611` and `#0af2f46`.
11. **Headline hover quirk:** `.elementskit-section-title:hover > span{color:#000000}` turns "difference" and "results" black when the cursor is anywhere over the H2 — a leftover from the ElementsKit highlight default (base state is `#FFFFFF`, identical to the rest of the headline, so the only visible highlight cue is weight 500 vs 400).
12. No `z-index`, no absolute positioning, no overlaps, no custom CSS classes, no `min-height`, no borders, no shadows anywhere in this section.


### Product pillars — WhatsApp automation / Conversational CRM / AI Mate

**Purpose / role in the page:** The three-product "zig-zag" block that follows the Before/After comparison — a centred manifesto headline ("Sell more. Engage faster. Convert better. Retain longer.") introducing three alternating media-plus-copy pillars, each selling one product line with a 5-chip feature strip and a dual CTA pair.

**Elementor container id(s):**

```
#c43a054   ── e-parent, section headline row
   └─ #b6decda   elementskit-heading  (H2 + description, width-initial 1000px)

#274a079   ── e-parent, PILLAR 1 row  (flex-direction: row)
   ├─ #094e46d   e-child  40%  media card — background VIDEO (WhatsApp-Automation.webm)
   └─ #83b1658   e-child  60%  copy panel (bg #E0EAFD)
        ├─ #cb637e1   elementskit-heading  (H2 "WhatsApp automation" + H3 + description)
        ├─ #069b81a   heading  "Included Features"
        ├─ #9c3b944   e-child  chip row
        │     ├─ #55c6340 Chatbots   ├─ #3f53b9c Broadcaster  ├─ #482df58 Teambox
        │     ├─ #e6e548c Catalogs   └─ #eef7fb2 Payments
        └─ #31d38d8   e-child  button row
              ├─ #88db54b  "Read More"        └─ #2c85601  "Get Free Access" (.shine)

#0a2e6ac   ── e-parent, PILLAR 2 wrapper (flex-direction: column)
   └─ #2824679   e-child  MINT PANEL (bg #EDFFF3, radius 15px, flex-direction: row-reverse)
        ├─ #6fdf7e3   e-child  40%  media card — background IMAGE (Conversational-CRM)
        └─ #e322e54   e-child  60%  copy panel (background "classic" but NO colour set → transparent)
             ├─ #746aa9f   elementskit-heading  (H2 "Conversational CRM" + H3 + description)
             ├─ #5b55f99   heading  "Included Features"
             ├─ #61d9ca9   e-child  chip row
             │     ├─ #3e64b20 Module Builder ├─ #ef96816 Workflow ├─ #4013ab2 Funnels
             │     ├─ #a6198a1 Mini App       └─ #46f2634 Connectors
             └─ #4bed2aa   e-child  button row
                   ├─ #1062515 "Read More"    └─ #dcb9abd "Get Free Access" (.shine)

#191753f   ── e-parent, PILLAR 3 row  (flex-direction: row)
   ├─ #b470b46   e-child  40%  media card — background VIDEO (AI-Mate.webm)
   └─ #0f96a54   e-child  60%  copy panel (bg #EFE0FD)
        ├─ #5ebf9bc   elementskit-heading  (H2 "AI Mate" + H3 + description)
        ├─ #c9b8653   heading  "Included Features"
        ├─ #300ecf4   e-child  chip row
        │     ├─ #ced56c6 Summarise Chats ├─ #b7f82e9 Generate Replies ├─ #5ef5a24 Improve Messages
        │     ├─ #0f13b1c Analyse Sentiments └─ #5a7dc41 Translate
        └─ #59b48ef   e-child  button row
              ├─ #b3a8a51 "Read More"     └─ #877fdf7 "Get Free Access" (.shine)
```

Note the **structural asymmetry**: pillars 1 and 3 place the media card and copy panel as direct siblings of the `e-parent` row (each carrying its own background), while pillar 2 inserts an **extra wrapper** `#2824679` that carries a single shared mint background behind both halves.

---

#### Layout

All four rows are `e-con-full` (`e-flex`) top-level `e-parent` containers — full-bleed, **not** constrained by the Kit's `--container-max-width` (1140px desktop / 1024px tablet / 767px mobile), which only applies to boxed containers' inner wrapper. Effective content width = viewport minus the row's own side padding. No section-level background is set on any of the four rows — they sit on the page/body background.

##### Headline row — `#c43a054`
| | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| display / direction | flex / column | inherit | inherit |
| padding (T R B L) | 50px 50px 30px 50px | 30px 30px 20px 30px | 30px 20px 20px 20px |
| `--flex-wrap-mobile` | wrap | — | — |
| background | not set | not set | not set |
| gap | not set (Kit default `--widgets-spacing: 20px 20px`) | — | — |

Child widget `#b6decda`: `width: var(--container-widget-width, 1000px)`, `max-width: 1000px`, `--container-widget-width: 1000px`, `--container-widget-flex-grow: 0`, `--align-self: center`; `> .elementor-widget-container { margin: 0 0 15px 0 }`. Text alignment class `text_center`.

##### Pillar 1 row — `#274a079`
| | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| flex-direction | **row** | **column-reverse** | column-reverse |
| padding (T R B L) | 0 50px 30px 50px | 0 30px 30px 30px | 0 15px 30px 15px |
| `--container-widget-height` | 100% | initial | initial |
| `--container-widget-flex-grow` | 1 | 0 | 0 |
| `--container-widget-align-self` | stretch | initial | initial |
| gap | not set (20px default) | not set | not set |
| background / radius / shadow | none | none | none |

`column-reverse` on tablet/mobile puts the **copy panel on top and the media card below**.

**#094e46d (media, 40%)** — `--width: 40%` @min-width 768px; `--width: 100%` @(max-1024 & min-768); no width var <768px (auto → full). `border: 1px solid #DADADA` (all sides), `--border-radius: 15px 15px 15px 15px`, `box-shadow: 8px 4px 80px 0 rgba(10, 61, 42, 0.1)` (i.e. `#0A3D2A` @10%; the raw CSS literally emits `rgba(9.999999999999998, 61, 42, 0.1)`), `background-color: #EBFFD5`. `--min-height: 400px` ≤1024px, `200px` ≤767px; **no min-height on desktop** (height comes from the flex row stretching to the copy panel).

**#83b1658 (copy, 60%)** — `--display: flex` (no `--flex-direction` set → Elementor default column). `--width: 60%` @min-768; `100%` @(max-1024 & min-768). `background-color: #E0EAFD` (pale blue). `--border-radius: 15px 15px 15px 15px`. Padding 30px all sides desktop + tablet; **25px 20px 25px 20px** ≤767px. No border, no shadow.

##### Pillar 2 row — `#0a2e6ac` › panel `#2824679`
`#0a2e6ac` (outer): flex **column**; padding 20px 50px 50px 50px desktop / 20px 30px 30px 30px ≤1024px / 15px all sides ≤767px. No background.

`#2824679` (mint panel): 
| | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| flex-direction | **row-reverse** | **column-reverse** | column-reverse |
| padding (T R B L) | 30px 30px 30px **0** | 30px 30px 30px 30px | 25px 20px 25px 20px |
| `--flex-wrap-mobile` | **wrap-reverse** | wrap | wrap |
| background-color | **#EDFFF3** | same | same |
| `--border-radius` | 15px 15px 15px 15px | same | same |

`row-reverse` + DOM order [media, copy] renders the **media card on the RIGHT** and the copy on the LEFT on desktop — the zig-zag flip vs pillars 1 and 3. `padding-left: 0` is intentional: the copy panel supplies its own 30px inset.

**#6fdf7e3 (media, 40%)** — same border/radius/shadow recipe as pillar 1 (`1px solid #DADADA`, radius 15px, `box-shadow: 8px 4px 80px 0 rgba(10,61,42,0.1)`), but **`background-color: #FFFFFF` + a background IMAGE** (see Iconography & media). `--min-height: 400px` ≤1024px, `200px` ≤767px.

**#e322e54 (copy, 60%)** — `--display: flex` (default column). Padding **30px all sides on desktop, 0 on ≤1024px** (the mint panel takes over). `--width: 60%` @min-768, `100%` @(max-1024 & min-768). `data-settings` declares `background_background: "classic"` but **no background colour/image rule is emitted → transparent**, so the mint `#EDFFF3` of `#2824679` shows through. No radius, no border, no shadow.

##### Pillar 3 row — `#191753f`
| | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| flex-direction | **row** | **column-reverse** | column-reverse |
| padding (T R B L) | 0 50px 30px 50px | **20px** 30px 30px 30px | 15px all sides |

(Note: the tablet padding-top is 20px here vs 0 on pillar 1 — inconsistent between the two.)

**#b470b46 (media, 40%)** — identical border/radius/shadow recipe; `background-color: #DBFFD5`; `--min-height: 400px` ≤1024px / `200px` ≤767px; width 40% @min-768, 100% @(max-1024 & min-768).

**#0f96a54 (copy, 60%)** — `background-color: #EFE0FD` (pale lavender), `--border-radius: 15px 15px 15px 15px`, padding 30px desktop+tablet / 25px 20px ≤767px, width 60% @min-768, 100% @(max-1024 & min-768).

##### Chip rows — `#9c3b944` / `#61d9ca9` / `#300ecf4` (identical CSS)
```
--display: flex;
--flex-direction: row;
--container-widget-width: calc( ( 1 - var(--container-widget-flex-grow) ) * 100% );  /* = 0 */
--container-widget-height: 100%;
--container-widget-flex-grow: 1;
--container-widget-align-self: stretch;
--flex-wrap-mobile: wrap;
--align-items: center;
--flex-wrap: wrap;
--padding: 0 0 0 0;
```
Because `--container-widget-flex-grow: 1`, each chip resolves to `width: 0; flex-grow: 1` → the five chips share the row **equally** (min-content floor stops them collapsing), and `align-self: stretch` overrides `align-items: center` so they are all the same height.
Gap: **desktop not set** (Kit default 20px) → **15px 15px @≤1024px** → **5px 5px @≤767px**.

##### Button rows — `#31d38d8` / `#4bed2aa` / `#59b48ef` (identical CSS)
Same flex recipe as the chip rows (`row`, wrap, align-items center, widget flex-grow 1, align-self stretch) plus `--margin-top: 10px; --margin-bottom/left/right: 0; --padding: 0`. Gap: not set desktop/tablet (20px default) → **10px 10px @≤767px**. With `flex-grow: 1` the two buttons split the row 50/50 and `elementor-align-center` centres each within its half.

**Breakpoints actually found in the CSS:** `@media(min-width:768px)`, `@media(max-width:1024px)`, `@media(max-width:1024px) and (min-width:768px)`, `@media(max-width:767px)` — i.e. Elementor defaults, with a dedicated 768–1024px band used to force the 40/60 split to 100/100.

---

#### Content (verbatim)

**Section headline (`#b6decda`, H2, `text_center`)** — the four bold words are wrapped in nested `<span><span>…</span></span>`:

> Sell **more.** Engage **faster.** Convert  **better.** Retain **longer.**

Raw markup (note the **double space** between "Convert" and its span):
```html
Sell <span><span>more.</span></span> Engage <span><span>faster.</span></span> Convert  <span><span>better.</span></span> Retain <span><span>longer.</span></span>
```

**Section description (`.ekit-heading__description > p`):**
> We simplify the entire customer journey, covering lead capture, deal closure, and repeat business, through smart automation and contextual data.

(rendered as `We <span style="font-weight: 400">simplify the entire … contextual data.</span>`)

---

##### Pillar 1 — `#cb637e1` (`text_left`)
- **H2:** `WhatsApp automation`
- **H3 (subtitle):** `Automate conversations. Engage faster. Sell smarter.`
- **Description (p):** `Streamline how you connect with leads and customers using Meta-approved WhatsApp automation. Be it welcome messages, order received notifications, payment reminders, or post-sale support, each touchpoint is executed instantly and intelligently`  ← *no terminal full stop*; the second sentence is wrapped in `<span style="font-weight: 400">`.
- **H3 (`#069b81a`):** `Included Features`
- **Chips:** `Chatbots` · `Broadcaster` · `Teambox` · `Catalogs` · `Payments`
- **Buttons:** `Read More` · `Get Free Access`

##### Pillar 2 — `#746aa9f` (`text_left`)
- **H2:** `Conversational CRM`
- **H3 (subtitle):** `From first message to closed deal - All in One Inbox`  ← plain hyphen-minus, not an en dash
- **Description (p):** `Tired of juggling multiple tools? Manage leads, follow-ups, tasks, and team conversations in one platform. Assign chats, automate workflows, set reminders, and get AI-driven suggestions to close more deals with less effort. Close faster with a CRM built for growing businesses from first message to final sale, all inside one inbox.`
- **H3 (`#5b55f99`):** `Included Features`
- **Chips:** `Module Builder` · `Workflow` · `Funnels` · `Mini App` · `Connectors`
- **Buttons:** `Read More` · `Get Free Access`

##### Pillar 3 — `#5ebf9bc` (`text_left`)
- **H2:** `AI Mate`
- **H3 (subtitle):** `Boost your team productivity 10x with AI Mate`
- **Description (p):** `Simplify everyday tasks for business owners and their teams by leveraging the power of AI, deeply integrated across Picky Assist’s entire suite of products. Save time, reduce manual work, and empower your team to work smarter with AI seamlessly built into your CRM, chat, and automation tools.`  ← curly apostrophe U+2019 in "Assist’s"
- **H3 (`#c9b8653`):** `Included Features`
- **Chips:** `Summarise Chats` · `Generate Replies` · `Improve Messages` · `Analyse Sentiments` · `Translate`
- **Buttons:** `Read More` · `Get Free Access`

*No image `alt` text exists in this section — all three visuals are CSS backgrounds / background videos, and all fifteen chip icons are inline SVGs with no `<title>`/`aria-label`.*

---

#### Components / cards

##### A. Feature chips — 15 instances (5 per pillar), all CSS-identical
Verified byte-identical rule sets across all 15 element ids. Widget type `icon-box.default`, classes `elementor-position-right elementor-mobile-position-left elementor-view-default`.

**Anatomy** (`.elementor-icon-box-wrapper` → `.elementor-icon-box-icon` + `.elementor-icon-box-content` → `h3.elementor-icon-box-title > span`) — no description element.

**Box styling** (on `> .elementor-widget-container`):
```css
background-color: #FFFFFF;
padding: 6px 25px 2px 25px;          /* T R B L */
border-radius: 50px 50px 0px 50px;   /* TL TR BR BL — bottom-right corner is SQUARE */
```
```css
.elementor-icon-box-wrapper { align-items: center; text-align: center; }
--icon-box-icon-margin: 5px;
.elementor-icon-box-title { margin-block-end: 13px; color: #14140F; }
.elementor-icon { font-size: 24px; }                       /* 20px ≤1024px */
.elementor-view-default .elementor-icon { fill:#14140F; color:#14140F; border-color:#14140F; }
.elementor-view-stacked .elementor-icon { background-color:#14140F; }   /* unused — view is default */
.elementor-icon-box-title, .elementor-icon-box-title a {
  font-family:"Inter Tight", Sans-serif; font-size:18px; font-weight:500;  /* 16px ≤1024px */
}
```
- **No border, no box-shadow, no hover transform, no transition** is defined for the chips.
- `elementor-position-right` puts the icon **after** the label; `elementor-mobile-position-left` flips it **before** the label below 767px. (Positioning itself comes from Elementor's base widget CSS, not present in these dumps.)
- The `margin-block-end: 13px` on the title against only 2px bottom padding means the visible bottom whitespace is ~15px while the top is 6px — the chip is **optically bottom-heavy**; reproduce it literally.

**Chip roster:**

| # | Pillar | Label | Element id | Icon SVG box | Embedded raster | Pattern id |
|---|---|---|---|---|---|---|
| 1 | WhatsApp automation | Chatbots | `#55c6340` | 24×24, viewBox `0 0 24 24` | 128×128 PNG, `scale(0.0078125)` | `pattern0_503_696` |
| 2 | WhatsApp automation | Broadcaster | `#3f53b9c` | 24×24 | 128×128, `scale(0.0078125)` | `pattern0_503_699` |
| 3 | WhatsApp automation | Teambox | `#482df58` | 24×24 | 128×128, `scale(0.0078125)` | `pattern0_503_702` |
| 4 | WhatsApp automation | Catalogs | `#e6e548c` | 24×24 | 128×128, `scale(0.0078125)` | `pattern0_503_705` |
| 5 | WhatsApp automation | Payments | `#eef7fb2` | 24×24 | **32×32**, `scale(0.03125)` | `pattern0_503_709` |
| 6 | Conversational CRM | Module Builder | `#3e64b20` | **24×25**, viewBox `0 0 24 25`, `<rect y="0.5">` | 128×128, `scale(0.0078125)` | `pattern0_503_803` |
| 7 | Conversational CRM | Workflow | `#ef96816` | 24×25 | 64×64, `scale(0.015625)` | `pattern0_503_806` |
| 8 | Conversational CRM | Funnels | `#4013ab2` | 24×25 | 64×64, `scale(0.015625)` | `pattern0_503_809` |
| 9 | Conversational CRM | Mini App | `#a6198a1` | 24×25 | 32×32, `scale(0.03125)` | `pattern0_503_812` |
| 10 | Conversational CRM | Connectors | `#46f2634` | 24×25 | 128×128, `scale(0.0078125)` | `pattern0_503_816` |
| 11 | AI Mate | Summarise Chats | `#ced56c6` | 24×24 | 70×70, `scale(0.0142857)` | `pattern0_503_862` |
| 12 | AI Mate | Generate Replies | `#b7f82e9` | 24×24 | 70×70, `scale(0.0142857)` | `pattern0_503_865` |
| 13 | AI Mate | Improve Messages | `#5ef5a24` | **18×24**, viewBox `0 0 18 24` | **50×65**, `matrix(0.0205128 0 0 0.0153846 -0.0128205 0)` | `pattern0_503_868` |
| 14 | AI Mate | Analyse Sentiments | `#0f13b1c` | 24×24 | 70×70, `scale(0.0142857)` | `pattern0_503_872` |
| 15 | AI Mate | Translate | `#5a7dc41` | 24×24 | 70×70, `scale(0.0142857)` | `pattern0_503_875` |

##### B. Media cards — 3 instances, two treatments
| Pillar | Element | Type | Background | Border | Radius | Shadow |
|---|---|---|---|---|---|---|
| 1 · WhatsApp automation | `#094e46d` | **Hosted background video** | `#EBFFD5` + `WhatsApp-Automation.webm` | 1px solid `#DADADA` | 15px | `8px 4px 80px 0 rgba(10,61,42,.1)` |
| 2 · Conversational CRM | `#6fdf7e3` | **Background image** | `#FFFFFF` + `Conversational-CRM-1-optimized.png`, `no-repeat`, `background-size: 100% auto`; **≤767px swaps to** `Conversational-CRM-optimized.png` with `background-position: top center` | 1px solid `#DADADA` | 15px | same |
| 3 · AI Mate | `#b470b46` | **Hosted background video** | `#DBFFD5` + `AI-Mate.webm` | 1px solid `#DADADA` | 15px | same |

Video markup (identical in both):
```html
<div class="elementor-background-video-container" aria-hidden="true">
  <video class="elementor-background-video-hosted" autoplay muted playsinline loop></video>
</div>
```
`data-settings` on the container:
```json
{"background_background":"video",
 "background_video_link":"https://pickyassist.in/wp-content/uploads/2025/11/WhatsApp-Automation.webm",
 "background_play_on_mobile":"yes"}
```
```json
{"background_background":"video",
 "background_video_link":"https://pickyassist.in/wp-content/uploads/2025/11/AI-Mate.webm",
 "background_play_on_mobile":"yes"}
```
The `<video>` element ships with **no `src`** — Elementor's frontend JS injects it from `data-settings`. `object-fit: cover` comes from Elementor base CSS (not in these dumps). No poster, no controls, no start/end time set.

##### C. Copy panels — 3 instances
| Pillar | Element | Background | Radius | Padding (desktop / ≤1024 / ≤767) |
|---|---|---|---|---|
| 1 | `#83b1658` | `#E0EAFD` (pale blue) | 15px | 30px / 30px / 25px 20px |
| 2 | `#e322e54` | transparent — inherits `#EDFFF3` from `#2824679` | not set | 30px / **0** / 0 |
| 3 | `#0f96a54` | `#EFE0FD` (pale lavender) | 15px | 30px / 30px / 25px 20px |

> **Palette note:** `#E0EAFD` (blue) and `#EFE0FD` (lavender) are **outside** the documented brand palette; `#EBFFD5` and `#DBFFD5` are also not in it, and `#EDFFF3` **is** the documented mint tint. All five are hard-coded per element, not tokenised.

---

#### Buttons & interactive elements

All six links carry `target="_blank"` and classes `elementskit-btn  whitespace--normal` (note the double space) inside `.ekit-btn-wraper`; the widget wrapper adds `elementor-align-center`, and the CTA widget additionally adds `shine`.

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| **Read More** (`#88db54b`, `#1062515`, `#b3a8a51` — CSS byte-identical) | Secondary / outline (ghost) | P1 `/why-whatsapp-automation/` · P2 `/why-conversational-crm/` · P3 `/products/ai-mate/` | `background-color:#02010100` (transparent), `color:#0A3D2A`, `fill:#0A3D2A`, `border:1px solid #0A3D2A`, `border-radius:50px 50px 50px 50px`, `padding:7px 8px 7px 18px`, `font-family:"Inter Tight"`, `font-size:18px` (**16px ≤767px**), `font-weight:400`, letter-spacing not set; `.ekit-btn-wraper .elementskit-btn{justify-content:center}`. Icon: inline SVG **after** the label, `font-size:24px`, `margin-left:5px` (RTL: `margin-right:5px`) | `background-color:#FFFFFF`, `color:#7ECB2A`, `fill:#7ECB2A`, `border-color:#020101`. No `:focus` or `:active` rule. | No `transition` declared in the page CSS — any easing comes from ElementsKit's base button CSS (not captured) |
| **Get Free Access** (`#2c85601`, `#dcb9abd`, `#877fdf7` — CSS byte-identical) | Primary / filled | `https://app.pickyassist.com/signup/` (all three) | `background-color:#7ECB2A`, `color:#FFFFFF`, `fill:#FFFFFF`, `border:1px solid #7ECB2A`, `border-radius:50px 50px 50px 50px`, `padding:3.5px 6px 3.5px 15px`, `box-shadow:0px 0px 9px 0px rgba(0,0,0,0.32)`, `font-family:"Inter Tight"`, `font-size:18px` (**16px ≤1024px**), `font-weight:500`; `justify-content:center`. Icon: inline SVG **after** the label, `font-size:31px`, `margin-left:10px` (RTL: `margin-right:10px`) | `color:#ffffff; fill:#ffffff` — **a no-op**; background, border and shadow are unchanged on hover | **Perpetual "shine" sweep** (see below) |

**`.shine` sweep** (from `scope-_global.css`, applies to the three Get Free Access buttons):
```css
.shine a.elementskit-btn { position: relative; overflow: hidden; }
.shine a.elementskit-btn:before {
  content:''; position:absolute; top:0; left:-100%;
  width:60%; height:100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.6), transparent);
  transform: skewX(-25deg);
  animation: shine 1.5s linear infinite;
  opacity: 1; z-index: auto;
}
@keyframes shine { 0% { left: -100%; } 100% { left: 120%; } }
```
Runs **infinitely, not on hover**.

**Button icon SVGs (inline, hard-coded colours):**
- *Read More* — `24×24`, `viewBox 0 0 24 24`: `<rect width="24" height="24" rx="12" fill="#0A3D2A"/>` + arrow `<path d="M16 12.333H7M16 12.333C16 13.2115 12.875 15.6665 12.875 15.6665M16 12.333C16 11.4545 12.875 9 12.875 9" stroke="#F2F2F2" stroke-linecap="round" stroke-linejoin="round"/>` → dark-green circle, light-grey arrow.
- *Get Free Access* — `31×32`, `viewBox 0 0 31 32`: `<rect y="0.93396" width="31" height="31" rx="15.5" fill="#F2F2F2"/>` + arrow `<path d="M20.668 16.8641H9.04297 …" stroke="#0A3D2A" …/>` → light-grey circle, dark-green arrow. The `y="0.93396"` offset means the circle sits ~1px low inside its box.

**Scroll animations** (Elementor `elementor-invisible` → `animated` on intersection):

| Container | Classes | `data-settings` |
|---|---|---|
| `#c43a054` | `e-con-full animated-slow e-flex elementor-invisible e-con e-parent` | `{"animation":"fadeInUp"}` — **no delay** |
| `#274a079` | `e-con-full animated-slow e-flex elementor-invisible e-con e-parent` | `{"animation":"fadeInUp","animation_delay":300}` |
| `#0a2e6ac` | same | `{"animation":"fadeInUp","animation_delay":300}` |
| `#191753f` | same | `{"animation":"fadeInUp","animation_delay":300}` |

`animated-slow` = Elementor's slow duration modifier (base CSS, not in these dumps). Note all three pillars use the **same** 300ms delay — they are **not** staggered relative to each other; each fires when its own row enters the viewport.

**Not present in this section:** tabs, accordions, swipers/carousels, popups/modals, sticky behaviour, counters, marquees, video lightboxes. Despite the slice filename `09-feature-tabs.txt`, there is **no tab component** — the three pillars are three independent always-visible rows.

---

#### Typography

| Role | Element | Family | Size (desktop / tablet ≤1024 / mobile ≤767) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|---|
| Section headline H2 | `#b6decda .elementskit-section-title` | "Inter Tight", Sans-serif | 56px / 36px / 36px | 400 | not set | not set | `#14140F` | not set |
| Headline emphasis spans ("more." "faster." "better." "longer.") | `… .elementskit-section-title > span` and `span:last-child` | "Inter Tight", Sans-serif | inherits | **500** | not set | not set | `#14140F`; `#000000` on H2 `:hover` | not set |
| Section description | `#b6decda .elementskit-section-title-wraper p` | "Inter Tight", Sans-serif | 22px / 16px / 16px | 400 | not set | not set | `#4F4F4F` | not set |
| Pillar H2 title | `#cb637e1` / `#746aa9f` / `#5ebf9bc` `.elementskit-section-title` | "Inter Tight", Sans-serif | 46px / 32px / 32px | 400 | not set | not set | `#14140F` (`> span` would be `#000000` — no spans present) | not set |
| Pillar H3 subtitle | `… .elementskit-section-subtitle` | "Inter Tight", Sans-serif | 24px / 20px / 20px | 400 | not set | not set | `#0A3D2A` | not set |
| Pillar description | `… .elementskit-section-title-wraper p` | "Inter Tight", Sans-serif | 18px / 16px / 16px | 400 | not set | not set | `#4F4F4F` | not set |
| "Included Features" H3 | `#069b81a` / `#5b55f99` / `#c9b8653` `.elementor-heading-title` | **"Helvetica Neue", Sans-serif** | 24px / 20px / 20px | 400 | not set | not set | `#14140F` | not set |
| Chip label H3 | `.elementor-icon-box-title` (×15) | "Inter Tight", Sans-serif | 18px / 16px / 16px | 500 | not set | not set | `#14140F` | not set |
| Read More button | `.elementskit-btn` ×3 | "Inter Tight", Sans-serif | 18px / 18px / **16px** | 400 | not set | not set | `#0A3D2A` → `#7ECB2A` hover | not set |
| Get Free Access button | `.elementskit-btn` ×3 | "Inter Tight", Sans-serif | 18px / **16px** / 16px | 500 | not set | not set | `#FFFFFF` | not set |

Pillar H2 margin: `0 0 0 0`. Pillar H3 subtitle margin: `10px 0 0 0`. Headline widget container margin: `0 0 15px 0`.

**Global token mapping:** the section resolves nothing through `--e-global-color-*` — every colour is hard-coded. The typeface matches the Kit's `--e-global-typography-*-font-family: "Inter Tight"` but is written out literally as `"Inter Tight", Sans-serif` on every rule. Weight 500 on chips/CTA matches the Accent token weight; weight 400 on headings does **not** match the Primary token weight (600).

---

#### Iconography & media

**Icon set / source:** none of the fifteen chip icons is a real vector or an icon-font glyph. Each is an inline `<svg>` whose only content is `<rect fill="url(#pattern0_…)">` referencing a `<pattern>` that `<use>`s an `<image>` with a **base64 data-URI PNG** (Adobe Photoshop 21.2 export metadata; XMP block present in every payload). Sizes per the chip roster table above. They render at the icon-box `font-size` (24px desktop / 20px tablet) via Elementor's `.elementor-icon svg { width: 1em; … }`.

**Colours:** the CSS sets `fill: #14140F; color: #14140F; border-color: #14140F` on `.elementor-icon`, but this has **no visual effect** — the artwork is a raster `<image>`, so its colours are baked into the PNG.

**Button icons:** inline vector SVGs with hard-coded `fill`/`stroke` (`#0A3D2A`, `#F2F2F2`) — the buttons' `fill` and `fill:hover` declarations are likewise inert on them.

**Media assets** (all CSS backgrounds — no `<img>` tags, therefore **no `alt`, no `srcset`, no intrinsic dimensions available**):

| Asset | Used by | URL | Sizing |
|---|---|---|---|
| WhatsApp-Automation.webm | `#094e46d` | `https://pickyassist.in/wp-content/uploads/2025/11/WhatsApp-Automation.webm` | Elementor hosted background video, `autoplay muted playsinline loop`, plays on mobile |
| Conversational-CRM-1-optimized.png | `#6fdf7e3` (desktop + tablet) | `https://pickyassist.in/wp-content/uploads/2026/03/Conversational-CRM-1-optimized.png` | `background-repeat: no-repeat; background-size: 100% auto;` **background-position not set** → defaults to `0% 0%` (top-left) |
| Conversational-CRM-optimized.png | `#6fdf7e3` (≤767px only) | `https://pickyassist.in/wp-content/uploads/2026/03/Conversational-CRM-optimized.png` | `background-position: top center`; `background-size` inherits `100% auto` |
| AI-Mate.webm | `#b470b46` | `https://pickyassist.in/wp-content/uploads/2025/11/AI-Mate.webm` | as above |

All four live on the **`pickyassist.in`** domain, not `pickyassist.com` — cross-origin from the page host.

---

#### Notes for rebuild

1. **Zig-zag is achieved two different ways.** Pillars 1 and 3 use `flex-direction: row` with the media as the *first* DOM child (media left). Pillar 2 uses `flex-direction: row-reverse` with the media *still first* in the DOM (media right). Keeping the DOM order constant matters: on tablet/mobile all three switch to `column-reverse`, which uniformly puts the copy panel above the visual.
2. **Pillar 2 has one more nesting level than 1 and 3.** `#0a2e6ac` (plain column, no bg) → `#2824679` (mint `#EDFFF3`, radius 15px, row-reverse) → media + copy. Pillars 1 and 3 have no equivalent shared panel; their copy panels carry their own colour. If you flatten pillar 2 to match the others you lose the mint field behind the media card.
3. **`#2824679`'s `padding-left: 0`** is deliberate — the copy child supplies its own 30px. On ≤1024px this flips: the panel takes 30px all round and `#e322e54` drops to `0`. Reproduce both halves of that swap or you get doubled or missing insets.
4. **`#e322e54` declares `background_background: "classic"` with no colour** — an empty Elementor background. Treat it as transparent, not white.
5. **`--min-height` on the media cards only exists at ≤1024px (400px) and ≤767px (200px).** On desktop the card has no height of its own; it stretches to the copy panel via the flex row (`--container-widget-align-self: stretch`). A rebuild that hard-codes a desktop height will de-sync the two columns.
6. **Chip corner radius is asymmetric:** `50px 50px 0px 50px` — the **bottom-right** corner is square. Easy to miss; it is what gives the chips their "speech-bubble" read.
7. **Chip padding is vertically lopsided** (`6px` top / `2px` bottom) and the title carries `margin-block-end: 13px`, so the real optical bottom gap is ~15px. Copy the values literally rather than normalising to symmetric padding.
8. **Chips are equal-width, not content-width.** `--container-widget-width: calc((1 - 1) * 100%)` = `0` plus `flex-grow: 1` makes all five share the copy column evenly (floored by min-content). If you build them as `width: auto` pills the row will not match.
9. **"Included Features" uses `"Helvetica Neue", Sans-serif`** — the only non-Inter-Tight type role in the section. Almost certainly an authoring slip, but it is what ships; on most Windows/Android clients it falls back to a generic sans, so the heading renders in a different face than everything around it.
10. **The `.shine` sweep runs forever, not on hover** (`animation: shine 1.5s linear infinite` on a `::before` overlay inside `overflow: hidden`). It needs `position: relative` on the anchor. It applies only to the three `Get Free Access` widgets, which carry the extra `shine` class on the widget wrapper.
11. **Hover styling is asymmetric between the two CTAs.** Read More has a real hover state (transparent → white fill, ink border `#020101`, lime `#7ECB2A` text). Get Free Access's hover rule sets `color`/`fill` to the same white it already has — effectively **no hover feedback**. No `:focus` or `:active` styles exist for either; add them for accessibility.
12. **Inline SVG colours are hard-coded**, so the CSS `fill` / `fill:hover` on both buttons and all chips is inert. To make Read More's arrow turn lime on hover you must swap the SVG's `stroke`/`fill` attributes for `currentColor`.
13. **All fifteen chip "icons" are base64 PNGs wrapped in SVG patterns**, ~2–8 KB each, inlined into the HTML. Fifteen of them is a meaningful payload; replacing them with true vectors or a sprite is the single biggest cleanup available here.
14. **The `Improve Messages` icon is the only non-square one** (SVG `18×24`, viewBox `0 0 18 24`, raster `50×65`, positioned with a `matrix()` that includes a `-0.0128205` x-offset). Elementor's `.elementor-icon svg` sizing will not preserve its 3:4 ratio the way it does for the 1:1 icons — check it visually.
15. **No `alt` text anywhere in the section.** All three product visuals are CSS backgrounds and the chip icons are decorative-by-accident, so this block contributes nothing to a screen reader beyond the headings, chip labels and link text. Background videos are correctly `aria-hidden="true"`, but the three product visuals should get real `<img alt>` or `role="img" aria-label` treatment in a rebuild.
16. **Media assets are on `pickyassist.in`, the page on `pickyassist.com`** — a second origin for two `.webm` files and two `.png` files. Budget for the extra DNS/TLS handshake or re-host.
17. **No `z-index`, no absolute positioning, no decorative shapes, no overlaps, no custom CSS classes** other than `shine` are used anywhere in this section. Everything is ordinary flex flow.
18. **No `line-height`, `letter-spacing`, `text-transform`, or `transition`** is declared on any element in this section — confirmed by exhaustive search of `kit7.css` and `scope-_global.css` for all 27 element ids. Whatever easing the buttons show comes from ElementsKit's base widget stylesheet, which is not present in the captured CSS.
19. **Kit-level `--container-max-width: 1140px` does not constrain these rows** — every container is `e-con-full`. The rows are full-bleed and their only horizontal limit is their own padding (50px → 30px → 15/20px). If you rebuild with a boxed 1140px shell the pillars will be visibly narrower than the original.
20. **Tablet padding-top differs between pillar 1 (`0`) and pillar 3 (`20px`)** on otherwise-identical rows — an authoring inconsistency. Decide whether to preserve or normalise it, but note it is not a rendering artefact.


### "Built for every team" — Sales / Marketing / Support / Operations

**Purpose / role in the page:** Persona-segmented proof block — four stacked, scroll-pinned cards (Sales, Marketing, Support, Operations) that each pair three feature→outcome chip pairs with a customer quote, a photo and a signup CTA.

**Elementor container id(s):**

```
#9534246                        top-level section container (e-con-full, e-parent, fadeInUp)
├── #f7bca32                    elementskit-heading  (section H2 + description)
├── #e13dd2a  .sticker  z-index:1   PANEL 1 — Sales
│   ├── #5d9169a                left column
│   │   ├── #c4e28d9            elementskit-heading  (H2 "Sales" + H3 subhead)
│   │   ├── #9c38ef7            elementskit-button   (.shine)
│   │   ├── #796b7bc            feature row 1  →  #243641f (chip) · #722e2ff (arrow) · #3acf4f6 (chip)
│   │   │                            headings #7c8327e / #a502f98 · image #3b0412d
│   │   ├── #446d442            feature row 2  →  #62bc263 · #7a8e5ec · #c394e87
│   │   │                            headings #7801bab / #e9edff5 · image #842a630
│   │   ├── #97815fd            feature row 3  →  #fbc3563 · #329d585 · #39f03d6
│   │   │                            headings #e57cf31 / #64f50dc · image #bbe0b8d
│   │   └── #9447fda            icon-box (testimonial card)
│   └── #176882c                right column → image #cba326d
├── #f68bf5a  .sticker  z-index:2   PANEL 2 — Marketing
│   ├── #a0a70f4 → #5e5a501, #3bea97d,
│   │      rows #6f68f42 (#cc0b870 · #b9378df · #f1f0e65 | #8831b45 / #8377942 | img #60b8daa)
│   │           #1eb6662 (#db20e29 · #cda19c8 · #8bcb1d7 | #55e5112 / #e3cd832 | img #fc04c0c)
│   │           #c5cbbf5 (#7ae978b · #1693857 · #96a267f | #d65b2ed / #88a04ec | img #7c44397)
│   │      icon-box #2ce6b28
│   └── #52f1a56 → image #cefa2d6
├── #2f8c5fe  .sticker  z-index:3   PANEL 3 — Support
│   ├── #2c9e60c → #dd126db, #e43d944,
│   │      rows #800f98f (#137a0f6 · #00c0060 · #4515d86 | #13ffdb0 / #6069a8a | img #705424c)
│   │           #6a4d46b (#e16587b · #62beb1c · #9a7b67e | #628475d / #6cb481f | img #0fd1e41)
│   │           #7ce8591 (#4ce422b · #d1b910a · #b43cfe4 | #cc233ff / #e7be1e2 | img #4443bab)
│   │      icon-box #bc4d7f1
│   └── #8ddccbc → image #7bd9029
└── #7569ce7  .sticker  z-index:4   PANEL 4 — Operations
    ├── #7a43cd7 → #ee033bc, #ecdba4b,
    │      row #8bec6bd (#0b3c66e · #87e7ab7 · #721e24b[column: #94b36b9 + #dcbe8a8])
    │                    headings #363d656 / #8e56518 + #9b263c6 · img #da72c8d
    │      row #ac5500d (#4fe2c95 · #42a6f98 · #64f2039 | #cd4dba5 / #9bc5ac2 | img #ee97dcc)
    │      row #94cf20d (#711bfcf · #d8149bd · #102eeb5 | #44c1a14 / #d9f2455 | img #61c385f)
    │      icon-box #cecd0e0
    └── #20530a6 → image #05c1d5d

#a95fe64  (separate e-parent, e-con-boxed)  →  #20d23ce  HTML widget — renders EMPTY in the
          captured DOM (its <script>/<style> payload was stripped by the capture). Immediately
          follows the section; almost certainly the helper for the sticky-stack behaviour.
```

---

#### Layout

**Section wrapper `#9534246`** (`e-con-full`, full-bleed, no inner boxed wrapper)

| property | desktop (>1024) | tablet (≤1024) | mobile (≤767) |
|---|---|---|---|
| `--display` | flex | — | — |
| `--flex-direction` | column | — | — |
| `--padding` | 50px 50px 50px 50px | 30px 30px 30px 30px | 20px 15px 20px 15px |
| `--gap` | not set → **20px** (kit `--widgets-spacing:20px 20px`) | — | — |
| `--flex-wrap-mobile` | wrap | — | — |
| max-width | none (`e-con-full`; kit `--container-max-width` 1140 / 1024 / 767 applies only to boxed containers) | | |
| background | not set (transparent) | | |

**Section heading widget `#f7bca32`** — `elementor-widget__width-initial`: `width:var(--container-widget-width,1000px); max-width:1000px; --container-widget-width:1000px; --container-widget-flex-grow:0; --align-self:center`. Inner `> .elementor-widget-container { margin:0 0 15px 0 }` plus the kit's `.elementor-widget:not(:last-child){margin-block-end:20px}`. Alignment class `text_center`, no tablet/mobile alignment override (`ekit_heading_tablet-`, `ekit_heading_mobile-` are empty).

**Each panel `#e13dd2a` / `#f68bf5a` / `#2f8c5fe` / `#7569ce7`** — identical box, only `--z-index` differs (1, 2, 3, 4 in DOM order):

| property | desktop | tablet (≤1024) | mobile (≤767) |
|---|---|---|---|
| `--display` | flex | | |
| `--flex-direction` | **row** | **column** | column |
| `--align-items` | `flex-end` (columns bottom-aligned — the photo bleeds to the card's bottom edge) | | |
| `--gap` | not set → 20px | | |
| border | `1px solid #00000029` (black @ 16% α) all sides | | |
| `--border-radius` | `15px 15px 15px 15px` | | |
| `--margin` | `0 0 30px 0` | | |
| `--padding` | `50px 30px 0 30px` (bottom 0) | | panel 1: `30px 20px 0 20px`; panels 2–4: `25px 20px 0 20px` |
| background | `background-color:transparent; background-image:linear-gradient(-80deg, #D4FFEA 0%, #FFFFFF 100%)` (mint→white diagonal) | | |
| `--z-index` | 1 / 2 / 3 / 4 | | |
| box-shadow | not set | | |
| min-height | not set | | |
| `--container-widget-*` | width `calc((1 - var(--container-widget-flex-grow)) * 100%)`, height 100%, flex-grow 1, align-self stretch | width 100%, height initial, flex-grow 0, align-self initial | |

**Sticky-stack behaviour** (custom class `.sticker`, from the theme's global custom CSS):

```css
.sticker { position: sticky; top: 0px; }                                  /* base   */
@media only screen and (min-width:768px) and (max-width:1010px)
      { .sticker { position: relative; top: 0px; } }                      /* tablet */
@media (max-width:767px)
      { .sticker { position: relative; top: 0px; } }                      /* mobile */
```
So the cards pin to the viewport top and overlap in ascending z-index only at **≥1011px**; between 768–1010px and ≤767px they are ordinary relative blocks.

**Left column `#5d9169a` / `#a0a70f4` / `#2c9e60c` / `#7a43cd7`** — `--display:flex`, `--gap:0px 0px` (row-gap 0, column-gap 0), direction not set → column default. Width not set → Elementor child-container default (`--width:100%`, shrinks) → roughly a 50/50 split against the image column at desktop. Mobile ≤767: `--padding:0 0 0 0`.

**Right column `#176882c` / `#52f1a56` / `#8ddccbc` / `#20530a6`** — `--display:flex`, `--padding:0 0 0 0`. No width, no background, no radius.

**Feature rows** (`#796b7bc`, `#446d442`, `#97815fd`, `#6f68f42`, `#1eb6662`, `#c5cbbf5`, `#800f98f`, `#6a4d46b`, `#7ce8591`, `#8bec6bd`, `#ac5500d`, `#94cf20d`) — all identical:

```
--display:flex; --flex-direction:row; --align-items:center;
--gap:5px 5px (row-gap 5px, column-gap 5px);
--padding:0 0 0 0;
--margin-top: 35px   (first row of each panel)
--margin-top: 15px   (rows 2 and 3)
--margin: 0 right/bottom/left
--flex-wrap-mobile:wrap;  --container-widget-* : width calc((1 - flex-grow)*100%), height 100%, flex-grow 1, align-self stretch
```
No responsive override — rows stay `row` at every breakpoint (children fall to `--width:auto`/100% below 768px because the 45% / 10% widths are wrapped in `@media(min-width:768px)`).

**Column widths inside a row** (all set inside `@media(min-width:768px)` only): left chip **45%**, arrow slot **10%**, right chip **45%**. Operations' `#721e24b` (the stacked pair wrapper) is also 45%, is `--flex-direction:column`, `--padding:0`, `--gap` not set → 20px; its two children `#94b36b9` and `#dcbe8a8` are `--width:100%`.

**Trailing container `#a95fe64`** — `--display:flex`, `e-con-boxed` (so an `.e-con-inner` wrapper capped at `--container-max-width` 1140 / 1024 / 767). No padding, background or border set. Contains only the empty HTML widget `#20d23ce` (no CSS rules).

---

#### Content (verbatim)

**Section header**

- H2 (`#f7bca32`, raw markup): `Built for <span><span>every team</span></span> that drives <span><span>growth</span></span>` → renders as **Built for every team that drives growth**
- Description paragraph: `Let it be sales, support or marketing. See how each team wins more with Picky Assist.`

**Panel 1 — Sales (`#e13dd2a`)**

- H2: `Sales`
- H3 subhead: `Sell smarter. Follow up faster. Close more deals`
- Button: `Get Free Access`
- Row 1 left chip: `Instant WhatsApp replies <strong>+</strong> smart follow-up automation` (the `+` is bold)
- Row 1 right chip: `Boost lead conversion by up to 20%`
- Row 2 left chip: `Track lead stages, activities & deal status in real time`
- Row 2 right chip: `Shorten sales cycles and reduce drop-offs`
- Row 3 left chip: `Assign leads, set reminders & collaborate in a shared inbox`
- Row 3 right chip: `Improve team response time and accountability by 30%`
- Quote (H3): `“Our follow-up process is now fully automated—sales productivity is up by 35%.”`
- Attribution: `— Sales Head, Nexoma ERP Solutions`
- Photo alt: `Sales team with Picky Assist`
- Arrow images alt: `""` (empty, decorative) ×3

**Panel 2 — Marketing (`#f68bf5a`)**

- H2: `Marketing`
- H3 subhead: `Acquire smarter. Spend better. Optimize what converts.`
- Button: `Get Free Access`
- Row 1 left chip: `Instant lead capture and CRM-based team distribution`
- Row 1 right chip: `Reduce manual lead handling and improve speed-to-response`
- Row 2 left chip: `Bulk WhatsApp campaigns with behavior-based targeting`
- Row 2 right chip: `Increase campaign reach and lead qualification efficiency`
- Row 3 left chip: `Meta ROI Tracker shows which ads lead to real conversions`
- Row 3 right chip: `Optimize budget based on what actually performs inside your funnel`
- Quote (H3): `“Thanks to Picky Assist’s ROI insights, we now know exactly which ads bring real conversions, and where to scale our marketing budget.”`
- Attribution: `— Digital Marketing Manager, Trecor Homes`
- Photo alt: `Marketing Team with Picky Assist`
- Arrow images alt: `""` ×3

**Panel 3 — Support (`#2f8c5fe`)**

- H2: `Support`
- H3 subhead: `Resolve faster. Delight customers. Reduce support workload.`
- Button: `Get Free Access`
- Row 1 left chip: `AI-powered chatbots for 24/7 instant answers`
- Row 1 right chip: `Resolve up to 60% of common queries without agent involvement`
- Row 2 left chip: `Lower support call volume with smart automation`
- Row 2 right chip: `Cut repetitive call traffic and reduce operational overhead`
- Row 3 left chip: `Deliver faster, more satisfying support experiences`
- Row 3 right chip: `Boost loyalty and repeat business through better engagement`
- Quote (H3): `“Picky Assist helped us automate most support queries, reduce calls, and give our customers faster service they actually appreciate.”`
- Attribution: `— Sales Head, Nexoma ERP Solutions`  ← **identical to Panel 1's attribution (live-content duplication, verbatim)**
- Photo alt: `Support team with Picky Assist`
- Arrow images alt: `""` ×3

**Panel 4 — Operations (`#7569ce7`)**

- H2: `Operations`
- H3 subhead: `Reduce manual work. Improve cash flow. Hire smarter.`
- Button: `Get Free Access`
- Row 1 left chip: `AI-powered shortlisting + WhatsApp job applications`
- Row 1 right chip **A** (stacked, upper): `Reduce manual screening time by`
- Row 1 right chip **B** (stacked, lower): `and accelerate hiring cycles by`
- Row 2 left chip: `Automated WhatsApp reminders with built-in payment links`
- Row 2 right chip: `Recover 30% more payments on time and reduce overdue invoices`
- Row 3 left chip: `CRM + billing software integration for collections`
- Row 3 right chip: `Cut 40% of manual follow-ups and improve cash flow visibility`
- Quote (H3): `“We automated job applications and billing follow-ups—our HR and finance teams now work faster with less back-and-forth.”`
- Attribution: `— Operations Manager, ClariPay Solutions`
- Photo alt: `Operations team with Picky Assist`
- Arrow images alt: `""` ×3

> Both Operations row-1 metric chips end mid-sentence in the shipped HTML — the percentage figures that would follow "…screening time by" and "…hiring cycles by" are absent from the DOM. Reproduced verbatim above; flag for the copy owner.

No eyebrow/badge/counter/stat-widget copy exists in this section.

---

#### Components / cards

##### A. Team panel — **4 instances**

| # | id | Team | z-index | Photo id | Right-chip padding variant |
|---|---|---|---|---|---|
| 1 | `#e13dd2a` | Sales | 1 | `#cba326d` | `20px 55px 20px 20px` |
| 2 | `#f68bf5a` | Marketing | 2 | `#cefa2d6` | `20px 17px 20px 17px` |
| 3 | `#2f8c5fe` | Support | 3 | `#7bd9029` | `20px 35px 20px 17px` |
| 4 | `#7569ce7` | Operations | 4 | `#05c1d5d` | `20px 35px 20px 17px` (left chips get `20px 44px`) |

Anatomy (identical for all four): left column = H2 team name → H3 subhead → green pill CTA → 3 feature rows → quote card; right column = a single bottom-aligned photograph. Box styling as tabulated in **Layout** (1px `#00000029` border, 15px radius, `linear-gradient(-80deg,#D4FFEA,#FFFFFF)`, 50/30/0/30 padding, 30px bottom margin, no shadow, no hover transform).

##### B. Feature / outcome chip — **25 instances** (12 "feature" + 13 "outcome")

Base box, shared by every chip:

```css
--display: flex;
--border-radius: 15px 15px 15px 15px;
background-color: #FFFFFF;
box-shadow: 0px 0px 4.17px 0px rgba(0,0,0,0.1);
--padding-top: 20px;  --padding-bottom: 20px;
--width: 45%;                      /* @media(min-width:768px) only */
/* no border, no hover state */
```

Full instance list with per-instance horizontal padding:

| Panel | Row | Feature chip (left, wt 400) | pad L/R | Outcome chip (right, wt 500) | pad L/R |
|---|---|---|---|---|---|
| Sales | 1 | `#243641f` | 17 / 17 | `#3acf4f6` | 20 / 55 |
| Sales | 2 | `#62bc263` | 17 / 17 | `#c394e87` | 20 / 55 |
| Sales | 3 | `#fbc3563` | 17 / 17 | `#39f03d6` | 20 / 55 |
| Marketing | 1 | `#cc0b870` | 17 / 17 | `#f1f0e65` | 17 / 17 |
| Marketing | 2 | `#db20e29` | 17 / 17 | `#8bcb1d7` | 17 / 17 |
| Marketing | 3 | `#7ae978b` | 17 / 17 | `#96a267f` | 17 / 17 |
| Support | 1 | `#137a0f6` | 17 / 17 | `#4515d86` | 17 / 35 |
| Support | 2 | `#e16587b` | 17 / 17 | `#9a7b67e` | 17 / 35 |
| Support | 3 | `#4ce422b` | 17 / 17 | `#b43cfe4` | 17 / 35 |
| Operations | 1 | `#0b3c66e` | 44 / 44 | `#94b36b9` (100% w) | 17 / 35 |
| Operations | 1 | — | — | `#dcbe8a8` (100% w) | 17 / 35 |
| Operations | 2 | `#4fe2c95` | 44 / 44 | `#64f2039` | 17 / 35 |
| Operations | 3 | `#711bfcf` | 44 / 44 | `#102eeb5` | 17 / 35 |

##### C. Arrow connector — **12 instances**

`#3b0412d`, `#842a630`, `#bbe0b8d` (Sales) · `#60b8daa`, `#fc04c0c`, `#7c44397` (Marketing) · `#705424c`, `#0fd1e41`, `#4443bab` (Support) · `#da72c8d`, `#ee97dcc`, `#61c385f` (Operations).

Each sits in its own 10%-wide flex container (`#722e2ff`, `#7a8e5ec`, `#329d585`, `#b9378df`, `#cda19c8`, `#1693857`, `#00c0060`, `#62beb1c`, `#d1b910a`, `#87e7ab7`, `#42a6f98`, `#d8149bd` — all `--display:flex; --padding:0`). Every image widget carries **`elementor-hidden-mobile`** and has **no element CSS at all** → renders at its intrinsic 58×57.

##### D. Testimonial card (Elementor `icon-box`) — **4 instances**

`#9447fda` (Sales) · `#2ce6b28` (Marketing) · `#bc4d7f1` (Support) · `#cecd0e0` (Operations). All four share byte-identical CSS:

```css
> .elementor-widget-container {
  background-color: #FFFFFF;
  margin: 20px 0px 30px 0px;
  padding: 25px 25px 25px 25px;
  border: 1px solid #5EC941;
  border-radius: 15px 15px 15px 15px;
  box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.1);
}
.elementor-icon-box-wrapper { align-items: start; }
--icon-box-icon-margin: 15px;
.elementor-icon { font-size: 47px; }
```

Widget classes: `elementor-position-left elementor-view-default elementor-mobile-position-top` — decorative quote-mark glyph sits to the **left** of the text on desktop/tablet and moves **above** it on mobile; `elementor-view-default` means the icon has no framed/stacked background. No hover state.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Get Free Access` (`#9c38ef7`, Sales) | primary pill + trailing circular arrow icon | `https://app.pickyassist.com/signup/` — `target="_blank"`, class `elementskit-btn  whitespace--normal` | bg `#7ECB2A`; text `#FFFFFF`, `fill:#FFFFFF`; border `1px solid #7ECB2A`; radius `50px`; padding `3.5px 6px 3.5px 15px`; font `"Inter Tight"` 18px / 500 (**16px ≤1024px**); letter-spacing not set; wrapper `justify-content:flex-start` (widget class `elementor-align-left`); icon 31px, `margin-left:10px` (RTL: `margin-right:10px`) | `:hover { color:#ffffff; fill:#ffffff; }` — declared but visually identical to default; **no hover bg/border/transform declared**. `:focus` / `:active` not set | Widget class `.shine`: `a.elementskit-btn{position:relative;overflow:hidden}` and `a.elementskit-btn:before{content:'';position:absolute;top:0;left:-100%;width:60%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,0.6),transparent);transform:skewX(-25deg);animation:shine 1.5s linear infinite;opacity:1;z-index:auto}` with `@keyframes shine{0%{left:-100%}100%{left:120%}}` — a perpetual diagonal light sweep |
| `Get Free Access` (`#3bea97d`, Marketing) | same | same | identical rule set | identical | identical `.shine` |
| `Get Free Access` (`#e43d944`, Support) | same | same | identical rule set | identical | identical `.shine` |
| `Get Free Access` (`#ecdba4b`, Operations) | same | same | identical rule set | identical | identical `.shine` |

The button's trailing icon is an **inline SVG**, not an icon font:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="31" height="32" viewBox="0 0 31 32" fill="none">
  <rect y="0.93396" width="31" height="31" rx="15.5" fill="#F2F2F2"/>
  <path d="M20.668 16.8641H9.04297M20.668 16.8641C20.668 17.9988 16.6315 21.1699 16.6315 21.1699M20.668 16.8641C20.668 15.7294 16.6315 12.559 16.6315 12.559"
        stroke="#0A3D2A" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```
i.e. a `#F2F2F2` circle (r 15.5) with a `#0A3D2A` right-arrow stroke.

**Other interactive behaviour**

- **Tabs / accordions / carousels / swipers: NONE.** Despite the "tabbed or stacked block" premise, there is no tab nav, no `eael-adv-tabs`, no `n-carousel`, no swiper and no pagination anywhere in this section. There is therefore **no active/inactive pill styling and no panel transition to document** — the four panels are always all present in the DOM and always visible.
- **Panel "transition"** is purely a CSS scroll effect: `position:sticky; top:0` + ascending `--z-index` 1→4, so each card pins at the viewport top and the next card scrolls up over it (stacking-card effect). No JS class toggling, no `transition` or `transform` declared on the panels.
- **Scroll animation:** only on the section wrapper `#9534246` — classes `animated-slow elementor-invisible`, `data-settings='{"animation":"fadeInUp"}'`. Keyframes: `@keyframes fadeInUp{from{opacity:0;transform:translate3d(0,100%,0)}to{opacity:1;transform:none}}`. Delay: not set. Individual panels/chips/cards carry **no** animation classes.
- Popups/modals: none. Counters: none. Marquees: none. Video embeds/lightboxes: none. Header-sticky interaction: none originating here.
- `#20d23ce` (HTML widget, in sibling container `#a95fe64`) is empty in the capture; its stripped `<script>`/`<style>` payload is the most likely home of any JS augmenting the sticky stack.

---

#### Typography

| Role | Element | Font family | Size (desktop / tablet ≤1024 / mobile ≤767) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|---|
| Section H2 | `#f7bca32 .elementskit-section-title` | `"Inter Tight", Sans-serif` | 56 / 32 / 32 px | 400 | not set | not set | `#14140F` | none |
| Section H2 — highlighted spans ("every team", "growth") | `… .elementskit-section-title > span`, `span:last-child` | `"Inter Tight", Sans-serif` | inherits | **500** | not set | not set | `#14140F`; **`:hover > span` → `#000000`** | none |
| Section description | `#f7bca32 .elementskit-section-title-wraper p` | `"Inter Tight", Sans-serif` | 22 / 16 / 16 px | 400 | not set | not set | `#4F4F4F` | none |
| Panel H2 (team name) | `#c4e28d9`, `#5e5a501`, `#dd126db`, `#ee033bc` `.elementskit-section-title` | `"Inter Tight", Sans-serif` | 48 / 32 / 32 px | 500 | not set | not set | `#0C0407` (`> span` would be `#000000`; no spans in markup) | none |
| Panel H3 (subhead) | same widgets `.elementskit-section-subtitle` | `"Inter Tight", Sans-serif` | 20 / 16 / 16 px | 400 | not set | not set | `#0C0407` | none; `margin:0 0 20px 0` |
| Feature chip text (left column of a row) — 12× | `#7c8327e #7801bab #e57cf31 #8831b45 #55e5112 #d65b2ed #13ffdb0 #628475d #cc233ff #363d656 #cd4dba5 #44c1a14` | `"Inter Tight", Sans-serif` | 18 / 16 / 16 px | **400** | not set | not set | `#0A3D2A` | none |
| Outcome chip text (right of a row) — 13× | `#a502f98 #e9edff5 #64f50dc #8377942 #e3cd832 #88a04ec #6069a8a #6cb481f #e7be1e2 #8e56518 #9b263c6 #9bc5ac2 #d9f2455` | `"Inter Tight", Sans-serif` | 18 / 16 / 16 px | **500** | not set | not set | `#0A3D2A` | none |
| Testimonial quote (H3) | `.elementor-icon-box-title` on `#9447fda #2ce6b28 #bc4d7f1 #cecd0e0` | `"Inter Tight", Sans-serif` | 18 / 16 / 16 px | 400 | not set | not set | `#14140F` | none |
| Testimonial attribution | `.elementor-icon-box-description` on the same 4 widgets | `"Inter Tight", Sans-serif` | 18 / 16 / 16 px | 500 | not set | not set | `#78CA0D` (= `--e-global-color-primary`) | none |
| CTA button label | `.elementskit-btn` on `#9c38ef7 #3bea97d #e43d944 #ecdba4b` | `"Inter Tight", Sans-serif` | 18 / 16 / 16 px | 500 | not set | not set | `#FFFFFF` | none |

All chip texts are semantically `<p class="elementor-heading-title elementor-size-default">` (heading widget with tag = `p`), **not** real headings. Only the section/panel titles (`h2`), subheads (`h3`) and quotes (`h3`) are heading elements.

Kit fallbacks that apply where nothing is set: `--e-global-typography-primary` = Inter Tight 600, `secondary` = Inter Tight 400, `text` = Inter Tight 400, `accent` = Inter Tight 500.

---

#### Iconography & media

**Icons — both are hand-authored inline SVGs (no icon font, no Font Awesome, no ElementsKit icon set).**

1. **Testimonial quote glyph** (4×, inside `.elementor-icon` of each icon-box):
   `<svg width="48" height="38" viewBox="0 0 48 38" fill="none">` — a single double-quote path, `fill="#B6B6B6"` `fill-opacity="0.35"` (hard-coded on the path, so the `--e-global-color-primary` fill inherited by `.elementor-icon svg` is overridden). Sized by `.elementor-icon { font-size: 47px }` (Elementor core sizes inline SVG at `1em`; that base rule is not present in the captured CSS). `--icon-box-icon-margin:15px` separates it from the text; `.elementor-icon-box-wrapper{align-items:start}` top-aligns it.
2. **CTA arrow** (4×, inside each `.elementskit-btn`): `31×32` viewBox `0 0 31 32`; `#F2F2F2` circle + `#0A3D2A` arrow stroke; `font-size:31px`, `margin-left:10px`.

**Images**

| id(s) | src | intrinsic w×h | aspect | alt | srcset | notes |
|---|---|---|---|---|---|---|
| `#3b0412d` `#842a630` `#bbe0b8d` `#60b8daa` `#fc04c0c` `#7c44397` `#705424c` `#0fd1e41` `#4443bab` `#da72c8d` `#ee97dcc` `#61c385f` (12×) | `https://pickyassist.com/wp-content/uploads/2025/08/Frame-2095586228-optimized.png` | 58 × 57 | ~1.02 : 1 | `""` | none | `wp-image-514`, `loading="lazy"`, `decoding="async"`, class `attachment-large size-large`; widget class `elementor-hidden-mobile`; no CSS → natural size, `object-fit` not set |
| `#cba326d` (Sales) | `.../2025/08/young-businessman-pointing-with-his-finger-1-2-optimized.png` | 571 × 569 | ~1.004 : 1 | `Sales team with Picky Assist` | 571w, 300w (`…-300x300-optimized.png`), 150w (`…-150x150-optimized.png`); `sizes="auto, (max-width: 571px) 100vw, 571px"` | `wp-image-736`; **no element CSS** |
| `#cefa2d6` (Marketing) | `.../2025/08/interesting-me-only-growth-1-1-optimized.png` | 555 × 703 | ~0.79 : 1 | `Marketing Team with Picky Assist` | 555w, 237w (`…-237x300-optimized.png`); `sizes="auto, (max-width: 555px) 100vw, 555px"` | `wp-image-737`; **no element CSS** |
| `#7bd9029` (Support) | `.../2025/08/b43484cc-1d19-42ae-9b2b-c505eb0fa0e9-1-optimized.png` | 634 × 663 | ~0.96 : 1 | `Support team with Picky Assist` | 634w, 287w (`…-287x300-optimized.png`); `sizes="auto, (max-width: 634px) 100vw, 634px"` | `wp-image-631`; **no element CSS** |
| `#05c1d5d` (Operations) | `.../2025/08/brainstorming-portrait-planning-with-business-man-office-data-writing-solution-schedule-chart-statistics-with-male-employee-whiteboard-problem-solving-strategy-goal-1-2-optimized.png` | 456 × 701 | ~0.65 : 1 | `Operations team with Picky Assist` | 456w, 195w (`…-195x300-optimized.png`); `sizes="auto, (max-width: 456px) 100vw, 456px"` | `wp-image-684`; **no element CSS** |

All five image widgets carry no border, radius, shadow, filter, `object-fit` or hover effect — they are transparent-background cut-out PNGs rendered at natural size and bottom-aligned by the panel's `--align-items:flex-end`.

---

#### Notes for rebuild

1. **It is not a tab set.** The brief anticipated tab pills + panel transitions; the shipped markup has neither. Do not build tab controls — build four always-rendered cards with `position:sticky`.
2. **Stacking order is the whole effect.** `--z-index` is 1 → 2 → 3 → 4 in DOM order so each later card paints over the pinned earlier one. If you renumber or omit z-index, the pinned card will bleed through.
3. **Sticky only above 1010px.** The custom-CSS breakpoint (`min-width:768px and max-width:1010px`) is *not* an Elementor breakpoint (1024/767). Between **1011–1024px** the card is still `sticky` while the Elementor tablet override has already flipped the panel to `--flex-direction:column` — an intentional-looking but easy-to-miss overlap zone.
4. **Bottom-flush photography.** Panels have `--padding-bottom:0` and `--align-items:flex-end`; the photos are transparent PNGs that must sit exactly on the card's inner bottom edge. The left column's last element (quote card) has `margin-bottom:30px` so it floats 30px above that edge.
5. **Vertical rhythm is done with margins, not gap.** Left column has `--gap:0`; spacing comes from the kit rule `.elementor-widget:not(:last-child){margin-block-end:20px}`, the heading widget's `margin:0 0 20px 0` on `.elementskit-section-subtitle`, and each row's `--margin-top` (35px for row 1, 15px for rows 2–3).
6. **Chip padding is not uniform** — it is hand-tuned per panel to make each row's two chips visually balance (Sales right chips `20px 55px 20px 20px`; Support/Operations right chips `17px/35px`; Operations left chips `44px/44px`). Copy the table above literally; a single shared chip class will not reproduce the layout.
7. **Operations row 1 is structurally different:** its right slot is a nested **column** container (`#721e24b`, 45% wide, `--gap` unset → 20px) holding two full-width chips, against a single left chip. Every other row is a flat 45 / 10 / 45 triple.
8. **Mobile drops the connector arrows entirely** (`elementor-hidden-mobile` on all 12) and the 45/10/45 widths evaporate (they live inside `@media(min-width:768px)`), so chips stack full-width with the 5px row gap.
9. **No chip or card hover states exist.** The only declared hovers are `.elementskit-section-title:hover > span{color:#000000}` (a no-op on panel titles, which contain no spans; on the section H2 it darkens "every team"/"growth" from `#14140F` to `#000000`) and `.elementskit-btn:hover{color:#ffffff;fill:#ffffff}` (visually identical to default).
10. **The `.shine` sweep runs forever**, not on hover — `animation: shine 1.5s linear infinite` on a `::before` pseudo-element, which requires `overflow:hidden` on the anchor. Consider `prefers-reduced-motion` when rebuilding; the original has no such guard.
11. **Border colour `#00000029`** on the panels is 8-digit hex (black at ~16% alpha) — keep the alpha, since the panel sits on a gradient.
12. **Green values are inconsistent across the section** and should be preserved verbatim: pill/CTA `#7ECB2A`, testimonial border `#5EC941`, attribution text `#78CA0D` (`--e-global-color-primary`), chip text `#0A3D2A`, gradient start `#D4FFEA`.
13. **`#a95fe64` / `#20d23ce`** — an `e-con-boxed` container holding an HTML widget that is empty in the capture. Its script/style was stripped; if the live page has JS scroll wiring for the stack, that is where it lives. Reserve the slot.
14. **`elementor-invisible`** on `#9534246` means the section starts hidden and is revealed by Elementor's waypoint JS applying `animated fadeInUp`. If you rebuild without that JS, remove `elementor-invisible` or the whole section stays at `opacity:0`.
15. Content bugs to raise before rebuild: the Support testimonial reuses Sales' attribution (`— Sales Head, Nexoma ERP Solutions`), and both Operations row-1 metric chips are truncated mid-sentence with the percentages missing.
16. Values genuinely absent from the CSS for every element in this section: `line-height`, `letter-spacing`, `text-transform`, `min-height`, panel `box-shadow`, image `object-fit`/`border-radius`, chip `border`, and any `transition` timing.


### "Built for your industry." — 8 industry panels

**Purpose / role in the page:** Industry proof block — a pill tab-bar switches between eight full-width industry panels, each pairing a photo + floating testimonial card with a headline, benefit chips and two CTAs.

**Elementor container id(s):**
```
#1ef2051  (section, e-con-full, e-parent, top level)
├─ #67a9f46  (heading block, e-con-full, fadeInUp, animated-slow)
│   ├─ #6ae6a37  widget elementskit-heading  (H2)
│   └─ #4226887  widget text-editor          (subhead)
└─ #0cb2d84  (tabs wrapper, e-con-full, fadeInUp + 100ms delay)
    └─ #6ec679d  widget eael-adv-tabs   (DOM id="mytab", inner id="eael-advance-tabs-6ec679d")
        ├─ .eael-tabs-nav > ul[role=tablist]  → 8 <li role="tab">
        └─ .eael-tabs-content → 8 .eael-tab-content-item, each an embedded Elementor template
```
Each of the 8 panels is a **separate Elementor template post**, so its CSS is scoped to its own `.elementor-<postid>` class:

| # | Tab | Panel template | Panel root container | Carousel widget |
|---|-----|----------------|----------------------|-----------------|
| 1 | Education | `elementor-1252` | #6b331f7 | #9cc9b62 |
| 2 | Real Estate | `elementor-3599` | #5ab037cc | #25844c3 |
| 3 | Automotive | `elementor-3611` | #55180952 | #58fbda2c |
| 4 | Health | `elementor-3614` | #2c8fd373 | #243ddd80 |
| 5 | Travel | `elementor-3617` | #3a71bf2e | #5bf939c2 |
| 6 | Finance | `elementor-3623` | #77cea9f0 | #170fbde8 |
| 7 | Hospitality | `elementor-3628` | #107bc3aa | #5764b22 |
| 8 | IT/SaaS | `elementor-3631` | #697ed2bd | #7fb8128c |

> **Verified:** the CSS of all 8 panel templates is byte-for-byte identical apart from (a) the panel photo URL and (b) Education additionally carrying `background-color:#F8F8F8` on the photo container and extra tablet margin/padding resets. Every measurement below therefore applies to all eight panels.

---

#### Layout

##### Section shell — #1ef2051
| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--display` | flex | — | — |
| `--flex-direction` | column | — | — |
| `--flex-wrap-mobile` | wrap | — | — |
| `--margin` | `110px 0 0 0` | — | — |
| `--padding` | `69px 50px` | `50px 30px` | `40px 15px` |
| background | `#F8F9FA` (flat) | — | — |
| width | `e-con-full` — no `--container-max-width` cap applied to children | | |
| border-radius / shadow / min-height | not set | | |

Kit-7 breakpoints: `--container-max-width` 1140px → 1024px (≤1024) → 767px (≤767).

##### Heading block — #67a9f46
- `--display:flex`, `--align-items:center`, `--gap:0px` (row-gap 0 / column-gap 0), `--padding:0`.
- `--container-widget-width: calc( ( 1 - var(--container-widget-flex-grow) ) * 100% )`.
- Mobile ≤767: `--margin:0`, `--padding:0` (explicit reset).
- Children are centre-aligned; heading capped at **734px**, subhead at **1060px**.

##### Tabs wrapper — #0cb2d84
- `--display:flex`, `--padding:0`. No `--gap` set → Elementor default `20px 20px` (`--widgets-spacing`).

##### Tab bar — #6ec679d `.eael-tabs-nav > ul`
- EAEL base: `display:flex; align-items:center; justify-content:flex-start; position:relative; padding:0; margin:0; list-style:none; z-index:1`.
- Site custom CSS override (`#mytab`, all breakpoints): `ul { flex-wrap:wrap; justify-content:center; }` and `ul li { flex:none; }` — pills wrap onto multiple centred rows instead of stretching.
- `li` layout: `display:flex; justify-content:center; align-items:center; text-align:center; position:relative; cursor:pointer`.
- `li` padding **4px 19px**, margin **0 5px** desktop → **5px 5px 5px 5px** at ≤1024px.

##### Content pane — `.eael-tabs-content`
- `display:flex; flex:1 1 auto; overflow:hidden`.
- `> div { display:none; opacity:0 }`; `> div.active { display:block; width:100%; padding:1em; opacity:1; animation: fadeIn linear .3s }`.
- Mobile ≤767 custom CSS: `div#mytab .eael-tab-content-item { padding:0px }` and `div#mytab .e-n-carousel.swiper { width:100% }`.

##### Panel internals (identical in all 8 templates)

| Element | Desktop | Tablet ≤1024 | Mobile ≤767 |
|---|---|---|---|
| **panel root** #6b331f7 | flex, column, wrap-mobile | flex-direction column (restated) | `--padding:20px 0 0 0` |
| **card row** #0b4be71 | flex **row**, `--gap:0px` | **`--flex-direction:column-reverse`** (photo drops *below* the copy) | `--padding:0` |
| **photo card** #98c2464 | flex column, `--min-height:481px`, `--justify-content:flex-end`, `--border-radius:6px`, `--padding:0`, `--width:43%` | `--min-height:550px`, `--width:100%`, bg `center center / no-repeat` | inherits |
| **photo inner** #20afad6 | flex column, `--padding:0 18px 41px 18px`, `--margin:0`, bg `#FFFFFF00` | — | — |
| **testimonial card** #3fa91b0 | flex column, `--gap:0`, `--border-radius:7.881px`, `--padding:12px`, bg `#FFFFFF` | — | — |
| **copy card** #4e99bca | flex column, `--gap:0`, `--border-radius:0 6px 6px 0`, `--padding:0`, bg `#FFFFFF`; no `--width` (Elementor default 100%, shrinks into remaining ≈57%) | — | — |
| **copy head block** #c72fa59 | flex column, `--gap:0`, `--padding:24px 24px 0 24px`, `--margin:0` | — | — |
| **chips row** #b6f19a0 | flex **row**, `--gap:0px 7.7px` (row-gap 0 / column-gap 7.7px), `--padding:32px 24px 0 24px` | — | — |
| **chips col 1** #81e795c | flex, `--gap:10.7px 10px`, `--padding:0` | — | — |
| **chips col 2** #842b2bd | flex, `--gap:10.74px 10px`, `--padding:0` | — | — |
| **CTA block** #1c62f2e | flex column, `--gap:0px 7.7px`, `--padding:42px 24px 15px 24px`, `--margin:0` | — | — |
| **CTA mid** #ffc593e | flex, `--margin:0`, `--padding:0` | — | — |
| **CTA row** #e276a40 | flex **row**, `--align-items:center`, `--flex-wrap:wrap`, `--padding:0`; no `--gap` → default 20px | — | `--gap:10px 10px` |

Equivalent ids per panel (same order as the table above — root, row, photo, photo-inner, testimonial, copy-card, head-block, chips-row, chips-col1, chips-col2, CTA-block, CTA-mid, CTA-row):

- **Education** 6b331f7 · 0b4be71 · 98c2464 · 20afad6 · 3fa91b0 · 4e99bca · c72fa59 · b6f19a0 · 81e795c · 842b2bd · 1c62f2e · ffc593e · e276a40
- **Real Estate** 5ab037cc · 22a438d7 · 3cb18c72 · 160b7c89 · 44d74290 · 6626466d · 7681e6f4 · 1879bb61 · 994fcae · aaa4b2d · 1e760ca6 · 28c555f9 · 7950aa3d
- **Automotive** 55180952 · be64906 · 3f396e6a · 3dc79054 · 74041342 · 6a5eeb50 · 6b768ca0 · 516db9a1 · 3c148b02 · 663df89f · 48c58bf2 · 6662de65 · 2cef8045
- **Health** 2c8fd373 · 61a5dbca · a6b7c81 · 4599438b · 87c9362 · 6259ea80 · 705a2d2e · 17902b71 · e86794e · 6db7346e · 425b90e4 · 19e0091 · 4c733ab6
- **Travel** 3a71bf2e · 737b799 · 1f23f88 · 2063a9d1 · 18afb89c · 5f5ec5ea · 5fa5879 · 1fa928cf · 2feba6dd · 57b14897 · 57fd2836 · 504ba52a · 77d60c0c
- **Finance** 77cea9f0 · 70a60d14 · 6bf27c5a · 4a246299 · 37c663ce · 61bbbdba · 262114c2 · 787e8fb5 · 4b1b7cee · 764ca385 · 3b2c0f36 · 398637f0 · 5de5584a
- **Hospitality** 107bc3aa · 29c10aa5 · 7e6d00af · 74c6a49b · 7eb97aa2 · 789bef0 · 77ddde7c · 7936ace1 · 729e6e5c · 1849deab · 47bd4586 · 7e94a4b6 · 64b1bff7
- **IT/SaaS** 697ed2bd · 60dacb3b · 634003b6 · 3afc300f · a8bd412 · 34f96179 · 26020997 · 3732f959 · 47abce79 · 2055c7a6 · 7dbe9115 · 13266826 · 5ce3ce08

---

#### Content (verbatim)

**Section heading (H2, `.ekit-heading--title.elementskit-section-title`):**
> Built for your   `<span><span>`industry.`</span></span>` Ready to deliver  `<span><span>`results !`</span></span>`

Rendered text: `Built for your industry. Ready to deliver results !` (note: double space before "industry.", double space before "results", space before the "!").

**Subhead (#4226887):**
> The world’s best modular platform adapts to your industry needs and customization, helping you automate faster, convert smarter, and scale without chaos.

**Tab labels (in order):** `Education` · `Real Estate` · `Automotive` · `Health` · `Travel` · `Finance` · `Hospitality` · `IT/SaaS`

##### Panel 1 — Education (`#education-tab`)
- Testimonial: `“ We’ve improved admission conversion by 22%, and follow-ups are now fully automated across our counselors.”`
- Attribution: `— Lead Counselor, Aspire Global Education`
- H2: `Education`
- Subhead: `Turn Inquiries into Admissions – Automatically`
- Body: `Use WhatsApp to instantly respond to student inquiries, nurture them with automated follow-ups, and manage the full admission journey through a CRM built for conversion.`
- Chips (col 1 → col 2): `Instantly engage prospects` · `Automate replies & course details` · `Track every lead's status` · `Ensure timely follow-ups` · `Manage documents inside WhatsApp CRM` · `Send reminders for sessions & visa updates`
- CTAs: `Read More` → `/industries/education/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

##### Panel 2 — Real Estate (`#real-estate-tab`)
- Testimonial: `“Picky Assist helped us centralize all leads & conversations—our sales team now follows up faster and closes more bookings.”`
- Attribution: `— VP Sales, Artech Builders`
- H2: `Real Estate`
- Subhead: `TrackInquiry to Booking – All Through WhatsApp & CRM`  *(sic — no space in "TrackInquiry")*
- Body: `Automate how you capture, qualify, and follow up with property seekers. Use WhatsApp to engage instantly and CRM to manage every step from first interest to final sale.`
- Chips: `Auto-send any media files on WhatsApp` · `Track site visits & booking status in CRM` · `Send payment reminders & updates` · `Manage lead follow-ups easily` · `Support your customers via automated chats` · `Share project details promptly using WhatsApp`
- CTAs: `Read More` → `/industries/real-estate/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

##### Panel 3 — Automotive tab / **Automative** heading (`#automotive-tab`)
- Testimonial: `“We used to miss test drive leads. Now everything is tracked, followed up, and our customers love the experience.”`
- Attribution: `— Sales Manager, Sarathy Motors`
- H2: `Automative`  *(sic — tab label says "Automotive", heading and carousel slide title say "Automative")*
- Subhead: `Drive More Sales with Every Conversation`
- Body: `Automate how you handle inquiries, test drive bookings, and service follow-ups using WhatsApp. Manage your entire sales funnel and service history in one unified CRM.`
- Chips: `Auto-reply to price & model inquiries` · `Automate test drive bookings` · `Pre-schedule reminders & feedback` · `Instantly answer finance-related questions` · `Track lead stages & follow-ups in CRM` · `Auto-send upsell offers via WhatsApp`
- CTAs: `Read More` → `/industries/automotive/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

##### Panel 4 — Health (`#health-tab`)
- Testimonial: `“Picky Assist helped us bring back 10% of patients through data-driven WhatsApp follow-ups.”`
- Attribution: `— Dr. Vivek Paul, Yana IVF Center`
- H2: `Health`
- Subhead: `Streamline Patient Communication Before and After the Visit`
- Body: `Automate appointment confirmations, follow-ups, and lab report sharing via WhatsApp. Use CRM to manage inquiries, feedback, and retention campaigns while integrating seamlessly with your EMR or clinic software.`
- Chips: `Auto-handle inquiries & appointments` · `Share lab reports instantly on WhatsApp` · `Track patient engagement & follow-ups in CRM` · `Send post-visit messages automatically` · `Broadcast updates & promotions` · `Collect feedback easily using Chabots`  *(sic — "Chabots")*
- CTAs: `Read More` → `/industries/health/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

##### Panel 5 — Travel (`#travel-tab`)
- Testimonial: `“Picky Assist helped us improve booking conversions and bring back past customers through smart WhatsApp follow-ups.”`
- Attribution: `— Manager, GoNext Holidays`
- H2: `Travel`
- Subhead: `Engage Travelers. Close Bookings. Drive Repeat Sales`
- Body: `Automate your travel inquiries, send itineraries, collect payments, and manage follow-ups with a WhatsApp-first CRM that keeps your team organized and customers coming back.`
- Chips: `Auto-send itineraries via WhatsApp` · `Track lead status & follow-ups in CRM` · `Run upsell campaigns post-travel` · `Share visa checklists & Collection Payments` · `Automate Feedback Collection` · `Trigger reactivation campaigns`
- CTAs: `Read More` → `/industries/travel/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

##### Panel 6 — Finance (`#finance-tab`)
- Testimonial: `“Picky Assist helped us cut routine support calls by 40% – and follow-up quality has improved through WhatsApp automation.”`
- Attribution: `— Branch Head, CapitalGrow Finserve`
- H2: `Finance`
- Subhead: `Reduce Call Center Load. Automate Customer Engagement.`
- Body: `Use WhatsApp chatbots to handle high volumes of customer inquiries, from account info and KYC support to service requests. Integrate with your core systems and use CRM to nurture leads and re-engage prospects without adding support overhead.`
- Chips: `Automate lead-nurture with WhatsApp` · `Automate follow-ups through WhatsApp` · `Integrate with any CRM Systems` · `Auto-reply to every customer questions` · `Reduce missed calls with Chatbots` · `Manage KYC & onboarding via Chatbots`
- CTAs: `Read More` → `/industries/finance/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

##### Panel 7 — Hospitality (`#hospitality-tab`)
- Testimonial: `“Picky Assist helped us convert more direct bookings and drive 20% more upsells through timely WhatsApp follow-ups.”`
- Attribution: `— GM, BlueBay Hotels & Spa`
- H2: `Hospitality`
- Subhead: `Automate Sales & Guest Experience`
- Body: `Capture leads, follow up faster, and manage in-stay requests, upsells, and feedback using WhatsApp automation. Integrate with your HMS or use our CRM to streamline communication before, during, and after the stay.`
- Chips: `Automate lead follow-ups via WhatsApp` · `Manage guest requests in one platform` · `Collect post-stay feedback easily` · `Auto-Send booking confirmations` · `Promote upsell offers post-stays` · `Link HMS or use our CRM to manage interactions`
- CTAs: `Read More` → `/industries/hospitality/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

##### Panel 8 — IT/SaaS (`#itsaas-tab`)
- Testimonial: `“With Picky Assist, we delivered WhatsApp workflows for 3 clients in just days—without building anything from scratch.”`
- Attribution: `— Product Manager, CoreStack Solutions`
- H2: `IT / SaaS`  *(spaced, unlike the tab label `IT/SaaS`)*
- Subhead: `Fast, Flexible WhatsApp Automation for Your Product Stack`
- Body: `Integrate advanced WhatsApp automation and modular CRM features into your product using our no-code platform. Build custom workflows, chatbots, and client-facing automations quickly, without long development cycles or heavy budgets.`
- Chips: `Add chatbots to your SaaS products` · `Build & deploy quickly with no-code tools` · `Launch workflows with no backend reworks` · `Scale features without heavy infrastructure` · `Integrate modular CRM with workflows` · `Reduce development time & costs`
- CTAs: `Read More` → `/industries/it-saas/` · `Get Free Access` → `https://app.pickyassist.com/signup/`

**Image alt text:** none — all eight panel photos are CSS `background-image`s on containers, so there is no `<img>` and no alt attribute anywhere in this section.

---

#### Components / cards

##### A. Tab pill — 8 instances
Markup: `<li id="<slug>" class="active-default|inactive eael-tab-item-trigger eael-tab-nav-item" aria-selected="true|false" data-tab="1..8" role="tab" tabindex="0|-1" aria-controls="<slug>-tab" aria-expanded="false"><span class="eael-tab-title title-after-icon">Label</span></li>`

| # | li id | data-tab | aria-controls | State on load |
|---|---|---|---|---|
| 1 | `education` | 1 | `education-tab` | `active-default`, `aria-selected="true"`, `tabindex="0"` |
| 2 | `real-estate` | 2 | `real-estate-tab` | `inactive` |
| 3 | `automotive` | 3 | `automotive-tab` | `inactive` |
| 4 | `health` | 4 | `health-tab` | `inactive` |
| 5 | `travel` | 5 | `travel-tab` | `inactive` |
| 6 | `finance` | 6 | `finance-tab` | `inactive` |
| 7 | `hospitality` | 7 | `hospitality-tab` | `inactive` |
| 8 | `itsaas` | 8 | `itsaas-tab` | `inactive` |

Chrome: bg `#FFFFFF` (rule on `li.eael-tab-nav-item`, wins over EAEL's `#f1f1f1` base), border `1px solid #0A3D2A`, `border-radius:50px`, padding `4px 19px`, margin `0 5px` (desktop) / `5px` (≤1024), text `Inter Tight 18px/400 #0A3D2A` (16px ≤1024). No shadow, no transform.
Icon slots exist but are empty (`title-after-icon`, `margin-left:10px` if used; sized `i{16px}`, `img{width:16px}`, `svg{16×16}`).

##### B. Panel card — 8 instances
Two-column composite card with **no outer wrapper background**; the two halves each carry their own radius so together they read as one 6px-rounded card:

- **Left / photo half** (`#98c2464` &co): `--width:43%`, `min-height:481px`, `border-radius:6px`, `background-size:cover; background-position:center center`, `justify-content:flex-end` so the testimonial sits at the bottom.
- **Right / copy half** (`#4e99bca` &co): bg `#FFFFFF`, `border-radius:0 6px 6px 0`, no padding of its own (children pad).

Panel photo per industry:

| Panel | `background-image` | extra |
|---|---|---|
| Education | `https://pickyassist.com/wp-content/uploads/2025/08/educare-sub-1-optimized.png` | also `background-color:#F8F8F8` |
| Real Estate | `https://pickyassist.com/wp-content/uploads/2025/11/real-estate-optimized.png` | — |
| Automotive | `https://pickyassist.com/wp-content/uploads/2025/12/automotive-optimized.png` | — |
| Health | `https://pickyassist.com/wp-content/uploads/2025/11/health-optimized.png` | — |
| Travel | `https://pickyassist.com/wp-content/uploads/2025/11/travel-optimized.png` | — |
| Finance | `https://pickyassist.com/wp-content/uploads/2025/11/investment-optimized.png` | — |
| Hospitality | `https://pickyassist.**in**/wp-content/uploads/2025/11/hospitality-optimized.png` | staging domain |
| IT/SaaS | `https://pickyassist.**in**/wp-content/uploads/2025/11/it-saas-optimized.png` | staging domain |

At ≤1024px every photo half also gets `background-repeat:no-repeat`, `min-height:550px`, `--width:100%`; Education additionally gets `--margin-top:20px` and `--padding:0`.

##### C. Testimonial card — 8 instances (one per panel), floating over the photo
Anatomy, top→bottom, inside `#3fa91b0` (bg `#FFFFFF`, radius `7.881px`, padding `12px`, gap 0):
1. **Quote-mark icon** (widget `icon`, e.g. #10660a1): decorative double-quote glyph, `elementor-icon{font-size:24px}`, `svg{height:24px}`, wrapper `text-align:left`, widget-container margin/padding `0`.
2. **Quote text** (e.g. #58d524e): `width:100%; max-width:100%`, left-aligned, padding `0`, `p{margin-block-end:0}`.
3. **Attribution** (e.g. #42fe101): widget-container `margin:5.92px 0 0 0; padding:0`.

Per-panel ids — icon / quote / attribution:
Education 10660a1 · 58d524e · 42fe101 | Real Estate 7040c12b · 4de0bbb8 · 704799c1 | Automotive 2d1d354a · 78fd210d · 672ccbac | Health 3492a226 · 2652a48 · 5e9084f1 | Travel 9cb8fd · 6751261e · 6c9af17a | Finance 26ce5f7d · d84f3e3 · 692f0cb4 | Hospitality 7366f778 · 2b4e083d · 5ddfd7b0 | IT/SaaS 5b0c6d6 · 6afd0da9 · 540a405

The card sits inside `#20afad6` (transparent, `background-color:#FFFFFF00`) which is padded `0 18px 41px 18px` — i.e. the white card is inset 18px from the photo's left/right and floats 41px above its bottom edge.

##### D. Benefit chip — 48 instances (6 per panel)
Each chip is a **separate `icon-list` widget containing exactly one `<li>`** — not a multi-item list. Three chips in `#81e795c`, three in `#842b2bd`, columns side-by-side.

Chip box styling (identical on all 48):
- `> .elementor-widget-container { padding:10px 16px; border-radius:10px; box-shadow:0px 0px 2px 0px rgba(0,0,0,0.16); }`
- No background colour set → transparent over the white copy card.
- `--e-icon-list-icon-size:26px` (→ **20px** at ≤1024px), `--e-icon-list-icon-align:left`, `--e-icon-list-icon-margin:0 calc(var(--e-icon-list-icon-size,1em) * 0.25) 0 0`, `--icon-vertical-align:center`, `--icon-vertical-offset:0px`, `.elementor-icon-list-icon{padding-inline-end:0}`.
- Item spacing tokens (unused, single item): `padding-block-end/margin-block-start: calc(15px/2)`.
- Transitions: `.elementor-icon-list-icon i{transition:color .3s}`, `svg{transition:fill .3s}`, `.elementor-icon-list-text{transition:color .3s}`. No hover colour is actually declared, so nothing changes on hover.
- Widget classes: `elementor-icon-list--layout-traditional elementor-list-item-link-full_width`.

Chip widget ids per panel (col1 top→bottom, then col2 top→bottom):
- Education: 0c46fe7, f9af90e, 9375e4c | 27809c6, 7b229fb, 1126389
- Real Estate: 57c28808, 7a1aa900, 7f3835f5 | 12c33e17, f97a1ee, 475d3f2f
- Automotive: 49d79146, 1e65d707, 79945628 | 4be3eada, 6a9932cf, 2a79b410
- Health: 138cd517, 2853e07c, 580f9a4b | c0f0e26, 6c0eba4b, 3d4d57ee
- Travel: 4dc988d8, 93d648a, 2867fb1 | ff97c24, 29f17eb4, e369dd7
- Finance: 32b268a8, 8aefe06, 5172ec00 | 177762f7, 97402fe, 53dc81dd
- Hospitality: 5a84f4b6, 1fd6ed0, 42086e19 | c923995, 2e7feded, 73990013
- IT/SaaS: 2208c294, 50214669, 79bef80f | 6e58c9bd, 4003c7e4, 438c3506

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Education` … `IT/SaaS` (8 pills) | tab | none (JS switch, `data-tab="1–8"`, `aria-controls="<slug>-tab"`) | bg `#FFFFFF`; text `#0A3D2A`; border `1px solid #0A3D2A`; radius `50px`; padding `4px 19px`; margin `0 5px`; Inter Tight `18px/400`; letter-spacing not set; no icon | **hover (not active):** bg `#0A3D2A`, colour `#FFFFFF`. **active:** bg `#0A3D2A`, colour `#FFFFFF`. **focus-visible:** `outline:1px solid #a9d204 !important` (EAEL base) | No transition declared on `li`. Pane swap animates `fadeIn linear .3s` |
| `Read More` (×8) | secondary / outline | `/industries/education/`, `/industries/real-estate/`, `/industries/automotive/`, `/industries/health/`, `/industries/travel/`, `/industries/finance/`, `/industries/hospitality/`, `/industries/it-saas/` (same tab) | bg `#02010100` (transparent); text + `fill` `#0A3D2A`; border `1px solid #0A3D2A`; radius `50px`; padding `7px 8px 7px 18px`; Inter Tight `18px/400` (→16px ≤767); letter-spacing not set; **trailing** 24×24 circular arrow SVG, `font-size:24px`, `margin-left:5px` (RTL: `margin-right:5px`) | bg `#FFFFFF`; colour + fill `#7ECB2A`; border-colour `#020101` | ElementsKit default `.elementskit-btn` transition; none declared in page CSS |
| `Get Free Access` (×8) | primary | `https://app.pickyassist.com/signup/` — `target="_blank"` | bg `#7ECB2A`; text + `fill` `#FFFFFF`; border `1px solid #7ECB2A`; radius `50px`; padding `3.5px 6px 3.5px 15px`; box-shadow `0 0 9px 0 rgba(0,0,0,0.32)`; Inter Tight `18px/500` (→16px ≤1024); **trailing** 31×32 circular arrow SVG, `font-size:31px`, `margin-left:10px` (RTL: `margin-right:10px`) | colour + fill `#ffffff` (i.e. no visible change) | Widget carries class `shine`: `a.elementskit-btn{position:relative;overflow:hidden}` + `:before` — 60%-wide `linear-gradient(120deg, transparent, rgba(255,255,255,0.6), transparent)`, `transform:skewX(-25deg)`, `left:-100%`, `animation: shine 1.5s linear infinite` |

Button widget ids — Read More / Get Free Access, per panel:
Education bd649a4 / a92715f · Real Estate 8dd9d63 / e1047a1 · Automotive abbbbfa / 9deb1de · Health b375461 / 81d4238 · Travel e99cf9c / 8f85642 · Finance bdc8f8f / 0d569c0 · Hospitality c71f944 / 15cb534 · IT/SaaS 52c1139 / 389d5a8.
Both button widgets carry `elementor-align-center`, and `.ekit-btn-wraper .elementskit-btn { justify-content:center }`. Anchors: `class="elementskit-btn  whitespace--normal" id=""` (double space is in the source).

##### Tabs behaviour
- Widget: **Essential Addons `eael-adv-tabs`**, layout `eael-tabs-horizontal`, wrapper classes `eael-advance-tabs eael-tabs-horizontal eael-tab-auto-active  active-caret-on`.
- Wrapper data attributes: `data-scroll-on-click="no"`, `data-scroll-speed="300"`, `data-tabid="6ec679d"`.
- Panes: `<div id="<slug>-tab" class="clearfix eael-tab-content-item active-default|inactive" data-title-link="<slug>-tab">`.
- Only the first pane (`education-tab`) is active on load; the other seven are `inactive` (`display:none; opacity:0`).
- **Caret:** EAEL's base caret (`li:after` — 10px transparent left/right borders + `10px solid #444` top border, `bottom:-10px`, centred, `display:none`) is re-enabled by `li.active:after{display:block}` but then suppressed again by the higher-specificity `.eael-advance-tabs.active-caret-on … li.active:after{display:none}`. **Net result: no caret is rendered.**
- No autoplay/rotation on the tabs.

##### Carousels (one per panel, 8 total)
Widget `nested-carousel` (`n-carousel`), classes `elementor-arrows-position-outside lowq`. `data-settings`:
```json
{"carousel_items":[{"slide_title":"<Industry>","_id":"…"}],
 "slides_to_show":"1","slides_to_show_tablet":"1","slides_to_show_mobile":"1",
 "slides_to_scroll":"1","autoplay":"yes","autoplay_speed":5000,
 "pause_on_hover":"yes","pause_on_interaction":"yes","infinite":"yes","speed":500,
 "offset_sides":"none","arrows":"yes",
 "image_spacing_custom":{"unit":"px","size":10,"sizes":[]}}
```
Slide titles: `Education`, `Real Estate`, `Automative`, `Health`, `Travel`, `Finance`, `Hospitality`, `IT\/SaaS`.
**Each carousel contains exactly one `.swiper-slide` (`aria-label="1 of 1"`)** — it is used purely as a layout wrapper; autoplay/loop have nothing to cycle.

Carousel CSS vars (per panel, e.g. `#9cc9b62`):
```
--e-n-carousel-swiper-slides-to-display:1;      (restated at ≤1024 and ≤767)
--e-n-carousel-swiper-slides-gap:10px;
--e-n-carousel-slide-height:auto;
--e-n-carousel-slide-container-height:100%;
--e-n-carousel-arrow-prev-left-align:0%;   --e-n-carousel-arrow-prev-left-position:-20px;
--e-n-carousel-arrow-prev-top-align:50%;   --e-n-carousel-arrow-prev-translate-x:0px; --e-n-carousel-arrow-prev-translate-y:-50%;
--e-n-carousel-arrow-next-right-align:0%;  --e-n-carousel-arrow-next-right-position:-20px;
--e-n-carousel-arrow-next-top-align:50%;   --e-n-carousel-arrow-next-translate-x:0%;  --e-n-carousel-arrow-next-translate-y:-50%;
--e-n-carousel-arrow-next-top-position:0px;
--e-n-carousel-arrow-size:30px;
--e-n-carousel-arrow-normal-color:#7ECB2A;
```
Arrow buttons: `background-color:#FFFFFF1A; border:1px solid #7ECB2A; box-shadow:0 3px 13.95px 0 rgba(34,34,34,0.14); border-radius:50%`.
`.lowq i.icon.icon-chevron-left/right { width:50px; height:50px; display:flex; align-items:center; justify-content:center; color:#7ECB2A }`.
**Mobile ≤767:** `.lowq .elementor-swiper-button { display:none !important }` — arrows hidden; plus `#<carousel> > .elementor-widget-container{padding:0}` and `:where(#<carousel> .swiper-slide) > .e-con { --padding: 0 }`.
Root element `role="region" aria-label="Carousel"`. No pagination/dots configured.

##### Scroll animations
- `#67a9f46` — `data-settings={"animation":"fadeInUp"}`, classes `animated-slow elementor-invisible` (Elementor "Slow" speed).
- `#0cb2d84` — `data-settings={"animation":"fadeInUp","animation_delay":100}`, class `elementor-invisible` (100 ms delay, default speed).
- No popups, no counters, no marquees, no video embeds, no sticky behaviour in this section.

---

#### Typography

| Role | Element | Font | Size (D / T≤1024 / M≤767) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|---|
| Section H2 (base run) | `#6ae6a37 .elementskit-section-title` | "Inter Tight", Sans-serif | 56 / 46 / 36 px | 400 | 67.2px / — / 43px | −1.827px | `#14140F` | none; `word-spacing:5px`; `margin:0` |
| Section H2 (highlight spans) | `… .elementskit-section-title span:last-child, … > span` | "Inter Tight" | 56 / 46 / 36 px | **500** | 67.2px / — / 43px | −2px | `#14140F` (`> span` and `:hover > span` both `#14140F`) | none |
| Section subhead | `#4226887` | "Inter Tight" | 22 / 18 / — px | 400 | not set | −0.22px | `#4F4F4F` | `text-align:center`; max-width 1060px; widget padding-top 20px; `p{margin-block-end:0}` |
| Tab label | `#6ec679d … ul li` | "Inter Tight" | 18 / 16 / — px | 400 | not set | not set | `#0A3D2A` (active/hover `#FFFFFF`) | `text-align:center` |
| Panel H2 | e.g. `#b6af967 .elementor-heading-title` | "Inter Tight" | 42 / — / 32 px | 400 | 50.4px | −1.79px | `#14140F` | none |
| Panel subhead | e.g. `#6547fc2` | "Inter Tight" | 22 / — / 20 px | 400 | 25px | −0.22px | `#0A3D2A` | `text-align:left`; widget padding-top 14.32px |
| Panel body | e.g. `#d25d6e0` | "Inter Tight" | 18 / — / 16 px | 400 | 25px | −0.18px | `#4F4F4F` | `text-align:left`; widget padding-top 14.32px |
| Chip text | `… .elementor-icon-list-item > .elementor-icon-list-text` | "Inter Tight" | 18 / 16 / — px | 500 | 28.354px | −0.448px | `#0A3D2A` | none |
| Testimonial quote | e.g. `#58d524e` | "Inter Tight" | 16 px (all bps) | 500 | not set | −0.16px | `#0A3D2A` | `text-align:left` |
| Testimonial attribution | e.g. `#42fe101` | "Inter Tight" | 14 px (all bps) | 400 | 16.108px | −0.14px | `#14140F` | `text-align:left` |
| Read More button | e.g. `#bd649a4 .elementskit-btn` | "Inter Tight" | 18 / — / 16 px | 400 | not set | not set | `#0A3D2A` (fill `#0A3D2A`) | none |
| Get Free Access button | e.g. `#a92715f .elementskit-btn` | "Inter Tight" | 18 / 16 / — px | 500 | not set | not set | `#FFFFFF` (fill `#FFFFFF`) | none |
| Tab pane default | `… .eael-tabs-content > div` | inherit | inherit | — | — | — | `#333` | — |

Panel heading / subhead / body ids by panel: Education b6af967 · 6547fc2 · d25d6e0 | Real Estate 79e3e0b9 · 653feffb · 2f0719f4 | Automotive 6d68ad24 · 640b5c68 · 3bc5acfd | Health 2b2e04bf · 65652e89 · 366d01f2 | Travel 10e9952b · 596238f4 · 2ad67dec | Finance 2da3f7e7 · 1c8653bd · 641da1c | Hospitality 7ed41e81 · 2763327d · 1273a750 | IT/SaaS 6d58e0de · 72ae00a7 · 33ca416e.

---

#### Iconography & media

All icons are **inline SVG** (no icon font, no external files). Only **4 unique SVGs** in the entire section:

1. **Testimonial quote mark** — 8×, in the `icon` widget.
   `<svg width="48" height="38" viewBox="0 0 48 38" fill="none">` — two mirrored curly-quote glyphs, single `<path>` `fill="#B6B6B6" fill-opacity="0.35"`. Rendered at `height:24px` via `.elementor-icon svg{height:24px}` (so ~30×24 on screen), left-aligned.

2. **Chip tick** — 48×, in every `icon-list` item.
   `<svg width="26" height="27" viewBox="0 0 26 27" fill="none">` — open circle + checkmark, two `<path>`s both `fill="#8DE112"`. Rendered at `--e-icon-list-icon-size:26px` (20px ≤1024).

3. **Read More arrow** — 8×.
   `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">` — `<rect width="24" height="24" rx="12" fill="#0A3D2A">` + right-arrow `<path stroke="#F2F2F2" stroke-linecap="round" stroke-linejoin="round">`. Dark-green filled circle, light arrow.

4. **Get Free Access arrow** — 8×.
   `<svg width="31" height="32" viewBox="0 0 31 32" fill="none">` — `<rect y="0.93396" width="31" height="31" rx="15.5" fill="#F2F2F2">` + right-arrow `<path stroke="#0A3D2A" …>`. Light-grey filled circle, dark-green arrow.

**Media:** no `<img>` elements. The eight panel photos are container backgrounds (`background-size:cover; background-position:center center`; `background-repeat:no-repeat` added at ≤1024px). Aspect ratio is driven by the container (`min-height:481px` desktop / `550px` ≤1024, width 43% / 100%), so treat them as cover-cropped, not fixed-ratio. Intrinsic dimensions are not recoverable from the CSS — **not set**. See the panel-photo table above for the eight URLs (note Hospitality and IT/SaaS point at `pickyassist.in`, the others at `pickyassist.com`).

**Palette used in this section:** `#F8F9FA` (section bg) · `#FFFFFF` (cards, tabs) · `#0A3D2A` deep forest (tab active/border, headings-secondary, chip text, button outline) · `#14140F` ink (H2s, attribution) · `#4F4F4F` grey (body copy) · `#7ECB2A` leaf (primary CTA, carousel arrows) · `#8DE112` (tick icon — a lighter lime not in the documented token list) · `#F2F2F2` (arrow-glyph / arrow-disc) · `#B6B6B6` @ 35% (quote mark) · `#F8F8F8` (Education photo fallback) · `#02010100` / `#FFFFFF00` (transparent fills) · `#a9d204` (EAEL focus outline).

---

#### Notes for rebuild

1. **Eight separate templates, one shared design.** The panels live in Elementor template posts 1252 / 3599 / 3611 / 3614 / 3617 / 3623 / 3628 / 3631 and are injected as tab content. Their generated CSS is identical except for the photo URL — build one component and pass the image + copy in.
2. **The carousel is vestigial.** Every panel wraps its content in an Elementor Nested Carousel with `slides_to_show:1` and exactly **one** slide. Autoplay (5000 ms), loop, 500 ms speed and arrows are all configured but nothing rotates. For a clean rebuild, drop the swiper entirely and keep the inner `.e-con`; if you keep it, remember `.lowq .elementor-swiper-button{display:none!important}` hides its arrows below 767px only.
3. **Tablet flips the card, not just stacks it.** At ≤1024px `#0b4be71` becomes `column-reverse`, so the **copy appears above the photo** — the photo is not simply pushed below in source order. Don't reproduce this with a plain `flex-direction:column`.
4. **Split rounded corners.** The photo half is `border-radius:6px` (all corners) while the copy half is `0 6px 6px 0`. The photo's right corners therefore stay rounded and overlap the copy card's square left edge. Either accept the seam or use a single wrapper with `overflow:hidden` and `border-radius:6px`.
5. **No card shadow.** There is no shadow on the panel card itself — the only shadows in the section are the 2px chip shadow, the CTA's 9px shadow, and the carousel arrow shadow.
6. **Chips are six one-item lists, not one six-item list.** Each has its own `border-radius:10px` + `box-shadow` on the *widget container*, which is what makes them look like pills. Column gaps are asymmetric by rounding: 10.7px in column 1, 10.74px in column 2, and 7.7px between the two columns.
7. **Fractional design values** appear throughout and are load-bearing for pixel-matching: `7.881px` radius, `5.92px` margin, `14.32px` paddings, `16.108px` / `28.354px` line-heights, `−0.448px` / `−1.827px` / `−1.79px` letter-spacings, `3.5px` button padding.
8. **Tab caret is dead code.** `active-caret-on` is present in the class list but the winning rule sets `li.active:after{display:none}`. Don't draw a triangle.
9. **Tab bar is wrap-and-centre only because of site custom CSS** (`#mytab .eael-tabs-nav ul{flex-wrap:wrap;justify-content:center}` + `li{flex:none}`). Without it EAEL stretches the pills edge-to-edge (`flex:1 1 auto; justify-content:flex-start`).
10. **Tab pane padding differs by breakpoint:** `1em` from EAEL on desktop/tablet, forced to `0` on mobile by `div#mytab .eael-tab-content-item{padding:0}`.
11. **Copy defects to preserve (or fix deliberately):** tab says `Automotive` but the panel H2 and carousel slide title say `Automative`; `TrackInquiry` (missing space); `Chabots` (Health chip); `IT/SaaS` in the tab vs `IT / SaaS` in the H2; the Education quote opens with `“ ` (space after the quote mark); the section H2 has doubled spaces and a space before `!`.
12. **Heading-level / a11y quirks:** the section title is an H2 *and* each of the eight panel titles is also an H2 — nine H2s from one section. The `<li role="tab">` elements carry `aria-expanded="false"` even on the active tab, and `aria-selected` is the only correct state signal. There is no `role="tabpanel"` on the content divs.
13. **Two panel photos are served from `pickyassist.in`** (staging) rather than `pickyassist.com` — Hospitality and IT/SaaS.
14. **Entrance animation:** `fadeInUp` on both the heading block (Elementor "slow" → `animated-slow`) and the tabs wrapper (100 ms delay). Both start with `elementor-invisible`; ensure a no-JS fallback or the section stays hidden.
15. **z-index / positioning:** nothing is absolutely positioned in this section. The testimonial card "floats" purely via `justify-content:flex-end` + `padding-bottom:41px` inside the photo container. `.eael-tabs-nav > ul` has `position:relative; z-index:1`.
16. **Section top margin is 110px at every breakpoint** — only padding is reduced responsively (69/50 → 50/30 → 40/15).


### "Real businesses." case-study carousel

**Purpose / role in the page:** Social-proof band — a horizontally scrolling deck of 10 full-bleed photo cards, each linking to a customer case study, placed between the "Industries" block and the ROI calculator.
**Elementor container id(s):** `#32cf420` (section, `e-con-full e-flex e-con e-parent`) › `#0f66f67` (heading block, `e-con-full animated-slow e-flex elementor-invisible e-con e-child`) + `#cae7ecd` (carousel wrapper, `e-con-full e-flex e-con e-child`) › `#db2a4de` (widget `n-carousel`, `data-widget_type="nested-carousel.default"`)

---

#### Layout

**Section `#32cf420`**

| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--display` | `flex` | — | — |
| `--flex-direction` | `column` | — | — |
| `--gap` / `--row-gap` / `--column-gap` | `0px 0px` / `0px` / `0px` | — | — |
| `--margin` (t/b/l/r) | `0px` all | — | — |
| `--padding-top` | `63px` | `60px` | `20px` |
| `--padding-bottom` | `82px` | `80px` | `50px` |
| `--padding-left / right` | `0px / 0px` | `0px / 0px` | `0px / 0px` |
| background-color | `#F8F9FA` | — | — |
| `--flex-wrap-mobile` | `wrap` | — | — |
| `--container-widget-width` | `100%` | — | — |
| border-radius / box-shadow / min-height | not set | not set | not set |

Full-bleed: the section carries **zero horizontal padding** at every breakpoint, so children run edge-to-edge; the only left inset comes from the carousel widget's own padding.

**Heading block `#0f66f67`**
- `--display:flex`; `--gap:0px 0px`; `--row-gap:0px`; `--column-gap:0px`; all margins `0px`; all paddings `0px`. No `--width` override in `@media(min-width:768px)` → full width of parent.
- `e-con-full` (content width = full). No responsive overrides.
- Inter-widget rhythm comes from the kit rule `.elementor-widget:not(:last-child){margin-block-end:20px}` plus the sub-head's own `18px` top padding — the container gap itself is `0`.

**Carousel wrapper `#cae7ecd`**
- `--display:flex`; `--margin-top:80px`; all other margins `0px`; all paddings `0px`. **No tablet or mobile override — the 80px top margin holds at every breakpoint.**

**Carousel widget `#db2a4de`**

| Property | Desktop | Tablet ≤1024px | Mobile ≤767px |
|---|---|---|---|
| `--e-n-carousel-swiper-slides-to-display` | `4` | `3` | `1` |
| `--e-n-carousel-swiper-offset-size` | `100px` | (inherits `100px`) | (inherits `100px`) |
| `--e-n-carousel-swiper-slides-gap` | `20px` | (inherits `20px`) | (inherits `20px`) |
| `--e-n-carousel-slide-height` | `auto` | — | — |
| `--e-n-carousel-slide-container-height` | `100%` | — | — |
| `> .elementor-widget-container` padding | `0px 0px 0px 50px` | `0px 0px 0px 30px` | (inherits `0px 0px 0px 30px`) |

Widget-level slide skin (applies to every `.swiper-slide > .e-con`):
```css
:where( .elementor-4389 .elementor-element.elementor-element-db2a4de .swiper-slide ) > .e-con {
  background-color:#FFFFFF;
  border-style:solid; border-width:1px 1px 1px 1px; border-color:#E2E2E2;
}
```

**Breakpoints actually found in the CSS:** `@media(max-width:1024px)` (tablet), `@media(max-width:767px)` (mobile), and `@media(min-width:768px)` (used only to carry the card `--width:316px`). Global kit caps: `.e-con{--container-max-width:1140px}` desktop, `1024px` ≤1024, `767px` ≤767 — irrelevant here because every container in this section is `e-con-full`.

**What changes per breakpoint (summary):** 4 → 3 → 1 slides in view; carousel left inset 50px → 30px → 30px; section vertical padding 63/82 → 60/80 → 20/50; H2 56px → 46px → 36px; sub-head 22px → 18px → 18px; card headline 20px → 18px → 18px; card fixed width `316px` at ≥768px → **width falls back to 100% below 768px** (the `--width:316px` rule lives inside `@media(min-width:768px)`).

---

#### Content (verbatim)

**Section heading (H2, `#2297430`)** — raw markup: `Real <span><span>businesses.</span></span> Real <span><span>results.</span></span>`
> Real businesses. Real results.

**Sub-head (`#be458ed`, `<p>`)**
> See how Picky Assist drives growth, saves time, and boosts ROI across industries.

**Card headlines, in slide order (1 → 10):**

1. `+10% More Returning Patients via Automated Follow-ups`
2. `Bizz International tripled counselling volume & reduced lead response time by 40%` *(source markup uses `&amp;` and ends with a trailing newline inside the `<p>`)*
3. `Travel Zappy scaled sales by converting 1,400+ WhatsApp enquiries smarter`
4. ` Nirmal Bang automated support for 500,000+ investors 24/7 with WhatsApp CRM` *(note the **leading space** in the source markup)*
5. `Gold Medal Electricals mastered customer support at scale with WhatsApp automation`
6. `Explorlife Kochi Automates 85% Summer Camp Enquiries`
7. `Mitti Ka Swaad Generated ₹1.7 Lakh Revenue in 17 Days Through WhatsApp Automation`
8. `How Tanwar Music Use 24/7 Automation to Handle 100% of Global Enquiries`
9. `Trason Traders Digitized 12,000+ Farmers and Built a Scalable WhatsApp Commerce Engine`
10. `How Journey Empires Automated 17,500+ Travel Leads into a WhatsApp-Driven Sales System`

**No eyebrow, no industry tags, no body copy, no CTA button, no captions, no stats badges, no image `alt` text exist anywhere in this section.** Each card contains exactly one text node (the headline) and nothing else.

**Accessibility strings emitted by the widget:** carousel root `role="region" aria-roledescription="carousel" aria-label="Carousel" dir="ltr"`; `.swiper-wrapper` `aria-live="off"`; each slide `role="group" aria-roledescription="slide" aria-label="1 of 10" … "10 of 10"`, plus `data-slide="1"…"10"`.

---

#### Components / cards

**Exact count: 10 slides.** Widget `carousel_items` array: `Slide #1` `2e2a54c`, `Slide #2` `f727ac9`, `Slide #3` `4b5ea51`, `Slide #4` `a2f4304`, `Slide #5` `f6a389b`, `Slide #6` `eb35727`, `Slide #7` `6d2bd6a`, `Slide #8` `1d93fab`, `Slide #9` `c3a9a0b`, `Slide #10` `b622dd2`.

> **Scope note:** *Travel Zappy, Nirmal Bang, Gold Medal Electricals, Explorlife Kochi, Mitti Ka Swaad, Tanwar Music, Trason Traders and Journey Empires* are all present. **JBC Express, Haifabz and CJ Farms are NOT in this carousel** — they live in a different block earlier on the page (logo/review strip around `outline.txt` lines 751–780, `/case-study/jbc-express-freight/`, `/case-study/haifabz/`, and the CJ Farms review image). This carousel's other two cards are **Yana IVF** (slide 1) and **Bizz International** (slide 2).

**Per-card anatomy (identical for all 10):**

```
div.swiper-slide[data-slide=n]
 ├─ a.eael-wrapper-link-<cardid>.--eael-wrapper-link-tag[href]   ← empty <a>, 0×0, EAEL wrapper-link hook
 └─ <div|a>.elementor-element-<cardid>.e-con-full.e-flex.e-con.e-child   ← THE CARD (bg photo)
      └─ div.elementor-element-<innerid>.e-con-full.e-flex.e-con.e-child ← text stack
           └─ div.elementor-widget-heading  →  <p class="elementor-heading-title elementor-size-default">
```

**Card box styling (identical on all 10 outer containers):**
```css
--display:flex;
--min-height:403px;
--justify-content:flex-end;      /* headline pinned to card bottom */
--gap:0px 0px; --row-gap:0px; --column-gap:0px;
border-style:none; --border-style:none;
--border-radius:16px 16px 16px 16px;
--padding-top:30px; --padding-bottom:30px;
--padding-left:20px; --padding-right:20px;
/* background */
background-image:url(<per-card photo>);
background-position:center center;
background-size:cover;
/* @media(min-width:768px) */
--width:316px;
```
No box-shadow. No hover transform, no hover background, no transition — **zero `:hover` rules exist for any card id.**

**Inner text container (identical, except slide 1):**
```css
--display:flex; --flex-direction:column;
--container-widget-width:100%; --container-widget-height:initial;
--container-widget-flex-grow:0; --container-widget-align-self:initial;
--flex-wrap-mobile:wrap;
--padding-top:0px; --padding-bottom:0px; --padding-left:0px; --padding-right:0px;
```
Slide 1's inner container `#b0fdecb` additionally sets `--overflow:hidden`. The other nine do not.

**Full instance table**

| # | Card container | Inner container | Heading widget | href | Background image (all `center center` / `cover`) | Headline colour |
|---|---|---|---|---|---|---|
| 1 | `#35dcd97` (renders as `<div>`) | `#b0fdecb` | `#30ea8cd` | `/health-yana-ivf/` | `https://pickyassist.in/wp-content/uploads/2025/08/Frame-427321887-optimized.png` | `#FFFFFF` |
| 2 | `#e78f6ca` (renders as `<div>`) | `#6c4a559` | `#e62b34d` | `/case-study/bizz-international/` | `https://pickyassist.in/wp-content/uploads/2026/03/Untitled-design-18-optimized.png` | `#F2F2F2` |
| 3 | `#ac27afd` (renders as `<a>`) | `#dc5cc2f` | `#6492d02` | `/case-study/travel-zappy/` | `https://pickyassist.in/wp-content/uploads/2026/03/Untitled-design-20-optimized.png` | `#F2F2F2` |
| 4 | `#7ca00fa` (renders as `<a>`) | `#fc802f1` | `#77e431e` | `/case-study/nirmal-bang/` | `https://pickyassist.in/wp-content/uploads/2026/03/Untitled-design-19-optimized.png` | `#F2F2F2` |
| 5 | `#00bf345` (renders as `<a>`) | `#ea86e46` | `#964768f` | `/case-study/gold-medal-electricals/` | `https://pickyassist.in/wp-content/uploads/2026/03/Untitled-design-21-optimized.png` | `#F2F2F2` |
| 6 | `#df7fec0` (renders as `<a>`) | `#d077c99` | `#e0c1d1e` | `/case-study/explorlife-kochi/` | `https://pickyassist.in/wp-content/uploads/2026/05/summercamp-home-optimized.png` | `#F2F2F2` |
| 7 | `#3d43e8e` (renders as `<a>`) | `#35de65c` | `#96ef7eb` | `/case-study/mitti-ka-swaad-case-study/` | `https://pickyassist.in/wp-content/uploads/2026/05/Mitti-Ka-Swaad-bg-1-optimized.png` | `#F2F2F2` |
| 8 | `#439465d` (renders as `<a>`) | `#9267597` | `#c9f48cc` | `/case-study/tanwar-music-case-study/` | `https://pickyassist.in/wp-content/uploads/2026/05/thanwar-music-optimized.png` | `#F2F2F2` |
| 9 | `#8c159b2` (renders as `<a>`) | `#70abd80` | `#7da6c55` | `/case-study/trason-traders-case-study/` | `https://pickyassist.in/wp-content/uploads/2026/05/tarsontraders-optimized.png` | `#F2F2F2` |
| 10 | `#52d970c` (renders as `<a>`) | `#621daa3` | `#5182468` | `/case-study/journey-empires/` | `https://pickyassist.in/wp-content/uploads/2026/06/journey-empire-optimized.png` | `#F2F2F2` |

---

#### Buttons & interactive elements

There are **no button widgets** in this section. The only interactive elements are the 10 whole-card links.

| Label | Type | Target href | Default style | Hover/active/focus style | Animation/transition |
|---|---|---|---|---|---|
| (card 1) `+10% More Returning Patients via Automated Follow-ups` | Whole-card link (EAEL Wrapper Link) | `/health-yana-ivf/` | Card = 316px × min-height 403px, radius 16px, `background:#FFFFFF` under a `cover` photo, `border-style:none`, padding 30/20/30/20, headline bottom-left in `#FFFFFF` 20/24 | none defined | none defined |
| (card 2) `Bizz International tripled counselling volume & reduced lead response time by 40%` | Whole-card link | `/case-study/bizz-international/` | same, headline `#F2F2F2` | none defined | none defined |
| (card 3) `Travel Zappy scaled sales by converting 1,400+ WhatsApp enquiries smarter` | Whole-card link | `/case-study/travel-zappy/` | same | none defined | none defined |
| (card 4) ` Nirmal Bang automated support for 500,000+ investors 24/7 with WhatsApp CRM` | Whole-card link | `/case-study/nirmal-bang/` | same | none defined | none defined |
| (card 5) `Gold Medal Electricals mastered customer support at scale with WhatsApp automation` | Whole-card link | `/case-study/gold-medal-electricals/` | same | none defined | none defined |
| (card 6) `Explorlife Kochi Automates 85% Summer Camp Enquiries` | Whole-card link | `/case-study/explorlife-kochi/` | same | none defined | none defined |
| (card 7) `Mitti Ka Swaad Generated ₹1.7 Lakh Revenue in 17 Days Through WhatsApp Automation` | Whole-card link | `/case-study/mitti-ka-swaad-case-study/` | same | none defined | none defined |
| (card 8) `How Tanwar Music Use 24/7 Automation to Handle 100% of Global Enquiries` | Whole-card link | `/case-study/tanwar-music-case-study/` | same | none defined | none defined |
| (card 9) `Trason Traders Digitized 12,000+ Farmers and Built a Scalable WhatsApp Commerce Engine` | Whole-card link | `/case-study/trason-traders-case-study/` | same | none defined | none defined |
| (card 10) `How Journey Empires Automated 17,500+ Travel Leads into a WhatsApp-Driven Sales System` | Whole-card link | `/case-study/journey-empires/` | same | none defined | none defined |

No icons on any link. No `target="_blank"`, no `rel`. No letter-spacing/padding of their own beyond the card box above.

**Carousel / Swiper settings** (verbatim from `data-settings` on `#db2a4de`):

| Setting | Value |
|---|---|
| `slides_to_show` | `4` (desktop) |
| `slides_to_show_tablet` | `3` |
| `slides_to_show_mobile` | `1` |
| `slides_to_scroll` | `1` |
| `slides_to_scroll_tablet` | `1` |
| `image_spacing_custom` (gap) | `20px`; tablet & mobile values empty → **20px everywhere** |
| `offset_sides` | `right` (adds `.offset-right` to `.e-n-carousel.swiper` at runtime) |
| `offset_width` | `100px`; tablet & mobile empty → **100px everywhere** |
| `autoplay` | `yes` |
| `autoplay_speed` | `4000` (ms between slides) |
| `pause_on_hover` | `yes` |
| `pause_on_interaction` | `yes` |
| `infinite` (loop) | `yes` |
| `speed` (transition) | `500` ms |
| Arrows | **Not rendered.** No `.elementor-swiper-button-prev/next` markup exists inside this widget (the sibling carousel `#1808` on the same page *does* render them, so the omission is deliberate). |
| Pagination dots | **Not rendered.** No `.swiper-pagination` element exists anywhere in the captured DOM. |
| Direction | `dir="ltr"` |

So on this carousel there is **no arrow styling and no dot styling to document** — navigation is drag/swipe + autoplay only.

**Scroll animation:** heading block `#0f66f67` carries `class="… animated-slow … elementor-invisible …"` with `data-settings="{"animation":"fadeInUp"}"` → Elementor entrance animation **fadeInUp, "Slow" duration, no delay**. The carousel wrapper `#cae7ecd` and the carousel widget have **no** entrance animation. (Elementor's `animations.min.css` was not part of the capture, so the literal `animation-duration` for `.animated-slow` is not in these files.)

No tabs, accordions, popups/modals, sticky behaviour, counters, marquees, video embeds or lightboxes in this section.

---

#### Typography

| Role | Element | Family | Size (desktop / tablet / mobile) | Weight | Line-height | Letter-spacing | Colour | Transform |
|---|---|---|---|---|---|---|---|---|
| Section H2 — base words ("Real … Real …") | `#2297430 .elementskit-section-title` | `"Inter Tight", Sans-serif` | `56px` / `46px` / `36px` | `400` | `67.2px` / `67.2px` (not overridden) / `46px` | `-1.827px` | `#14140F` | none |
| Section H2 — emphasised words ("businesses." / "results.", inside nested `<span><span>`) | `… .elementskit-section-title span:last-child`, `… > span` | `"Inter Tight", Sans-serif` | `56px` / `46px` / `36px` | `500` | `67.2px` / `67.2px` / `46px` | `-2px` | `#14140F` (hover also `#14140F` — no change) | none |
| — | H2 extras | `margin:0px 0px 0px 0px`, **`word-spacing:5px`**, wrapper class `text_center` (centre-aligned) | | | | | | |
| Sub-head | `#be458ed` (`<p>`) | `"Inter Tight", Sans-serif` | `22px` / `18px` / `18px` | `400` | not set | `-0.22px` | `#4F4F4F` | none; `text-align:center`; `width:100%; max-width:100%`; widget-container padding `18px 0 0 0` (desktop/tablet) → `18px 10px 0 10px` (mobile); `p{margin-block-end:0px}` |
| Card headline (slide 1) | `#30ea8cd .elementor-heading-title` | `"Inter Tight", Sans-serif` | `20px` / `18px` / `18px` | `400` | `24px` | `-0.2px` | `#FFFFFF` | none; `text-align:left`; widget-container `margin:0; padding:0` |
| Card headline (slides 2–10) | `#e62b34d`, `#6492d02`, `#77e431e`, `#964768f`, `#e0c1d1e`, `#96ef7eb`, `#c9f48cc`, `#7da6c55`, `#5182468` | `"Inter Tight", Sans-serif` | `20px` / `18px` / `18px` | `400` | `24px` | `-0.2px` | `#F2F2F2` | none; `text-align:left`; widget-container `margin:0; padding:0` |

Card headlines are rendered as `<p class="elementor-heading-title elementor-size-default">`, **not** as `<h3>` — the heading widget's HTML tag is set to `p` on all ten.

Global kit defaults that these rules override: `--e-global-typography-primary-font-family:"Inter Tight"` / weight `600`; `.elementor-widget-heading .elementor-heading-title{color:var(--e-global-color-primary)}` (= `#78CA0D`) — fully overridden per element.

---

#### Iconography & media

- **Icons: none.** No `<i>`, no `e-font-icon-svg`, no inline SVG anywhere in this section (the arrow chevron SVGs on the page belong to the *other* carousel).
- **Images: none as `<img>` elements.** All ten card visuals are CSS `background-image` on the card container. Therefore **no `alt`, no `srcset`, no intrinsic `width`/`height` attributes exist** for them.
- Every card background: `background-position:center center; background-size:cover;` → effectively `object-fit: cover` behaviour, cropped to the card box.
- Card box aspect: `316px × ≥403px` (≈ 0.784 : 1, portrait) at ≥768px; full-width × ≥403px below 768px.
- Image paths (note the **`pickyassist.in`** host, not `pickyassist.com` used elsewhere on the page) — see the instance table above. File naming pattern: `Untitled-design-18/19/20/21-optimized.png` for the four 2026/03 cards, descriptive slugs for the rest, all `-optimized.png`.

---

#### Notes for rebuild

1. **Full-bleed with a one-sided inset.** `#32cf420` has `padding-left/right: 0` at every breakpoint. The carousel's only inset is the widget-container `padding-left` (`50px` desktop, `30px` tablet+mobile) and Swiper's `offset_sides:right` / `offset_width:100px`, which reserves 100px at the right edge so the next card peeks in. The right edge of the track is therefore never flush with the viewport.
2. **`border-style:none` beats the widget's slide border.** The widget emits `:where(… .swiper-slide) > .e-con{border-style:solid;border-width:1px;border-color:#E2E2E2}` — but `:where()` has zero specificity, and every card's own rule sets `border-style:none`. **No 1px border is actually visible.** Likewise the widget's `background-color:#FFFFFF` sits underneath a `cover` photo and never shows. Reproduce the values but expect no visual border.
3. **Fixed 316px card inside a fluid slide.** `--width:316px` is wrapped in `@media(min-width:768px)`, so at ≥768px the card is a fixed 316px box left-aligned inside a Swiper slide whose width is `(track − gaps) / slides-to-display`. On wide viewports the slide is wider than 316px, so the visual gutter between cards grows beyond the nominal 20px. Below 768px the `--width` rule drops out and the card fills the slide.
4. **Mixed tag rendering for the card wrapper.** Slides 1–2 render the card container as `<div data-eael-wrapper-link="…">`; slides 3–10 render it as `<a data-eael-wrapper-link="…">` **with no `href` of its own**. In both cases an empty sibling `<a class="eael-wrapper-link-<id> --eael-wrapper-link-tag" href="…">` immediately precedes the card and Essential Addons' Wrapper Link JS wires the click. There is **no CSS at all** for `.eael-wrapper-link*` in the captured stylesheets — the anchor is invisible/zero-size and purely a JS hook. For a clean rebuild, just make the card itself an `<a href>`.
5. **Slide 1 breaks the pattern twice:** its href is `/health-yana-ivf/` (no `/case-study/` prefix, unlike the other nine) and its headline colour is pure `#FFFFFF` while every other card uses `#F2F2F2`. Its inner text container is also the only one with `--overflow:hidden`.
6. **Copy quirks to preserve if copying verbatim:** slide 4's headline has a **leading space**; slide 2's headline has a **trailing newline** inside the `<p>` and uses `&amp;`.
7. **Headline pinned to the bottom** via `--justify-content:flex-end` on the card (a column flex box with `min-height:403px`), inside 30px vertical / 20px horizontal padding. There is no scrim/overlay gradient — legibility depends entirely on the artwork, which is why the two darkest-topped cards use near-white text on a photo with no protection layer.
8. **No hover, focus or transition styles exist for any element in this section** — cards are static on hover. If the rebuild needs affordance, it must be added (none is specified here).
9. **No custom CSS ID or class** is set on `#32cf420`, `#0f66f67`, `#cae7ecd` or `#db2a4de`. The page's global custom CSS blocks keyed to `div#bxxs`, `div#mytab`, `.lowq`, `.moveab` (box-shadow, carousel padding, arrow repositioning, arrow hiding on mobile) target **other** carousels and do **not** apply here.
10. **Autoplay is on** (4000ms dwell, 500ms transition, loop on, pauses on hover and after user interaction) with **no visible controls** — no arrows, no dots. Consider a11y implications; the widget does emit `role="region"`, `aria-roledescription="carousel"`, per-slide `aria-label="n of 10"` and `aria-live="off"`.
11. **Section background `#F8F9FA`** and **border token `#E2E2E2`** are not members of the documented brand palette — they are one-off near-white greys used only here.
12. Card artwork is served from **`pickyassist.in`** while the rest of the page's media is on `pickyassist.com`; migrate/normalise these URLs on rebuild.
13. `z-index`, absolute positioning and decorative shapes: **none used** in this section (unlike the sibling carousel earlier on the page, whose slides use `"position":"absolute"` on the inner container).


### "What costs now Vs ROI" calculator block

**Purpose / role in the page:** An interactive lead-economics calculator that converts five user inputs into a red "Without Picky Assist" revenue-loss column and a green "With Picky Assist" revenue-boost column, closing on a photo-backed price tile that reframes the subscription cost as trivial against the recovered revenue.

**Elementor container id(s):**

```
#488f3d1  (e-con-full, e-parent — section wrapper)
└ #e85f2b4  (gradient card — the whole block sits on one mint gradient panel)
  ├ #f330d0e  (heading row, fadeInUp)
  │  └ #a722b6c  elementskit-heading — "What costs now Vs ROI"
  ├ #266b8af  (sub-copy row, fadeInUp)
  │  ├ #1211d39  text-editor
  │  └ #d5d8a3e  text-editor
  └ #1e8feab  (calculator + results, fadeInUp)
     ├ #fa91ad9  (white input-form card, 90% width, centred)
     │  └ #6073bd0
     │     └ #81abb64  html widget  →  <div id="leadcalculator">
     └ #2bffa1e  (white results card, class "resultx", row → 2 columns)
        ├ #4694e11  ("Without Picky Assist" column)
        │  ├ #cba6c59  heading
        │  ├ #e582584  (red card 1)   → #45fd263, #7b969bd, #0d64aa3, #33feb1b, #fd55d91, #6bb1d8a
        │  ├ #b57b37a  (red card 2)   → #e27c0be, #6da2878, #6e95a18, #45dee57, #12f1bee, #846eb49
        │  └ #f79d4ef  (red card 3)   → #c296416, #b88501d, #8df0bfb
        └ #ead39e2  ("With Picky Assist" column)
           ├ #11d8965  heading
           ├ #97269ed  (green card)
           │  ├ #3787fe5 icon-box, #5d36e76 / #2d9dea0 money, #57e43b1 heading, #d028c3b icon-list
           │  └ #74472c4  (photo price tile)
           │     ├ #5ec3987, #510218b / #9e081a2, #ead71d3
           │     └ #126dc47 → #a6103cc (Book a Live Demo), #ec50b54 (Get Free Access)
           └ #6978584 → #feb90f0  (disclaimer footnote)
```

---

#### Layout

**Breakpoints found in the compiled page CSS:** desktop (no query), tablet `@media (max-width:1024px)`, mobile `@media (max-width:767px)`, plus two width-only zones (`min-width:768px` and `max-width:767px`). The hand-written theme CSS adds one non-Elementor breakpoint: `@media only screen and (min-width:768px) and (max-width:1010px)`.

##### #488f3d1 — section wrapper
| Property | Desktop | Tablet ≤1024 | Mobile ≤767 |
|---|---|---|---|
| display | flex | — | — |
| flex-direction | column | — | — |
| margin | `156px 0 0 0` | — | `70px 0 0 0` |
| padding | `0 50px` | `0 30px` | `0 10px` |
| container-widget-width | 100% | — | — |
| flex-wrap-mobile | wrap | — | applies |
| max-width | not set (`e-con-full` → full bleed) | | |

##### #e85f2b4 — gradient panel
- `display:flex`, direction column (Elementor default), `--gap: 0px 0px` (row-gap 0, column-gap 0).
- `--border-radius: 20px 20px 20px 20px`.
- `--margin: 0`.
- padding: **desktop** `69px 30px`; **tablet** inherits desktop; **mobile** `50px 10px`.
- Background: `background-color:transparent; background-image:linear-gradient(289deg, #F0FFF8 0%, #D4FFEA 100%);` — no overlay, no shadow, no min-height.

##### #f330d0e / #266b8af — heading + sub-copy rows
- Both `display:flex`, padding `0` on all sides, no gap declared → Elementor kit default gap `--widgets-spacing: 20px 20px`.
- Both carry `class="animated-slow elementor-invisible"` + `data-settings='{"animation":"fadeInUp"}'`.

##### #1e8feab — calculator + results wrapper
- `display:flex`, column (default), no gap declared → kit default `20px 20px`.
- margin-top: **desktop/tablet** `61px`; **mobile** `30px`. padding `0`.
- Also `animated-slow elementor-invisible` + `fadeInUp`.

##### #fa91ad9 — white input-form card
| Property | Desktop | Tablet ≤1024 | Mobile ≤767 |
|---|---|---|---|
| display / direction | flex / **row** | — | — |
| `--width` | **90%** (`@media min-width:768px`) | 90% (inherits) | **100%** |
| `--align-self` | **center** (`.e-con` rule) | — | — |
| container-widget-height / flex-grow / align-self | `100%` / `1` / `stretch` | — | — |
| flex-wrap-mobile | wrap | — | applies |
| border-radius | `15px 15px 15px 15px` | — | — |
| padding | `30px 30px 30px 30px` | `30px 15px 30px 15px` | `10px 0 30px 0` |
| background | `#FFFFFF` | — | — |
| gap | not declared → kit default `20px 20px` | | |
| box-shadow / border | not set | | |

##### #6073bd0 — inner wrapper
- `display:flex` only. No padding, gap, background, radius. `#81abb64` (the HTML widget) has **no CSS of its own**.

##### #2bffa1e — results card (`.resultx`)
| Property | Desktop | Tablet ≤1024 | Mobile ≤767 |
|---|---|---|---|
| display / direction | flex / **row** | — | — |
| container-widget-height / flex-grow / align-self | `100%` / `1` / `stretch` | — | — |
| flex-wrap-mobile | wrap | — | applies → the two columns **stack** |
| border-radius | `15px 15px 15px 15px` | — | — |
| padding | `30px 30px 30px 30px` | `30px 15px 30px 15px` | `30px 0 30px 0` |
| background | `#FFFFFF` | — | — |
| gap | not declared → kit default `20px 20px` | | |
| `--width` | not set → 100% | | |

##### #4694e11 / #ead39e2 — the two comparison columns
- Both are `--display:flex` only (column direction, kit default `20px 20px` gap). **Neither has a `--width`**, so with Elementor's `width:var(--width,100%)` + equal shrink they render as a **50 / 50 split** on desktop and tablet, stacking on mobile.
- `#ead39e2` gains `--margin: 20px 0 0 0` at ≤767px.

##### #e582584 / #b57b37a / #f79d4ef — the three red "Without" cards (identical box)
```
--display: flex;                       /* column */
--gap: 10px 10px; --row-gap:10px; --column-gap:10px;
border-style: solid;  border-width: 1px 1px 1px 1px;
border-color: #F9C8C8;
--border-radius: 15px 15px 15px 15px;
--padding: 35px 15px 35px 15px;
background-color: #FDEBEB;
```
No responsive override, no hover, no shadow, no min-height.

##### #97269ed — the green "With" card
```
--display: flex;                       /* column */
--gap: 10px 10px;
border-style: solid;  border-width: 1px;
border-color: #BDE1C9;
--border-radius: 15px 15px 15px 15px;
--padding: 25px 15px 25px 15px;
background-color: #E7F4EB;
background-image: url("https://pickyassist.in/wp-content/uploads/2025/11/372c1f213cbb508be61e5ffdbe6af232b0b5f416-optimized.png");
background-position: 109% 0px;   /* deliberately bleeds off the right edge */
background-repeat: no-repeat;
background-size: 20% auto;       /* tablet: 109% 0px (unchanged) · mobile: 27% auto */
```

##### #74472c4 — the photo price tile (nested **inside** #97269ed)
```
--display: flex;                       /* column */
--gap: 10px 10px;
--border-radius: 15px 15px 15px 15px;
--padding: 30px 20px 30px 20px;
background-image: url("https://pickyassist.in/wp-content/uploads/2025/11/3caa415fb966de69065d9b1008177f2be11204c4-optimized.jpg");
background-position: center center; background-repeat: no-repeat; background-size: cover;
```
No border, no shadow, no responsive override.

##### #126dc47 — button row
| Property | Desktop | Tablet ≤1024 | Mobile ≤767 |
|---|---|---|---|
| direction | **row** | **column** | column |
| justify-content | center | — | — |
| align-items | center | — | — |
| container-widget-width | `calc( ( 1 - var(--container-widget-flex-grow) ) * 100% )` | `100%` | — |
| flex-grow / align-self | `1` / stretch | `0` / initial | — |

##### #6978584 — disclaimer strip
- `--display:flex`, `--padding: 10px 0 10px 0`. No background, no border.

##### `#leadcalculator` internal grid (hand-written CSS, not Elementor)
Float-based, **not** flex/grid:

| Selector | Desktop | 768–1010px | ≤767px |
|---|---|---|---|
| `.col-6` | `width:50%; float:left; padding:0 15px` | `width:100%` | `width:100%; padding:0; margin-top:25px` |
| `.col-4` | `width:33.3333%; float:left; padding:0 15px; margin-top:25px` | `width:100%` | `width:100%; padding:0` |
| `.col-12` | `width:100%; float:left; padding:0 15px` | — | `width:100%; padding:0` |

Row 1 = two `.col-6` (Monthly Leads, Average Deal Size). Row 2 = three `.col-4` (Conversion Rate, Missed Leads, No Re-engagement). Row 3 = one `.col-12` (submit button). There is **no clearfix or `overflow:hidden` on `#leadcalculator`** — the floats are only contained because the Elementor parent `#6073bd0` is a flex container.

---

#### Content (verbatim)

**Section heading (H2, #a722b6c):**
> What costs now Vs ROI

**Sub-copy line 1 (#1211d39, `<p>`):**
> Fill in the details below to reveal your growth & ROI with Picky Assist 👇

**Sub-copy line 2 (#d5d8a3e, `<p>`):**
> “Because it’s not about the cost. It’s about what you gain back.”

*(Curly quotes U+201C/U+201D and curly apostrophe U+2019 in the source: `&#8220; … &#8217; … &#8221;`)*

**Calculator form (#leadcalculator) — labels and inline sentence fragments, in DOM order:**

| Label | Inline sentence (input shown as `[…]`) | Input class | Default value |
|---|---|---|---|
| `Monthly Leads:` | `I receive [500] leads per month` | `.leads` | `500` |
| `Average Deal Size:` | `My average deal size is  ₹ [5000]` / `My average deal size is  $ [5000]` | `.dealSize` | `5000` |
| `Conversion Rate (%):` | `with [10] % Conversion rate` | `.conversionRate` | `10` |
| `Missed Leads (%):` | `[30] % Missed leads` | `.missedLeads` | `30` |
| `No Re-engagement (%):` | `[40] % No re-engagement` | `.reEngagement` | `40` |

Currency markers inside the Average Deal Size line are two sibling spans, each with a leading `&nbsp;`:
`<span class="inr_curr">&nbsp; ₹ </span><span class="USD_curr" style="display:none">&nbsp; $ </span>`

**Submit button label:**
> Show My Revenue Boost

**"Without Picky Assist" column (#4694e11):**

Column heading (H2, #cba6c59):
> Without Picky Assist

Card 1 (#e582584):
- Icon-box title (H3): `30% leads = 150 missed leads` — markup `<span class="missedPercent">30</span>% leads = <span class="missedCount">150</span> missed leads`
- `Go Cold due to Poor Follow-up`  *(trailing space in source)*
- `₹ 75,000 / Month`  (INR variant) — `₹ <div class="d-inline missedLossAmount">75,000</div> <span><span>/ Month</span></span>`
- `$ 75,000 / Month`  (USD variant)
- `Potential revenue loss`
- `Based on 10% Conversion Rate (15  Closed Deals)` — markup `Based on <b><span>10</span>% </b>Conversion Rate (<b><span>15 </span></b> Closed Deals)`

Card 2 (#b57b37a):
- Icon-box title (H3): `40% customers never return` — `<span class="reengagePercent">40</span>% customers never return`
- `Without Reengagement ` *(trailing space in source)*
- `₹ 10,000 / Month` / `$ 10,000 / Month`
- `Potential revenue loss`
- `Based on conversion rate (20 Return Customers)` — `Based on conversion rate (<b><span>20</span> Return Customers</b>)`

Card 3 (#f79d4ef):
- Icon-box title (H3): `Total potential revenue loss`
- `₹ 85,000 / Month` / `$ 85,000 / Month`

**"With Picky Assist" column (#ead39e2):**

Column heading (H2, #11d8965):
> With Picky Assist

Green card (#97269ed):
- Icon-box title (H3): `Boosted revenue ` *(trailing space in source)*
- `₹ 85,000 / Month` / `$ 85,000 / Month`
- `With includes & features`
- Inline feature list (9 items, in order):
  1. `WhatsApp Business API`
  2. ` Nocode Chatbot Builder` *(leading space in source)*
  3. `Teambox`
  4. `Conversational CRM`
  5. `Workflow & Funnel`
  6. `WhatsApp Payment`
  7. `WhatsApp Commerce`
  8. `Meta ROI Tracker ` *(trailing space in source)*
  9. `Connectors`

Price tile (#74472c4):
- `It cost you`
- `₹ 4,999 / Month` — `<div class="d-inline recommendedPlan">₹ 4,999</div> <span class="planDuration"> <span><span>/ Month</span></span></span>`
- `$ 49 / Month` — same structure with `$ 49`
- `And your mindset to implement & grow`
- Buttons: `Book a Live Demo` · `Get Free Access`

**Disclaimer footnote (H2, #feb90f0) — verbatim:**
> *The above calculation assumes standard follow-up benchmarks and may vary by industry and implementation. Results improve significantly when you follow our best practices.

**Alt text:** the only `<img>` in the section is the calculator-button icon — `<img decoding="async" src="/wp-content/uploads/2025/11/cal-optimized.png" />` — it has **no `alt` attribute at all** (not even `alt=""`), and no `width`/`height`/`srcset`.

---

#### Components / cards

##### A. Red "Without Picky Assist" tiles — exactly **3**

| # | Container | Icon | Title (H3) | Sub-label | Money figure | Footnote |
|---|---|---|---|---|---|---|
| 1 | #e582584 | 40×26 down-trend SVG, `fill="#EC3B3B"` | `30% leads = 150 missed leads` | `Go Cold due to Poor Follow-up` | `₹/$ 75,000 / Month` | `Based on 10% Conversion Rate (15 Closed Deals)` |
| 2 | #b57b37a | same 40×26 SVG, `fill="#EC3B3B"` | `40% customers never return` | `Without Reengagement` | `₹/$ 10,000 / Month` | `Based on conversion rate (20 Return Customers)` |
| 3 | #f79d4ef | **none** (empty icon slot) | `Total potential revenue loss` | — | `₹/$ 85,000 / Month` | — |

Box styling (identical for all 3): `background #FDEBEB`, `border 1px solid #F9C8C8`, `border-radius 15px`, `padding 35px 15px`, `gap 10px`, no shadow, **no hover transform or transition of any kind**.

Icon-box anatomy: widget classes `elementor-position-left elementor-tablet-position-top elementor-mobile-position-top elementor-view-default`; per-element `--align-self:center` on the widget, and `.elementor-icon-box-wrapper { align-items:center; text-align:center }` on cards 1 & 2. Card 3's wrapper only gets `text-align:center` (no `align-items`) because it has no icon. Icon size/spacing are **not set** — the SVG renders at its intrinsic 40×26 (45×29 for the green one).

Down-trend SVG path (cards 1 & 2, identical):
`M36 16V19.2L19 2.2L12 9.2L2.8 0L0 2.8L12 14.8L19 7.8L33.2 22H30V26H40V16H36Z`

##### B. Green "With Picky Assist" tile — exactly **1** (#97269ed)
- Icon: 45×29 up-trend SVG, `fill="#7ECB2A"`, path `M40.5 11.1538V7.58462L21.375 26.5462L13.5 18.7385L3.15 29L0 25.8769L13.5 12.4923L21.375 20.3L37.35 4.46154H33.75V0H45V11.1538H40.5Z`
- Title `Boosted revenue`, money `₹/$ 85,000 / Month` in **#7ECB2A**, sub-label `With includes & features`, then the 9-item inline feature list, then the nested price tile.
- Box: `background #E7F4EB` + decorative PNG bleeding past the right edge at `109% 0px / 20% auto`, `border 1px solid #BDE1C9`, `radius 15px`, `padding 25px 15px`, `gap 10px`. No hover state.

##### C. Price tile — exactly **1** (#74472c4), nested inside the green card
- Photo background (`3caa415f…-optimized.jpg`, `cover`, `center center`), radius 15px, padding `30px 20px`, gap 10px.
- Anatomy top→bottom: `It cost you` (26px/700 #ECECEC) → `₹ 4,999 / Month` **or** `$ 49 / Month` (38px/700 #FFFFFF, "/ Month" 20px/700 forced `#fff !important`) → `And your mindset to implement & grow` (20px/400 #FFFFFF) → button row.

##### D. Feature icon-list (#d028c3b) — exactly **9** inline chips
- `elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width`, `<ul class="elementor-icon-list-items elementor-inline-items">`.
- Spacing: `margin-inline: calc(7px/2)` per item, `margin-inline: calc(-7px/2)` on the UL, separator pseudo at `inset-inline-end: calc(-7px/2)`.
- `--e-icon-list-icon-align: right`; `--e-icon-list-icon-margin: 0 0 0 calc(var(--e-icon-list-icon-size, 1em) * 0.25)`; `--icon-vertical-align: center`.
- Icon 1 (WhatsApp Business API) is a true vector: 20×20 viewBox, `<path fill="#353535">`. **Icons 2–9 are raster PNGs embedded as base64 inside `<svg><rect fill="url(#pattern0_503_xxxx)">` pattern/`<use>`/`<image>` structures**, 21×21 viewBox, source rasters 128×128 (items 2,3,4,7,9), 64×64 (items 5,8) and 32×32 (item 6), `preserveAspectRatio="none"`. Pattern ids: `pattern0_503_1266, _1270, _1273, _1276, _1280, _1283, _1288, _1294`.
- No `--e-icon-list-icon-size` is set, so Elementor's `1em` default applies (= 15px, the list font-size); the intrinsic `width="20|21"` attributes are overridden by that.
- Transitions: `.elementor-icon-list-icon i { transition: color .3s }`, `.elementor-icon-list-icon svg { transition: fill .3s }`, `.elementor-icon-list-text { transition: color .3s }` — but **no hover rule is defined**, so nothing actually animates.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Show My Revenue Boost` | primary (native `<button>` in HTML widget) | none — `onclick="calculateROI()"` | `background:#7ECB2A; color:#fff; border-color:#7ECB2A;` (no `border-width`/`border-style` declared → UA button border retained, tinted), `width:100%`, `margin-top:25px`, `border-radius:7px`, `display:flex; align-items:center; justify-content:center`, `padding:16px 10px`, Inter Tight **21px / 700** (→ **18px** ≤767px). Icon = `<img src="/wp-content/uploads/2025/11/cal-optimized.png">` **before** the label, `margin-right:15px` | **none defined** | none |
| `Book a Live Demo` | secondary / outline (`elementskit-btn whitespace--normal`) | **`href=""`** (empty) — click is intercepted by JS; widget carries class `popmake-4436` | `background-color:#FFFFFF; padding:7px 8px 7px 18px; font-family:"Inter Tight"; font-size:18px (→16px ≤767px); font-weight:400; color:#0A3D2A; fill:#0A3D2A; border:1px solid #0A3D2A; border-radius:50px;` · `justify-content:center` · icon after label, `font-size:24px`, `margin-left:5px` (RTL: `margin-right:5px`) | `background-color:#FFFFFF; color:#7ECB2A; fill:#7ECB2A; border-color:#FFFFFF` (border effectively disappears on hover) | none declared |
| `Get Free Access` | primary filled (`elementskit-btn whitespace--normal`, widget class **`shine`**) | `https://app.pickyassist.com/signup/` · `target="_blank"` | `background-color:#7ECB2A; padding:3.5px 6px 3.5px 15px; font-family:"Inter Tight"; font-size:18px (→16px ≤1024px); font-weight:500; color:#FFFFFF; fill:#FFFFFF; border:1px solid #7ECB2A; border-radius:50px; box-shadow:0px 0px 9px 0px rgba(0,0,0,0.32);` · icon after label, `font-size:31px`, `margin-left:10px` | `color:#ffffff; fill:#ffffff` (no visible change) | **`.shine` sweep**: `a.elementskit-btn{position:relative;overflow:hidden}` + `:before{content:'';position:absolute;top:0;left:-100%;width:60%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,0.6),transparent);transform:skewX(-25deg);animation:shine 1.5s linear infinite;opacity:1;z-index:auto}` with `@keyframes shine{0%{left:-100%}100%{left:120%}}` |

**Button icon SVGs (verbatim):**
- *Book a Live Demo* — `<svg width="24" height="24" viewBox="0 0 24 24"><rect width="24" height="24" rx="12" fill="#0A3D2A"/><path d="M16 12.333H7M16 12.333C16 13.2115 12.875 15.6665 12.875 15.6665M16 12.333C16 11.4545 12.875 9 12.875 9" stroke="#F2F2F2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
- *Get Free Access* — `<svg width="31" height="32" viewBox="0 0 31 32"><rect y="0.93396" width="31" height="31" rx="15.5" fill="#F2F2F2"/><path d="M20.668 16.8641H9.04297M20.668 16.8641C20.668 17.9988 16.6315 21.1699 16.6315 21.1699M20.668 16.8641C20.668 15.7294 16.6315 12.559 16.6315 12.559" stroke="#0A3D2A" stroke-linecap="round" stroke-linejoin="round"/></svg>`

**Number inputs (5×)** — `type="number"`, styled via `.input-line`:
```css
.input-line { display:flex; align-items:center; border:1.2px solid #DDE0E4; border-radius:10px;
              padding:10px 14px; color:#6E757C; background:#fff;
              font-family:"Inter Tight"; font-size:18px; font-weight:400; }
.input-line input { border:none; outline:none; font-family:"Inter Tight"; font-size:18px;
                    font-weight:500; text-align:center; width:80px; background:transparent;
                    color:#111; margin:0 6px; padding:0; }
.input-line input::-webkit-outer-spin-button,
.input-line input::-webkit-inner-spin-button { -webkit-appearance:none; margin:0; }  /* spinners removed */
@media (max-width:767px){ .input-line, .input-line input { font-size:16px } .input-line input { width:63px } }
```

**Calculator behaviour — `calculateROI()` (inline `<script>` inside widget #81abb64):**
```
L   = .leads            V = .dealSize
CR  = .conversionRate / 100
MLP = .missedLeads    / 100
REP = .reEngagement   / 100

missedLeadsCount      = round(L * MLP)
missedLeadsRecovery   = missedLeadsCount * CR * V
convertedCustomers    = L * CR
nonReturningCustomers = round(convertedCustomers * REP)
reEngagementRecovery  = nonReturningCustomers * CR * V
boostedRevenue        = missedLeadsRecovery + reEngagementRecovery
```
Plan tier selection reads `localStorage.pky_country_code`:

| INR (`'IN'`) | | USD (anything else) | |
|---|---|---|---|
| boostedRevenue < 2500 | `₹0` (cost 0) | < 300 | `$0` (cost 0) |
| ≤ 10 000 | `₹ 2,499` | ≤ 1 000 | `$39` |
| ≤ 50 000 | `₹ 3,999` | ≤ 2 000 | `$49` |
| else | `₹ 4,999` | else | `$69` |

ROI = `(boostedRevenue / planCost) * 100` rendered as `n%`, or `"∞"` when planCost is 0. Number formatting: `num.toLocaleString("en-IN", {maximumFractionDigits:0})` — **Indian digit grouping is used for both currencies**. After writing values it runs `document.querySelector(".resultx")?.scrollIntoView({behavior:"smooth", block:"start"})` — i.e. smooth-scrolls the results card #2bffa1e into view.

DOM write targets: `.missedPercent`, `.missedCount`, `.missedLossAmount`, `.reengagePercent`, `.reengageLossAmount`, `.totalLossAmount`, `.boostedRevenue`, `.recommendedPlan` — all via `innerText`.

**Dual-currency geo mechanism** (global inline `<style>` + `<script>`, applies site-wide):
```css
body:not(.elementor-editor-active) .price-inr,
body:not(.elementor-editor-active) .price-usd { display: none; }      /* both hidden by default */
.elementor-editor-active .price-inr,
.elementor-editor-active .price-usd { display: block !important; }    /* both visible in the editor */
.planDuration { color: #fff !important; }
```
JS on `DOMContentLoaded`:
1. Bails out entirely if `window.location.href.includes('elementor-preview=')` or `body.elementor-editor-active`.
2. Reads `localStorage.getItem('pky_country_code')`. If present, calls `setup_country_price_load(code === 'IN')` immediately **and again after a 3000 ms `setTimeout`**.
3. If absent, `fetch('https://ipapi.co/json/')` → `isIndia = data.country_code === 'IN'`, stores `data.country_code` in `localStorage.pky_country_code`. On fetch failure it logs `'Location check failed:'` and **falls back to India** (`setup_country_price_load(true); indian_click();`).
4. `setup_country_price_load(isIndia)`:
   - When **not** India: `.USD_curr → display:block`, `.inr_curr → display:none` (this is the ₹/$ symbol inside the Average Deal Size input line). Note the reverse case is never written — `.inr_curr` is visible by default in markup and `.USD_curr` ships with inline `style="display:none"`.
   - Clicks the Elementor nested-tab whose trimmed text equals `'₹ INR'` or `'$ USD'` (pricing table elsewhere on the page; tab ids `e-n-tab-title-1797761522` / `…521`).
   - `document.querySelectorAll('.price-inr').forEach(el => el.style.display = isIndia ? 'block' : 'none')` and the inverse for `.price-usd`.

So **every money figure exists twice in the DOM** — one `.price-inr` widget and one `.price-usd` widget, identical apart from the symbol — and the geo script flips inline `display` on the winner. Because the CSS hides both by default, **no price renders at all if the script fails to run**.

`.price-inr` / `.price-usd` pairs in this section (5 pairs, 10 widgets):

| Pair | INR widget | USD widget | Content |
|---|---|---|---|
| 1 | #0d64aa3 | #33feb1b | `₹ / $ 75,000 / Month` — **both also carry `elementor-hidden-tablet elementor-hidden-mobile`** |
| 2 | #6e95a18 | #45dee57 | `₹ / $ 10,000 / Month` |
| 3 | #b88501d | #8df0bfb | `₹ / $ 85,000 / Month` (total loss) |
| 4 | #5d36e76 | #2d9dea0 | `₹ / $ 85,000 / Month` (boosted revenue) |
| 5 | #510218b | #9e081a2 | `₹ 4,999` / `$ 49` per month (price tile) |

**Popup / modal:** the *Book a Live Demo* widget has class `popmake-4436` (Popup Maker popup `booking-popup`, id 4436, theme 4361 `pum-theme-lightbox`, trigger `click_open`, size `custom`, `custom_width:97%`, `custom_height:380px` + `custom_height_auto`, location `center`, animation `fade` @ `350ms` origin `center top`, `zindex:1999999999`, cookie `pum-4436` set `on_popup_close` for `1 month`). However the popup body is empty (`<p></p>`) and carries its own script that **re-routes the click**:
```js
document.querySelectorAll('.popmake-4436').forEach(link => {
  link.addEventListener('click', e => { e.stopPropagation();
    document.querySelector(".appoinmentbrtn").click(); });
});
```
`.appoinmentbrtn` is a hidden zero-size div (`style="visbility:hidden;width:0;height:0;position:absolute"` — typo in source) with `data-cal-link="team/sales/discovery" data-cal-namespace="" data-cal-config='{"layout":"month_view"}'`, so the real action is a **Cal.com embed** (`Cal("init",{origin:"https://meet.pickyassist.com"})`, `Cal("ui",{theme:"light", branding.brandColor:"#000000", hideEventTypeDetails:false, layout:"month_view"})`).

**Scroll animations:** three containers — #f330d0e, #266b8af, #1e8feab — each `class="… animated-slow … elementor-invisible"` with `data-settings='{"animation":"fadeInUp"}'`. **No delay is configured on any of them.** Keyframes (`ext/fadeInUp.min.css`): `@keyframes fadeInUp{from{opacity:0;transform:translate3d(0,100%,0)}to{opacity:1;transform:none}}`. `animated-slow` and `elementor-invisible` come from Elementor core (`animation-duration:2s` and `visibility:hidden` respectively) — those files are not in the capture.

**Not present in this section:** tabs, accordions, carousels/swipers, counters, marquees, video embeds/lightboxes, sticky behaviour.

---

#### Typography

All roles use `font-family: "Inter Tight", Sans-serif`. Kit defaults: primary weight 600, secondary/text 400, accent 500 — every role below overrides the weight explicitly.

| Role | Element | Desktop | Tablet ≤1024 | Mobile ≤767 | Weight | Line-height | Letter-spacing | Colour | Transform | Align |
|---|---|---|---|---|---|---|---|---|---|---|
| Section H2 | #a722b6c | 56px | 46px | 30px | 500 | 67.2px | −1.827px | `#14140F` | not set | center (`text_center`) |
| Section H2 `> span` | #a722b6c | — | — | — | — | — | — | `#000000` (hover also `#000000`) | — | — |
| Sub-copy 1 | #1211d39 | 21px | 18px | 18px | 400 | 28.6px | −0.88px | `#0DA201` | not set | center |
| Sub-copy 2 | #d5d8a3e | 18px | 16px | 16px | 400 | not set | −0.18px | `#14140F` | not set | center |
| Column heading | #cba6c59, #11d8965 | 46px | 42px | 30px | 500 | not set | not set | `#14140F` | not set | center |
| Card icon-box title (H3) | #45fd263, #e27c0be, #c296416, #3787fe5 | 32px | 26px | 26px (inherits tablet) | 700 | not set | not set | `#22262A` (`margin-block-end:0`) | not set | center |
| Card sub-label | #7b969bd, #fd55d91, #6da2878, #12f1bee, #57e43b1 | 24px | 20px | 20px | 400 | not set | not set | `#464646` | not set | center |
| "Based on…" footnote | #6bb1d8a, #846eb49 | 21px | 20px | 20px | 400 | not set | not set | `#464646` | not set | center |
| Loss money figure | #0d64aa3, #33feb1b, #6e95a18, #45dee57, #b88501d, #8df0bfb | 38px | 30px | 30px | 700 | not set | not set | **`#EC3B3B`** (`margin:0`) | not set | center |
| Boosted money figure | #5d36e76, #2d9dea0 | 38px | 30px | 30px | 700 | not set | not set | **`#7ECB2A`** | not set | center |
| Price money figure | #510218b, #9e081a2 | 38px | 30px | 30px | 700 | not set | not set | **`#FFFFFF`** | not set | center |
| `/ Month` suffix (`span:last-child`, `> span`) | all elementskit-headings above | 20px | 16px | 16px | 700 | not set | not set | inherits the parent's `> span` colour: `#EC3B3B` / `#7ECB2A` / `#FFFFFF` — but on the price tile `.planDuration{color:#fff !important}` wins | not set | — |
| Feature list item | #d028c3b | 15px | — | — | 500 | not set | not set | `#14140F` (`transition:color .3s`) | not set | center (`elementor-align-center`) |
| "It cost you" | #5ec3987 | 26px | — | — | 700 | not set | not set | `#ECECEC` | not set | center |
| "And your mindset…" | #ead71d3 | 20px | 18px | 18px | 400 | not set | not set | `#FFFFFF` | not set | center |
| Disclaimer | #feb90f0 | 12px | — | — | 400 | not set | not set | `#464646` | not set | **left** |
| Calculator `<label>` | `#leadcalculator label` | 16px | — | — | 500 | not set | not set | not set (inherits) | not set | `margin-bottom:8px` |
| Calculator input-line text | `.input-line` | 18px | 18px | 16px | 400 | not set | not set | `#6E757C` | not set | flex, `align-items:center` |
| Calculator input value | `.input-line input` | 18px | 18px | 16px | 500 | not set | not set | `#111` | not set | center |
| Calculator submit | `#leadcalculator button` | 21px | 21px | 18px | 700 | not set | not set | `#fff` | not set | center |
| Button labels | #a6103cc / #ec50b54 | 18px / 18px | 18px / **16px** | **16px** / 16px | 400 / 500 | not set | not set | `#0A3D2A` / `#FFFFFF` | not set | center |

---

#### Iconography & media

**Inline SVG (hand-authored, no icon font):**

| Where | Size | viewBox | Fill / stroke |
|---|---|---|---|
| Red down-trend, cards 1 & 2 (#45fd263, #e27c0be) | 40×26 | `0 0 40 26` | path `fill="#EC3B3B"` |
| Green up-trend, green card (#3787fe5) | 45×29 | `0 0 45 29` | path `fill="#7ECB2A"` |
| Total-loss card (#c296416) | — | — | **no icon** — empty `.elementor-icon-box-icon` slot |
| Feature list item 1 | 20×20 | `0 0 20 20` | path `fill="#353535"` (WhatsApp glyph) |
| Feature list items 2–9 | 21×21 | `0 0 21 21` | `<rect fill="url(#pattern0_503_…)">` → `<pattern>` → `<use>` → `<image>` base64 PNG, `preserveAspectRatio="none"`, `transform:scale(0.0078125)` for 128px sources, `scale(0.015625)` for 64px, `scale(0.03125)` for 32px |
| Button arrow (Book a Live Demo) | 24×24 | `0 0 24 24` | `rect rx="12" fill="#0A3D2A"`, `path stroke="#F2F2F2"` |
| Button arrow (Get Free Access) | 31×32 | `0 0 31 32` | `rect y="0.93396" rx="15.5" fill="#F2F2F2"`, `path stroke="#0A3D2A"` |

**Raster media:**

| Asset | Usage | Path | Sizing | Alt |
|---|---|---|---|---|
| `cal-optimized.png` | icon inside the submit button | `/wp-content/uploads/2025/11/cal-optimized.png` (relative) | intrinsic; `margin-right:15px`; no `width`/`height` attrs | **absent** |
| `372c1f213cbb508be61e5ffdbe6af232b0b5f416-optimized.png` | decorative CSS background of the green card #97269ed | `https://pickyassist.in/wp-content/uploads/2025/11/…` | `background-position:109% 0px; background-repeat:no-repeat; background-size:20% auto` (mobile `27% auto`) | n/a (CSS background) |
| `3caa415fb966de69065d9b1008177f2be11204c4-optimized.jpg` | full-bleed photo background of the price tile #74472c4 | `https://pickyassist.in/wp-content/uploads/2025/11/…` | `background-position:center center; background-repeat:no-repeat; background-size:cover` | n/a (CSS background) |

Both background assets are served from the **`pickyassist.in`** domain while the page itself is `pickyassist.com` — a cross-domain reference to preserve.

`object-fit` is never used in this section; no `<picture>`, no `srcset`, no lazy-loading attributes (the button img uses `decoding="async"` only).

---

#### Notes for rebuild

1. **Every price is duplicated in the DOM and hidden by default.** Both `.price-inr` and `.price-usd` are `display:none` under `body:not(.elementor-editor-active)`. Only the geo script un-hides one. If you rebuild without that script, all ten money widgets vanish. In the Elementor editor both are forced visible (`display:block !important`), so the editor canvas shows every figure twice.
2. **Currency is symbol-swap only, not conversion.** The USD widgets carry the *same numerals* as the INR ones (`$ 75,000`, `$ 10,000`, `$ 85,000`), and `formatNumber()` uses `toLocaleString("en-IN")` for both — so USD amounts get Indian lakh/crore grouping. This is intentional in the source, not a bug to fix silently.
3. **Card 1's money figure disappears below 1024px.** Widgets #0d64aa3 and #33feb1b uniquely add `elementor-hidden-tablet elementor-hidden-mobile`; cards 2 and 3 keep theirs. Tablet/mobile therefore show `Go Cold due to Poor Follow-up` with no ₹ figure under it.
4. **Four JS write-targets have no DOM anchor:** `.missedCRNote`, `.missedDealsNote`, `.reengageCustomersNote`, `.roiPercent`. Consequently the strings `Based on 10% Conversion Rate (15 Closed Deals)`, `Based on conversion rate (20 Return Customers)` and the whole ROI-percentage feature are **static and never update** when the calculator runs. The `10`, `15` and `20` sit in bare `<b><span>` wrappers with no class.
5. **The default price tile is inconsistent with the default inputs.** With the shipped defaults, `boostedRevenue = 85,000` → the INR tier resolves to `₹ 4,999` (matches the static markup) but the USD tier resolves to `$69`, not the static `$ 49`. The `$ 49` only ever shows before the first click.
6. **The price tile is nested *inside* the green card** (#74472c4 is a child of #97269ed, not a sibling), so it inherits the green card's `25px 15px` padding as its outer inset. The disclaimer container #6978584 is also a child of #97269ed, *after* the tile.
7. **`.planDuration { color:#fff !important }` is global** and defeats the per-element hover rule `#510218b/#9e081a2 .elementskit-section-title:hover > span { color:#000000 }` — the "/ Month" text never turns black.
8. **The green card's decorative PNG is deliberately clipped**, positioned at `109% 0px` so ~9% of it hangs past the right edge and is cut by the card's 15px radius. Preserve `background-repeat:no-repeat` and the `20% auto` → `27% auto` mobile bump.
9. **The calculator grid is float-based, not flex.** `.col-6`/`.col-4`/`.col-12` all `float:left`. There is **no clearfix** on `#leadcalculator`; containment happens only because the Elementor parent `#6073bd0` is a flex container. Its own breakpoint (`768px–1010px`) is *not* an Elementor breakpoint and collapses `.col-4`/`.col-6` to 100% while Elementor still treats the viewport as tablet.
10. **Number-input spinners are stripped** via `::-webkit-outer-spin-button` / `::-webkit-inner-spin-button { -webkit-appearance:none }`. Firefox's `-moz-appearance:textfield` equivalent is **not** present, so spinners still show in Firefox.
11. **The "Book a Live Demo" anchor has an empty `href=""`**, which resolves to the current URL. Only `e.stopPropagation()` inside the injected click handler prevents a same-page reload path; there is no `preventDefault()`. It relies on a hidden, mistyped-style (`visbility:hidden`) `.appoinmentbrtn` div elsewhere in the document — if that element is missing, `document.querySelector(".appoinmentbrtn").click()` throws.
12. **The `.shine` sweep runs forever** (`1.5s linear infinite`) with no `prefers-reduced-motion` guard, and requires `overflow:hidden` + `position:relative` on the anchor.
13. **Column widths are implicit.** Neither #4694e11 nor #ead39e2 declares a `--width`; the 50/50 split relies on Elementor's `.e-con` default (`width:var(--width,100%)` with equal flex-shrink). Only #fa91ad9 declares widths (`90%` at `min-width:768px`, `100%` at `max-width:767px`) plus `--align-self:center`.
14. **Gaps are inherited, not declared** on #e85f2b4's children rows (#f330d0e, #266b8af, #1e8feab), on #2bffa1e, and on the two columns — they fall back to the kit's `--widgets-spacing: 20px 20px`. #e85f2b4 itself explicitly zeroes its gap (`--gap:0px 0px`).
15. **Colours outside the stated brand palette** that this section introduces: `#0DA201` (sub-copy green), `#22262A` (icon-box titles), `#ECECEC` ("It cost you"), `#E7F4EB` (green card fill), `#BDE1C9` (green card border), `#DDE0E4` (input border), `#6E757C` (input-line text), `#111` (input value), `#353535` (WhatsApp glyph). Document these as additions rather than mapping them onto the existing tokens.
16. **No z-index, absolute positioning, or overlap** anywhere in this section apart from the `.shine` `:before` (`z-index:auto`) and the Popup Maker overlay (`z-index:1999999999`). No `min-height` is set on any container.
17. **Semantic quirk:** the disclaimer footnote, all card sub-labels and the "Based on…" notes are all rendered as `<h2>` (Elementor heading widget default tag). Only the icon-box titles are `<h3>`. A rebuild should keep the visual output but is free to correct the heading levels.


### "What makes us different" + trust & credibility band

**Purpose / role in the page:** The closing persuasion block — it states the product philosophy ("Automation-first approach"), delivers a full-bleed privacy pull-quote on a dark matrix background, then converts to hard proof (company stats counters + Meta Partner / ISO-GDPR / Google-review badge tiles) before handing off to the footer's "Inspired by Problems…" brand pill and app-store badge row.

**Elementor container id(s):** Four top-level bands, three on the page document (`.elementor-4389`) and one at the top of the footer template (`.elementor-15`):

```
#a32080d  (e-con-parent, page)      "What makes us different" intro + Automation-first card
  └ #d1bfbb1                        heading + subhead stack        [fadeInUp]
      ├ WIDGET heading   #b8a5579
      └ WIDGET text-editor #8980b3c
  └ #2f0cbe6                        card wrapper (margin-top 52px)
      └ #509c73e                    team-photo backdrop            [fadeInUp]
          └ #38fd354                mint gradient card
              ├ WIDGET heading      #4109ba5
              ├ WIDGET text-editor  #b22c859
              └ WIDGET text-editor  #ab7376b

#8aeef35  (e-con-parent, page)      privacy pull-quote band        [fadeInUp]
  └ #d996efc                        dark matrix card + gradient overlay
      └ #93fa338  id="blur"         translucent glass inner card
          └ WIDGET heading #2a5830c

#3dbca16  (e-con-parent, page)      "Built by experts." proof band [fadeInUp]
  └ #d494ba9
      └ WIDGET elementskit-heading #bc7e6ea
  └ #959891f                        3-up stats row
      ├ #09e6e84 → WIDGET counter #04b3b93
      ├ #88e29b0 → WIDGET counter #18a8f92
      └ #d208248 → WIDGET counter #1d405da
  └ #a34e5cd                        3-up trust-badge row
      ├ #c297a4f → IMG #87a37bc + heading #e752b03
      ├ #aa29fa7 → IMG #38b554e + heading #7bba3dd
      └ #c140450 → IMG #8464dc7

#4d67b23  (e-con-parent, FOOTER template id 15)
  └ #b5ac10f                        green "Inspired by Problems…" pill
      └ WIDGET heading #85014c9
  └ #f72ac5d                        footer row (7 children)
      └ #5be3e6c                    brand column (in scope for this section)
          ├ WIDGET image        #546d5c3   (logo → pickyassist.in)
          ├ WIDGET social-icons #8b5fd23   (5 icons)
          ├ WIDGET image        #d51f2b6   (Chrome Web Store)
          ├ WIDGET image        #79cf158   (Google Play)
          ├ WIDGET image        #ad14931   (App Store)
          └ WIDGET image        #fa20509   (Meta partner)
      └ #23d18c0 … #038b8bd      (link columns — NOT part of this section)
```

---

#### Layout

**Global tokens that apply throughout** (Elementor Kit 7)
- `.e-con { --container-max-width: 1140px }` · tablet `1024px` · mobile `767px`
- `.elementor-element { --widgets-spacing: 20px 20px; --widgets-spacing-row: 20px; --widgets-spacing-column: 20px }` → any container with no explicit `--gap` uses **20px**
- `.elementor-widget:not(:last-child) { margin-block-end: 20px }`
- Breakpoints found in the captured CSS: **tablet ≤ 1024px**, **mobile ≤ 767px** (Elementor defaults; no custom breakpoints emitted).
- Every container in this section is `e-con-full` (content width = full) and carries `--flex-wrap-mobile: wrap`.
- Elementor container default `--flex-direction` is **column**; only `#959891f`, `#a34e5cd`, `#f72ac5d` (and `#126dc47`) declare `row`.
- Page background: not set (white).

##### Band A — `#a32080d` "What makes us different"

| Property | Desktop | Tablet ≤1024 | Mobile ≤767 |
|---|---|---|---|
| display / direction | flex / column | — | — |
| gap | `0px 0px` | — | — |
| padding | `130px 50px 0 50px` | `70px 30px 0 30px` | `50px 15px 0 15px` |
| background | not set | — | — |

- `#d1bfbb1` — flex column, `--align-items: center`, gap `0`, padding `0`. `data-settings` declares `background_background:"classic"` but **no background CSS is emitted** (transparent). Classes `animated-slow elementor-invisible`, animation `fadeInUp`.
- `#2f0cbe6` — flex column, `--margin-top: 52px`, all other margin/padding `0`. No responsive overrides.
- `#509c73e` — flex **column** (default), `--justify-content: flex-end`, `--border-radius: 16px 16px 16px 16px`, padding `0 32px` (desktop & tablet) → `0 20px` (mobile). Background image `https://pickyassist.in/wp-content/uploads/2025/11/team-optimized.jpg`, `background-position: center center`, `background-size: cover`. No min-height — its height comes entirely from the child's 424px top margin. Classes `animated-slow elementor-invisible`, animation `fadeInUp`.
- `#38fd354` — the mint card. flex column, `--justify-content: flex-end`, `--align-items: center`, gap `0`, `--border-radius: 10px 10px 10px 10px`.
  - margin: desktop `424px 0 26px 0`; tablet `220px 0 20px 0`; mobile inherits tablet.
  - padding: desktop `50.5px 0`; tablet `30px`; mobile `30px`.
  - background: `background-color: transparent; background-image: linear-gradient(289deg, #D4FFEA 0%, #F0FFF8 100%)`.

##### Band B — `#8aeef35` privacy pull-quote

| Property | Desktop | Tablet | Mobile |
|---|---|---|---|
| display / direction | flex / column | — | — |
| margin | `30px 0 0 0` | — | — |
| padding | `0 50px` | `0 30px` | `0 20px` |

- `#d996efc` — flex column. `--border-radius: 15px`, `box-shadow: 0px 4px 3px 0px rgba(0,0,0,0.25)`, margin `0`.
  - padding: desktop & tablet `70px 66px 52px 66px`; mobile `20px` all round.
  - background image `https://pickyassist.in/wp-content/uploads/2025/08/matrix-bg-1-optimized.png`, `center center`, `no-repeat`, `cover`.
  - overlay (`::before`): `background-color: transparent; background-image: linear-gradient(180deg, #000000B3 0%, #000000 100%)` with `--overlay-opacity: 0.37`.
- `#93fa338` — glass card, `id="blur"`. flex column. `border: 1px solid #FFFFFF1A` (`--border-radius: 14px`), `background-color: #FFFFFF1A`, padding `26px 20px`. Custom global CSS: `div#blur { position: relative; backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); }`. No responsive overrides.

##### Band C — `#3dbca16` "Built by experts."

| Property | Desktop | Tablet | Mobile |
|---|---|---|---|
| display / direction | flex / column | — | — |
| gap | `0px 0px` | — | — |
| padding | `104px 50px 150px 50px` | `100px 30px 100px 30px` | `50px 20px 40px 20px` |

- `#d494ba9` — flex column, padding `0`. Wraps the elementskit heading only.
- `#959891f` — **stats row**: `--flex-direction: row`, `--container-widget-height: 100%`, `--container-widget-flex-grow: 1`, `--container-widget-align-self: stretch`, padding `0`. No `--gap` declared → **20px** from the kit. No responsive overrides; on mobile the row wraps via `--flex-wrap-mobile: wrap` so the three tiles stack full width.
- `#09e6e84`, `#88e29b0`, `#d208248` — identical stat tiles: flex column, `--border-radius: 20px 20px 20px 20px`, `background-color: #F5F5EB`, padding `0` (spacing comes from the counter widget's own 37px vertical padding). No `--width` declared → each defaults to 100% and shrinks to equal thirds.
- `#a34e5cd` — **badge row**: `--flex-direction: row`, `--margin-top: 20px`, padding `0`, gap 20px (kit default), children `stretch`.
- `#c297a4f` / `#aa29fa7` — flex column, `--justify-content: center`, gap `0`, `--border-radius: 20px`, `background-color: #F5F5EB`, padding `40px 0`.
- `#c140450` — same but padding `32px 0`.

##### Band D — `#4d67b23` footer trust band

| Property | Desktop | Tablet | Mobile |
|---|---|---|---|
| display / direction | flex / column | — | — |
| margin | `0` | — | — |
| padding | `0 58px` | `0 30px` | `0 15px` |
| background | image `https://pickyassist.com/wp-content/uploads/2025/08/Footer-bg-optimized.png`, `center center`, `cover` | — | — |

- `#b5ac10f` — the green pill. flex column, `--justify-content: center`, `--border-radius: 0px 0px 169px 169px` (top corners square, bottom corners hugely rounded → hanging tab), `--align-self: center`, margin `0`, padding `0`.
  - `--min-height`: `58px` desktop & tablet → `45px` mobile.
  - background: `linear-gradient(90deg, #78CA0D 0%, #5A9E00 100%)` (`#78CA0D` = `--e-global-color-primary`).
  - `--width`: `628px` (desktop group) → `100%` (second width group).
- `#f72ac5d` — footer row. `--flex-direction: row`, `--align-self: center`, padding `43px 0 0 0`, margin `0`.
  - gap: desktop `0px 46px` (`--row-gap: 0; --column-gap: 46px`); tablet `40px 40px` **plus `--flex-wrap: wrap`**.
- `#5be3e6c` — brand column: flex column, gap `0`, margin/padding `0`. `--width: 199%` (desktop group) → `27%` (second width group). >100% widths act as flex ratios because siblings shrink.

---

#### Content (verbatim)

**Band A**
1. H2 — `What makes us different`
2. H6 (inside a text-editor widget) — `We’re not just another CRM or chatbot tool. Picky Assist is designed from the ground up to help modern businesses grow smarter, not harder.`
3. H2 — `Automation-first approach`
4. P — `At the core of everything we build is one belief`
5. P — `“If it can be automated, it should be.”`

**Band B**
6. H2 — `“ With Picky Assist, your business and customer data remain private, protected, and fully under your control always.”`
   *(note the space after the opening curly quote — it is in the source)*

**Band C**
7. H2 (elementskit) — raw markup: `Built by <span><span>experts.</span></span> Proven for  <span><span>scale.</span></span>`
   → renders as `Built by experts. Proven for  scale.` (**double space** before "scale." in the source)
8. Counter 1 title — `Years in business`; number `0` → `7`; suffix `+`; prefix empty
9. Counter 2 title — `Member strong team`; number `0` → `50`; suffix `+`
10. Counter 3 title — `Data security ` (**trailing space in the DOM**); number `0` → `100`; suffix `%`
11. IMG alt — `Picky Assist is an official Meta Business Partner`
12. H2 — `Official Meta Partner`
13. IMG alt — `Picky Assist GDPR and ISO Certifications`
14. H2 — `ISO Certified &amp; GDPR Compliant` → renders `ISO Certified & GDPR Compliant`
15. IMG alt — `Picky Assist Google Review`

**Band D**
16. H2 — `Inspired by Problems…` (real ellipsis character U+2026)
17. IMG alt — `` (empty) — footer logo
18. Social icon labels — each anchor contains `<span class="elementor-screen-only"></span>` which is **empty** (no accessible name)
19. App badge alts — all four are `` (empty)

---

#### Components / cards

##### 1. Differentiator card — **exactly 1 instance**
Despite the plural framing "What makes us different", the DOM contains a **single** card (`#38fd354`). There is no second/third tile and no carousel.

| Part | Value |
|---|---|
| Backdrop | `#509c73e`, team photo `team-optimized.jpg`, cover/center, radius 16px, side padding 32px |
| Card box | radius 10px, gradient `linear-gradient(289deg, #D4FFEA 0%, #F0FFF8 100%)`, padding 50.5px 0, pushed down 424px, 26px bottom margin |
| Title | `Automation-first approach` (H2) |
| Body 1 | `At the core of everything we build is one belief` |
| Body 2 | `“If it can be automated, it should be.”` (bold, 700) |
| Icon / image | none |
| Link | none |
| Shadow / border / hover | none |

##### 2. Stat counter tiles — **exactly 3 instances**

| # | Container | Widget | Title | From → To | Suffix | Duration | Delimiter |
|---|---|---|---|---|---|---|---|
| 1 | `#09e6e84` | `#04b3b93` | Years in business | 0 → **7** | `+` | 2000 ms | `,` |
| 2 | `#88e29b0` | `#18a8f92` | Member strong team | 0 → **50** | `+` | 2000 ms | `,` |
| 3 | `#d208248` | `#1d405da` | Data security | 0 → **100** | `%` | 2000 ms | `,` |

Per-tile anatomy (identical for all three):
- Box: `background: #F5F5EB` (Cream), `border-radius: 20px`, no border, no shadow, container padding `0`.
- Widget container padding `37px 0 37px 0`, margin `0`.
- `.elementor-counter { gap: 5px }`; `.elementor-counter-number-wrapper { gap: 0 }`.
- **DOM order is title first, then the number wrapper** — the label sits *above* the big number.
- No hover state, no transform, no link.

##### 3. Trust badge tiles — **exactly 3 instances**

| # | Container | Padding | Image widget | Image | Label |
|---|---|---|---|---|---|
| 1 | `#c297a4f` | `40px 0` | `#87a37bc` (widget-container padding `10px 0`, `text-align: center`) | `meta-business-partner-1-optimized.png` 142×57 | H2 `Official Meta Partner` (`#e752b03`, widget-container padding `30px 0 0 0`) |
| 2 | `#aa29fa7` | `40px 0` | `#38b554e` (`text-align: center`) | `Frame-2095586218-optimized.png` 179×91 | H2 `ISO Certified & GDPR Compliant` (`#7bba3dd`, widget-container padding `20px 0 0 0`) |
| 3 | `#c140450` | `32px 0` | `#8464dc7` — `img { border-radius: 10px; box-shadow: 0px 0px 15px 1px rgba(0,0,0,0.14) }`; **tablet `img { width: 80% }`** | `rating-3-optimized.png` 269×160 | none |

All three: `background: #F5F5EB`, `border-radius: 20px`, `--justify-content: center`, gap `0`, no border, no shadow on the tile itself, no hover state, not linked.

##### 4. Footer brand column `#5be3e6c` — 6 widgets

| Widget | Content | Desktop box | Mobile box |
|---|---|---|---|
| `#546d5c3` | Logo `Group-3-optimized.png` 198×61, wrapped in `<a href="https://pickyassist.in/">` | `text-align` not set (Elementor image-widget default) | `text-align: center` |
| `#8b5fd23` | 5 social icons | see below | widget container `text-align: center` |
| `#d51f2b6` | Chrome Web Store badge 170×49 | widget-container `padding: 71px 14px 0 0`; `text-align: left`; `img { width: 100% }` | `padding: 15px 0 0 0`; `text-align: center`; `img { width: 150px }` |
| `#79cf158` | Google Play badge 166×49 | `padding: 12px 15px 0 0`; `text-align: left`; `img { width: 100% }` | `padding: 15px 0 0 0`; center; `150px` |
| `#ad14931` | App Store badge 166×49 | `padding: 12px 15px 0 0`; `text-align: left`; `img { width: 100% }` | `padding: 15px 0 0 0`; center; `150px` |
| `#fa20509` | Meta partner badge 170×48 | `padding: 12px 15px 0 0`; `text-align: left`; `img { width: 100% }` | `padding: 15px 0 0 0`; center; `150px` |

No tablet overrides exist for these four badges.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `Book a Live Demo` | primary CTA (elementskit-button `#a6103cc`) — **sits immediately ABOVE this section, in the preceding ROI band `#74472c4 > #126dc47`**, not inside it | `href=""` (empty) — opens Popup Maker popup **4436** via class `popmake-4436` | `background-color:#FFFFFF`; `color:#0A3D2A`; `fill:#0A3D2A`; `border:1px solid #0A3D2A`; `border-radius:50px`; `padding:7px 8px 7px 18px`; Inter Tight 18px/400 (mobile 16px); no letter-spacing set; content justified `center`; trailing SVG arrow 24×24 (`rect rx=12 fill=#0A3D2A`, arrow stroke `#F2F2F2`) with `margin-left:5px` | `background-color:#FFFFFF`; `color:#7ECB2A`; `fill:#7ECB2A`; `border-color:#FFFFFF` | ElementsKit button default transition; popup animation `fade`, 350 ms, origin `center top` |
| Logo `#546d5c3` | image link | `https://pickyassist.in/` | image only, 198×61, no border/radius | none set | none |
| Facebook | social icon (`elementor-repeater-item-2d23201`) | `https://www.facebook.com/share/1ChAKCBjaB/` (`target="_blank"`) | `background-color:#02010100` (transparent); `--icon-size:33.058px`; `--icon-padding:1px`; shape `rounded`; inline SVG 34×34 — white rounded rect `rx 16.1898`, stroke `#0A3D2A` `0.674576`, glyph stroke `#0A3D2A` `0.97139` | inherited from `elementor-animation-grow` | `elementor-animation-grow` → `transform: scale()` on hover (Elementor core `e-animation-grow.min.css`) |
| Instagram | social icon (`-6cce59d`) | `https://www.instagram.com/pickyassist?igsh=M3NuMDlyd3phNG9v` (`_blank`) | as above, SVG 34×34 | " | `elementor-animation-grow` |
| LinkedIn | social icon (`-fc9eab2`) | `https://www.linkedin.com/company/pickyassist/` (`_blank`) | as above, SVG 34×34, glyph `fill:#0A3D2A`, rect `rx 16.5271` | " | `elementor-animation-grow` |
| X | social icon (`-9c2b4aa`) | `https://x.com/pickyassist` (`_blank`) | as above, SVG 34×34 | " | `elementor-animation-grow` |
| YouTube | social icon (`-f2f4c40`) | `https://www.youtube.com/pickyassist` (`_blank`) | as above, SVG **35×35**, rect `rx 16.5271` | " | `elementor-animation-grow` |
| Chrome Web Store badge | image link | `https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?pli=1` (`_blank`) | 170×49 PNG, `img` has class `elementor-animation-grow` | grow | `elementor-animation-grow` on the `<img>` |
| Google Play badge | image link | `https://play.google.com/store/apps/details?id=com.pickyassistcrm&pcampaignid=web_share` (`_blank`) | 166×49 PNG, `elementor-animation-grow` | grow | " |
| App Store badge | image link | `https://apps.apple.com/in/app/picky-crm/id6745926152` (`_blank`) | 166×49 PNG, `elementor-animation-grow` | grow | " |
| Meta partner badge | image link | `#` (dead link) | 170×48 PNG, `elementor-animation-grow` | grow | " |

**Social-icons widget `#8b5fd23` configuration**
- Classes: `elementor-grid-5 elementor-widget__width-inherit e-grid-align-mobile-center elementor-shape-rounded e-grid-align-center`
- `--grid-template-columns: repeat(5, auto)`; `--grid-column-gap: 8px`; `--icon-size: 33.058px`; `--icon-padding: 1px`
- `width: 100%; max-width: 100%`; widget container `margin: 0; padding: 30px 0 0 0`; inner `.elementor-widget-container { text-align: center }`
- Each anchor's `background-color` is explicitly `#02010100` (fully transparent) — the visible ring comes from the SVG itself, not CSS.
- `role="list"` on the wrapper, `role="listitem"` on each `<span class="elementor-grid-item">`.

**Counters** — 3 × Elementor `counter.default`, `data-duration="2000"`, `data-from-value="0"`, `data-delimiter=","`; targets 7 / 50 / 100. Fire on scroll-into-view (Elementor core behaviour).

**Scroll animations** (Elementor entrance animations; elements ship with `elementor-invisible` until triggered)

| Element | `data-settings` | Classes | Delay |
|---|---|---|---|
| `#d1bfbb1` | `{"background_background":"classic","animation":"fadeInUp"}` | `animated-slow elementor-invisible` | none |
| `#509c73e` | `{"background_background":"classic","animation":"fadeInUp"}` | `animated-slow elementor-invisible` | none |
| `#8aeef35` | `{"animation":"fadeInUp"}` | `animated-slow elementor-invisible` | none |
| `#3dbca16` | `{"animation":"fadeInUp"}` | `animated-slow elementor-invisible` | none |

`animated-slow` = Elementor's slow duration preset (core `animations.min.css`, not present in the captured files).

**Popup triggered:** Popup Maker `#pum-4436`, slug `booking-popup`, theme 4361 (`pum-theme-lightbox`), trigger `click_open`, `size: custom` (`custom_width: 97%`, `custom_height: 380px`, `custom_height_auto: 1`), `location: center`, `animation_type: fade`, `animation_speed: 350`, `animation_origin: center top`, `zindex: 1999999999`, cookie `pum-4436` set `on_popup_close` for `1 month`. Close button: `<button class="pum-close popmake-close" aria-label="Close">×</button>`. Overlay click / ESC / F4 close are all **disabled**.

**No** tabs, accordions, carousels/swipers, marquees, video embeds, lightboxes or sticky behaviour exist in this section.

---

#### Typography

Font family is `"Inter Tight", Sans-serif` for every text role in this section.

| Role | Element | Desktop | Tablet ≤1024 | Mobile ≤767 | Weight | Line-height | Letter-spacing | Colour | Transform / align |
|---|---|---|---|---|---|---|---|---|---|
| Section H2 | `#b8a5579` | 116px | 76px | 56px | 500 | not set | `-1px` | `#14140F` | none / center |
| Section subhead (`<h6>` in text-editor) | `#8980b3c` | 18px | 16px | inherits 16px | 400 | not set | `-0.18px` | `#4F4F4F` | none / center; `width/max-width: 665px`; widget-container `padding: 34px 0 0 0`; `p { margin-block-end: 0 }` |
| Card title | `#4109ba5` | 52px | 42px | 28px | 500 | 39.448px (desktop & tablet) → 32px mobile | `-0.623px` | `#14140F` | none / center |
| Card body | `#b22c859` | 18px | 16px | inherits | 400 | 18px | `-0.18px` | `#14140F` | none / center; `width:100%`; widget-container `margin:0; padding: 26px 0 0 0` |
| Card quote (bold) | `#ab7376b` | 18px | 16px | inherits | **700** | 23px | `-0.72px` | `#14140F` | none / center; `width:100%`; margin & padding `0`; `p { margin-block-end: 0 }` |
| Pull-quote | `#2a5830c` | 35px | 20px | inherits 20px | 600 | 43.2px → 30px (tablet+) | `-1.08px` | `#FFFFFF` | none / center; `width:100%` |
| Proof headline (base run) | `#bc7e6ea .elementskit-section-title` | 56px | 46px | 36px | **400** | 67.2px (desktop & tablet) → 46px mobile | `-2px` | `#14140F` | none / center (`text_center`); `margin: 0`; widget-container `padding: 0 0 70px 0` → mobile `0 0 30px 0` |
| Proof headline (highlight `<span>`) | `#bc7e6ea … span` | 56px | 46px | 36px | **500** | 67.2px → 46px mobile | `-2px` | `#14140F` | hover: title `#14140F`, span `#000000` |
| Counter number | `.elementor-counter-number-wrapper` (all 3) | 90px | 60px | inherits 60px | 700 | 108px | `-2px` | `#14140F` | — |
| Counter title | `.elementor-counter-title` (all 3) | 26px | 20px | inherits 20px | 500 | 33.8px | `-1.04px` | `#0A3D2A` | — |
| Badge label | `#e752b03`, `#7bba3dd` | 26px | 20px | inherits 20px | 500 | 33.8px | `-1.04px` | `#0A3D2A` | none / center |
| Footer pill heading | `#85014c9` | 32px | 32px | 21px | 500 | 42.757px | `-0.35px` | `#FFFFFF` | `text-transform: capitalize`; `font-style: italic`; center |

Kit-level fallbacks that would apply if a rule is absent: counter number → `--e-global-color-primary` / primary typography (Inter Tight 600); counter title → `--e-global-color-secondary` / secondary typography (Inter Tight 400). Both are fully overridden here.

---

#### Iconography & media

**Icons** — no icon font is used. All five social glyphs are **hand-authored inline SVGs** (not Font Awesome), each a white rounded-square/circle plate with a `#0A3D2A` (deep forest) hairline stroke and a `#0A3D2A` glyph:

| Icon | viewBox / size | Plate | Glyph |
|---|---|---|---|
| Facebook | 34×34 | `rect x=.337288 y=1.1283 w=32.3797 h=32.3797 rx=16.1898 fill=white stroke=#0A3D2A stroke-width=.674576` | `stroke=#0A3D2A stroke-width=.97139 stroke-linejoin=round` |
| Instagram | 34×34 | `rect x=.486458 y=1.1283 … rx=16.1898` | `stroke=#0A3D2A stroke-width=.97139`; dot `stroke-width=1.21424` round caps |
| LinkedIn | 34×34 | `rect x=.337288 y=.337288 w=33.0542 h=33.0542 rx=16.5271` | `fill=#0A3D2A` (filled path, evenodd) |
| X | 34×34 | `rect x=.635628 y=1.1283 … rx=16.1898` | `stroke=#0A3D2A stroke-width=.97139` round caps |
| YouTube | **35×35** | `rect x=.784722 y=.79139 w=33.0542 h=33.0542 rx=16.5271` | `fill=#0A3D2A` (two filled paths, evenodd) |

Rendered icon box size is driven by `--icon-size: 33.058px` with `--icon-padding: 1px`.

The "Book a Live Demo" arrow is also an inline SVG: 24×24, `<rect width=24 height=24 rx=12 fill="#0A3D2A">` + arrow `stroke="#F2F2F2"` with round caps/joins.

**Images**

| # | src | Intrinsic | Alt | WP class | Loading | Notes |
|---|---|---|---|---|---|---|
| `#87a37bc` | `https://pickyassist.com/wp-content/uploads/2025/08/meta-business-partner-1-optimized.png` | 142×57 (2.49:1) | `Picky Assist is an official Meta Business Partner` | `attachment-large size-large wp-image-225` | lazy, `decoding="async"` | no srcset |
| `#38b554e` | `…/2025/08/Frame-2095586218-optimized.png` | 179×91 (1.97:1) | `Picky Assist GDPR and ISO Certifications` | `attachment-large size-large wp-image-227` | lazy, async | combined ISO + GDPR lockup |
| `#8464dc7` | `…/2025/08/rating-3-optimized.png` | 269×160 (1.68:1) | `Picky Assist Google Review` | `attachment-large size-large wp-image-247` | lazy, async | `border-radius:10px` + `box-shadow:0 0 15px 1px rgba(0,0,0,.14)`; **tablet `width:80%`** |
| `#546d5c3` | `…/2025/08/Group-3-optimized.png` | 198×61 | `` (empty) | `attachment-large size-large wp-image-65` | lazy | linked to `pickyassist.in` |
| `#d51f2b6` | `…/2025/08/image-72-1-optimized.png` | 170×49 | `` | `elementor-animation-grow attachment-full size-full wp-image-84` | lazy | Chrome Web Store |
| `#79cf158` | `…/2025/08/Google-Play-optimized.png` | 166×49 | `` | `elementor-animation-grow attachment-full size-full wp-image-87` | lazy | |
| `#ad14931` | `…/2025/08/App-Store-optimized.png` | 166×49 | `` | `elementor-animation-grow attachment-full size-full wp-image-86` | lazy | |
| `#fa20509` | `…/2025/08/meta-partner-optimized.png` | 170×48 | `` | `elementor-animation-grow attachment-full size-full wp-image-10161` | lazy | |

**Background images**

| Owner | URL | Position | Repeat | Size |
|---|---|---|---|---|
| `#509c73e` | `https://pickyassist.in/wp-content/uploads/2025/11/team-optimized.jpg` | center center | default | cover |
| `#d996efc` | `https://pickyassist.in/wp-content/uploads/2025/08/matrix-bg-1-optimized.png` | center center | no-repeat | cover |
| `#4d67b23` | `https://pickyassist.com/wp-content/uploads/2025/08/Footer-bg-optimized.png` | center center | default | cover |

No `object-fit` is declared anywhere in this section; all `<img>` elements render at natural aspect ratio (`width:100%` / `150px` / `80%` overrides scale proportionally).

---

#### Notes for rebuild

1. **Only one differentiator card exists.** The heading says "What makes us different" (plural framing) but `#2f0cbe6` contains a single child (`#509c73e → #38fd354`). If the design calls for 2–3 cards, they are not in this DOM.
2. **The 424px top margin is the layout mechanism.** `#509c73e` has no `min-height`; its height is created entirely by `#38fd354 { --margin-top: 424px }` (tablet/mobile 220px). The team photo is therefore visible as a ~424px-tall band above the mint card, with the card sitting flush inside the photo's 32px side padding and 26px above its bottom edge. If you set a min-height instead, the card will detach from the bottom.
3. **`id="blur"` is a custom HTML ID with global CSS attached.** `div#blur { position: relative; backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px) }` lives in the theme/plugin global stylesheet, not in the page CSS. The glass effect on the privacy quote will silently disappear if the ID is renamed. Note the ID is not unique-safe — anything else on the site using `id="blur"` inherits it.
4. **Two stacked darkening layers on the privacy card.** `#d996efc` paints the matrix PNG, then a `::before` overlay with `linear-gradient(180deg, #000000B3 0%, #000000 100%)` at `--overlay-opacity: 0.37`, and *then* `#93fa338` adds a `#FFFFFF1A` translucent panel with a `#FFFFFF1A` hairline and a 3px backdrop blur. Reproduce all three or the contrast will be wrong.
5. **`#b5ac10f` is a hanging tab, not a pill.** `border-radius: 0 0 169px 169px` with `--align-self: center` and a fixed `628px` width means it visually hangs off the top edge of the footer band with a deep semicircular bottom. Its `min-height` (58px desktop / 45px mobile) is smaller than half the 169px radius, so the radius clamps — expect a full lozenge bottom.
6. **Media queries were stripped from the captured CSS.** Rule order is desktop → tablet (≤1024px) → mobile (≤767px). Container `--width` values are emitted in a **separate trailing group at the end of each stylesheet**, ordered desktop-then-tablet. For the footer that means `#b5ac10f` = `628px` desktop / `100%` from ≤1024px, and `#5be3e6c` = `199%` desktop / `27%` from ≤1024px; no separate mobile width group is emitted, so mobile inherits tablet.
7. **`--width` percentages above 100% behave as flex ratios.** `#f72ac5d`'s seven children total ~940% on desktop; because Elementor containers allow shrink, the effective column ratio is 199 : 173 : 131 : 10.647 : 127 : 107 : 192. Do not treat these as literal widths.
8. **Staging-URL leakage.** The footer stylesheet is emitted **twice** (two `<style>` blocks, ~32.5 KB each). The first copy references `https://test.pickyassist.com/wp-content/uploads/2025/08/Footer-bg-optimized.png`; the second overrides it with the production `pickyassist.com` path. Two of the page background images are served from a *different domain* (`pickyassist.in`, not `.com`): `team-optimized.jpg` and `matrix-bg-1-optimized.png`. Both are worth normalising on rebuild.
9. **Counter markup order is title-then-number**, opposite to Elementor's historical default. `.elementor-counter { gap: 5px }` in a column, so the label sits 5px above the 90px number.
10. **Every heading in this section is an `<h2>`**, including the badge labels ("Official Meta Partner", "ISO Certified & GDPR Compliant") and the footer pill ("Inspired by Problems…"). That is 7+ `<h2>`s in this range alone — a semantic/SEO issue to flag.
11. **Accessibility gaps:** all five social anchors have an empty `<span class="elementor-screen-only">` (no accessible name); all four app-store/partner badge images have `alt=""`; the Meta partner badge links to `#`; the "Book a Live Demo" anchor has an empty `href=""` and relies solely on the `popmake-4436` class, so it is not keyboard-activatable as a link.
12. **No hover state exists on any card or tile** in bands A–C. The only hover rules in the whole range are on the elementskit heading (`#bc7e6ea` title → `#14140F`, span → `#000000`) — effectively invisible — plus the `elementor-animation-grow` scale on the footer social icons and badge images.
13. **Widget spacing is additive.** Kit 7 applies `.elementor-widget:not(:last-child) { margin-block-end: 20px }` on top of container `--gap`. Containers here mostly set `--gap: 0`, so the 20px inter-widget margin is what separates e.g. `#b8a5579` from `#8980b3c` (plus that widget's own `padding-top: 34px`).
14. **Elementor image-widget default is `text-align: center`.** That is why `#87a37bc`/`#38b554e` restate `center` (redundant) and the four footer badges must explicitly set `text-align: left`. `#8464dc7` has no rule and therefore centres by default.
15. **`--flex-wrap-mobile: wrap` is present on every container here**; Elementor core applies it at ≤767px (that core rule is not in the captured files). This is what makes the 3-up stats row `#959891f` and the 3-up badge row `#a34e5cd` stack on mobile — they keep `--flex-direction: row` at all breakpoints and have no responsive width overrides.
16. **`#a34e5cd` and `#959891f` have no `--gap` declared** — they inherit `20px 20px` from Kit 7's `--widgets-spacing`. Hard-code 20px if you are not reproducing the kit variables.
17. **No z-index, absolute positioning, or decorative shapes** are used anywhere in this section. The only stacking context is the `::before` overlay on `#d996efc` (Elementor's standard background-overlay pseudo-element) and the `backdrop-filter` on `#93fa338`, which creates its own containing/stacking context.
18. **The "Book a Live Demo" CTA is *not* in this range** — it belongs to the preceding ROI/pricing band (`#97269ed → #74472c4 → #126dc47`, widgets `#a6103cc` and `#ec50b54` "Get Free Access"). `#126dc47` is `row` on desktop and switches to `column` at the first responsive breakpoint. Full styling is documented in the button table above for completeness.


### Footer

**Purpose / role in the page:** Full-bleed site footer that closes the page with a green "Inspired by Problems…" brand band, then a 7-column sitemap/link matrix (brand + Products, Case study, Quick Links, Legal, About/Member of, Compare) plus store badges, social row, two CTA buttons, a decorative wordmark strip and the legal/copyright line.

**Elementor container id(s):**

```
#4d67b23                       ← footer root (e-con-full, e-parent) — ElementsKit template post id 15
├─ #b5ac10f                    ← green gradient "Inspired by Problems…" band
│   └─ #85014c9  heading
├─ #f72ac5d                    ← link-columns row (flex row)
│   ├─ #5be3e6c  brand column  (logo, social row, 4 store/partner badges)
│   ├─ #23d18c0  Products      (#7d23dde heading + #fa36e37 icon-list ×11)
│   ├─ #5d22f12  Case study    (#25e4457 heading + #a4740d1 icon-list ×9)
│   ├─ #21b7999  Quick Links   (#b21bb11 heading + #0ab0b7e icon-list ×13)
│   ├─ #baa3f62  Legal         (#4f8ffce heading + #515c361 icon-list ×3)
│   ├─ #c1aff9c  About         (#40c6931 heading + #1c3c5dd icon-list ×2 + #bd53358 "Member of" + 4 badge images)
│   └─ #038b8bd  Compare       (#26b4852 heading + #95b3655 icon-list ×4 + 2 buttons)
├─ #9840fd3  →  #a33213c  →  #b2cb519   ← absolutely-positioned decorative wordmark image
└─ #e0b6850  →  #54750c2                ← copyright bar
```

DOM wrapper: `<div class="ekit-template-content-markup ekit-template-content-footer ekit-template-content-theme-support">` → `<div data-elementor-type="wp-post" data-elementor-id="15" class="elementor elementor-15" data-elementor-post-type="elementskit_template">`. All footer CSS lives **exclusively** in `scope-15.css`; nothing for these ids exists in `kit7.css` or `scope-_global.css` (verified by id-grep).

---

#### Layout

##### Footer root `#4d67b23` (`e-con-full e-flex e-con e-parent`)
| Property | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| `--display` | flex | — | — |
| `--flex-direction` | column | — | — |
| `--container-widget-width` | 100% | — | — |
| `--container-widget-height` | initial | — | — |
| `--container-widget-flex-grow` | 0 | — | — |
| `--container-widget-align-self` | initial | — | — |
| `--flex-wrap-mobile` | wrap | — | — |
| margin | 0 0 0 0 | — | — |
| padding | `0 58px 0 58px` | `0 30px 0 30px` | `0 15px 0 15px` |
| background-image | `url("https://pickyassist.com/wp-content/uploads/2025/08/Footer-bg-optimized.png")` | — | — |
| background-position / size | `center center` / `cover` | — | — |
| background-color | not set (the dark ground comes entirely from the PNG) | | |
| border / radius / box-shadow / min-height | not set | | |

`data-settings="{"background_background":"classic"}"`. Because it is `e-con-full`, the Kit's `--container-max-width:1140px` does **not** apply — the footer is full-bleed edge-to-edge.
`--gap` is not declared on this root, so its four child containers fall back to the Kit default `--widgets-spacing: 20px 20px` (20px vertical gaps between band / columns-row / wordmark / copyright).

##### Green band `#b5ac10f` (`e-con-full e-flex e-con e-child`)
- `--display:flex; --flex-direction:column; --justify-content:center; --container-widget-width:100%; --container-widget-height:initial; --container-widget-flex-grow:0; --container-widget-align-self:initial; --flex-wrap-mobile:wrap`
- `--min-height:58px` → **mobile 45px**
- `--border-radius: 0px 0px 169px 169px` (only the two bottom corners; on a 58px-tall bar the browser clamps this to a full 58px semicircular scoop)
- margin 0, padding 0
- `.e-con { --align-self: center }`
- Background: `background-color: transparent; background-image: linear-gradient(90deg, #78CA0D 0%, #5A9E00 100%)` (`data-settings="{"background_background":"gradient"}"`)
- Width: **desktop `--width:100%`**, **tablet `--width:628px`**, mobile not set (Elementor `.e-con` default 100%)

##### Link-columns row `#f72ac5d` (`e-con-full e-flex e-con e-child`)
| Property | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| `--display` | flex | — | — |
| `--flex-direction` | row | — | — |
| `--gap` | `0px 46px` (`--row-gap:0px; --column-gap:46px`) | `40px 40px` (`--row-gap:40px; --column-gap:40px`) | — |
| `--flex-wrap` | not declared → computes to `nowrap` | `wrap` | `wrap` (via `--flex-wrap-mobile:wrap`) |
| `--container-widget-width` | initial | — | — |
| `--container-widget-height` | 100% | — | — |
| `--container-widget-flex-grow` | 1 | — | — |
| `--container-widget-align-self` | stretch | — | — |
| padding | `43px 0 0 0` | — | — |
| margin | 0 | — | — |
| `--align-self` | center | — | — |

##### Column widths (the seven children of `#f72ac5d`)
The captured CSS has its `@media` wrappers stripped; the two trailing width-only blocks are Elementor's standard `@media(min-width:768px)` (tablet) then `@media(min-width:1025px)` (desktop) emission.

| Column | Desktop `--width` | Tablet `--width` | Mobile |
|---|---|---|---|
| `#5be3e6c` brand | 27% | 199% | not set → 100% (stacked) |
| `#23d18c0` Products | 34% | 173% | 100% |
| `#5d22f12` Case study | 25% | 131% | 100% |
| `#21b7999` Quick Links | 27% | 10.647% | 100% |
| `#baa3f62` Legal | 33% | 127% | 100% |
| `#c1aff9c` About | 28% | 107% | 100% |
| `#038b8bd` Compare | 100% | 192% | 100% |

Every one of the seven columns additionally carries the identical box model: `--display:flex; --flex-direction:column; --container-widget-width:100%; --container-widget-height:initial; --container-widget-flex-grow:0; --container-widget-align-self:initial; --flex-wrap-mobile:wrap; --gap:0px 0px; --row-gap:0px; --column-gap:0px;` margin `0 0 0 0`, padding `0 0 0 0`. No background, border, radius or shadow on any column.

`#21b7999` (Quick Links) alone adds `.e-con { --flex-grow:0; --flex-shrink:0 }` — it is the only column pinned against flex shrinking.

##### Wordmark strip `#9840fd3` → `#a33213c`
Both: `--display:flex; --flex-direction:row; --container-widget-width:initial; --container-widget-height:100%; --container-widget-flex-grow:1; --container-widget-align-self:stretch; --flex-wrap-mobile:wrap;` margin 0, padding 0. `#9840fd3` also `.e-con { --align-self: center }`. No width, background or min-height on either.

##### Copyright bar `#e0b6850`
- `--display:flex; --flex-direction:row; --gap:0px 0px; --row-gap:0px; --column-gap:0px; --container-widget-width:initial; --container-widget-height:100%; --container-widget-flex-grow:1; --container-widget-align-self:stretch; --flex-wrap-mobile:wrap`
- margin `20px 0 25px 0`; padding `0`
- `.e-con { --align-self: center }`
- **Mobile:** `--justify-content: center`

**Dividers:** there are none. A property audit of the whole footer stylesheet returns *no* `box-shadow`, *no* `border-*` other than the two button borders, and no `<hr>`/`:after` rule. The only separation devices are the green band's 169px bottom radius and the background photo.

---

#### Content (verbatim)

**Band heading (H2):** `Inspired by Problems…`

**Column 1 — brand (no heading).** Logo image → then social row → then 4 store/partner badges.

**Column 2 heading (H2):** `Products`
1. `Teambox`
2. `Broadcaster V2`
3. `No Code Flow Builder`
4. `Smart Replies`
5. `Connector`
6. `All in one CRM`
7. `Conversational Funnel`
8. `WhatsApp Flows`
9. `Al Mate`  *(sic — capital "A", lowercase "l"; not "AI Mate", although the href is `/products/ai-mate/`)*
10. `WhatsApp Catalog Automation`
11. `WhatsApp Payment Automation`

**Column 3 heading (H2):** `Case study`
1. `Ecommerce`
2. `Agriculture`
3. `Travel ` *(trailing space in source)*
4. `Logistics & Cargo`
5. `NGO Sector`
6. `Electronics`
7. `Financial Services`
8. `Education`
9. `Healthcare`

**Column 4 heading (H2):** `Quick Links`
1. `Status Page`
2. `Products`
3. `Integration`
4. `Pricing`
5. `Help Desk`
6. `Blog`
7. `API Documentation`
8. `Affiliate Partners`
9. `Contact Sales`
10. `Demo Chatbots`
11. `WhatsApp Pricing Calculator`
12. ` ROI calculator` *(leading space in source; lowercase "c")*
13. `Call Tracking (Android)`

**Column 5 heading (H2):** `Legal`
1. `Privacy Policy`
2. `GDPR`
3. `Cancellation & Refund Policies`

**Column 6 heading (H2):** `About`
1. `About Us`
2. `Contact Us`

**Column 6 second heading (H2):** `Member of` — followed by 4 partner badge images (all `alt=""`).

**Column 7 heading (H2):** `Compare`
1. `Picky Assist Vs WATI`
2. `Picky Assist Vs Zoho CRM`
3. `Salesforce Alternative`
4. `Excel vs CRM`

**Buttons:** `We’re Hiring` (U+2019 curly apostrophe) · `Get Free Access`

**Copyright line:** `Copyright © 2026 Picky Assist Inc (USA) & Picky Assist Pvt Ltd (India)`
(raw markup: `<p>Copyright © 2026 Picky Assist Inc (USA) &amp; Picky Assist Pvt Ltd (India)</p>`)

**Alt text:** every image in the footer has `alt=""` (empty). Every social `<a>` contains an empty `<span class="elementor-screen-only"></span>` — **no accessible name on any of the five social links**.

There is **no newsletter form, no email capture and no signup input** anywhere in the footer. The only CTAs are the green band, the two buttons, and the store badges.

---

#### Components / cards

##### A. Link columns — 6 icon-list widgets, 42 items total
| Widget id | Column | Item count |
|---|---|---|
| `#fa36e37` | Products | 11 |
| `#a4740d1` | Case study | 9 |
| `#0ab0b7e` | Quick Links | 13 |
| `#515c361` | Legal | 3 |
| `#1c3c5dd` | About | 2 |
| `#95b3655` | Compare | 4 |

All six are styled **identically** — one shared recipe, no per-column deviation, and no responsive overrides at any breakpoint:

- Widget classes: `elementor-icon-list--layout-traditional elementor-list-item-link-full_width`
- `> .elementor-widget-container { margin: 23px 0px 0px 0px; padding: 0px 0px 0px 0px; }`
- Item spacing (Elementor "10px" gap control, split in half either side):
  `.elementor-icon-list-items:not(.elementor-inline-items) .elementor-icon-list-item:not(:last-child) { padding-block-end: calc(10px/2) }`
  `…:not(:first-child) { margin-block-start: calc(10px/2) }`
  → effective 10px between rows
- Inline-mode fallbacks also emitted (unused here): `.elementor-inline-items .elementor-icon-list-item { margin-inline: calc(10px/2) }`, wrapper `margin-inline: calc(-10px/2)`, `…:after { inset-inline-end: calc(-10px/2) }`
- `--e-icon-list-icon-size: 14px; --icon-vertical-offset: 0px` — **declared but inert: there are zero `.elementor-icon-list-icon` spans in the entire footer.** Every `<li>` is `<a href><span class="elementor-icon-list-text">Label</span></a>` only.
- `.elementor-icon-list-icon i { transition: color .3s }` / `.elementor-icon-list-icon svg { transition: fill .3s }` (also inert)
- Links have **no bullet, no icon, no underline, no box** — bare text.

Anatomy per column: `heading (H2, 18/700, #7ECB2A)` → 20px Kit widget gap → `23px` icon-list container top margin → link stack. Effective heading-to-first-link distance **43px**.

##### B. Store / partner badge tiles — 4, inside the brand column `#5be3e6c`
| # | Widget | Image | Natural size | Link | target |
|---|---|---|---|---|---|
| 1 | `#d51f2b6` | `.../2025/08/image-72-1-optimized.png` (`wp-image-84`) | 170×49 | `https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?pli=1` | `_blank` |
| 2 | `#79cf158` | `.../2025/08/Google-Play-optimized.png` (`wp-image-87`) | 166×49 | `https://play.google.com/store/apps/details?id=com.pickyassistcrm&pcampaignid=web_share` | `_blank` |
| 3 | `#ad14931` | `.../2025/08/App-Store-optimized.png` (`wp-image-86`) | 166×49 | `https://apps.apple.com/in/app/picky-crm/id6745926152` | `_blank` |
| 4 | `#fa20509` | `.../2025/08/meta-partner-optimized.png` (`wp-image-10161`) | 170×48 | `#` (dead link, no target) | — |

Styling, per tile:
- `#d51f2b6`: `> .elementor-widget-container { padding: 71px 14px 0px 0px }` — the large 71px top pad separates the badge stack from the social row
- `#79cf158`, `#ad14931`, `#fa20509`: `> .elementor-widget-container { padding: 12px 15px 0px 0px }`
- All: `text-align: left`; `img { width: 100% }` (image fills the column, so rendered size = column width, not the natural px)
- **Tablet:** no override (still `width:100%`)
- **Mobile:** `> .elementor-widget-container { padding: 15px 0px 0px 0px }`; `text-align: center`; `img { width: 150px }`
- No bg, no radius, no border, no shadow. Hover: `elementor-animation-grow` class is on the `<img>`.

##### C. "Member of" partner badges — 4, inside the About column `#c1aff9c`
Rendered after the `About` list and the `Member of` heading. **All four are plain images with no link, no caption and `alt=""`.**

| # | Widget | Image | Natural size | WP id |
|---|---|---|---|---|
| 1 | `#d109e44` | `https://pickyassist.com/wp-content/uploads/2025/08/unnamed-4-optimized.png` | 170×48 | `wp-image-11931` |
| 2 | `#3d839f4` | `https://pickyassist.com/wp-content/uploads/2025/08/unnamed-5-optimized.png` | 170×48 | `wp-image-11932` |
| 3 | `#35c76fb` | `https://pickyassist.com/wp-content/uploads/2025/08/unnamed-6-optimized.png` | 170×48 | `wp-image-11933` |
| 4 | `#8557043` | `https://pickyassist.com/wp-content/uploads/2025/08/unnamed-7-optimized.png` | 170×48 | `wp-image-11934` |

Identical styling on all four:
| | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| `> .elementor-widget-container` padding | `12px 15px 0px 0px` | — | `15px 0px 0px 0px` |
| `text-align` | left | — | center |
| `img width` | 100% | **25%** | **150px** |

Each `<img>` carries `class="elementor-animation-grow attachment-full size-full …"` and `loading="lazy"`.

##### D. Brand logo `#546d5c3`
```html
<a href="https://pickyassist.in/">
  <img width="198" height="61"
       src="https://pickyassist.com/wp-content/uploads/2025/08/Group-3-optimized.png"
       class="attachment-large size-large wp-image-65" alt="" loading="lazy" />
</a>
```
- No `target` (opens in same tab), and note it points to **pickyassist.in**, not `.com`.
- Only CSS: **mobile** `text-align: center`. No width override at any breakpoint → renders at its natural 198×61, left-aligned on desktop/tablet.
- No `elementor-animation-grow` on this image (unlike the badges).

##### E. Decorative wordmark `#b2cb519`
```html
<img width="450" height="57"
     src="https://pickyassist.com/wp-content/uploads/2025/08/image-73-optimized.png"
     class="attachment-large size-large wp-image-136" alt="" loading="lazy"
     srcset="…/image-73-optimized.png 450w, …/image-73-300x38-optimized.png 300w"
     sizes="auto, (max-width: 450px) 100vw, 450px" />
```
Widget classes `elementor-absolute elementor-widget elementor-widget-image`, `data-settings="{"_position":"absolute"}"`.

| | Desktop | Tablet (≤1024px) | Mobile (≤767px) |
|---|---|---|---|
| `left` (LTR) | `322px` | — | `0px` |
| `right` (RTL body) | `322px` | — | `0px` |
| `top` | `-72px` | — | `0px` |
| `text-align` | left | — | — |
| `img width` | **25%** | **50%** | **100%** |

Aspect ratio 450:57 ≈ 7.89:1. No `object-fit` is set anywhere.

---

#### Buttons & interactive elements

| Label | Type | Target href | Default style | Hover / active / focus | Animation / transition |
|---|---|---|---|---|---|
| `We’re Hiring` | Secondary (dark pill, icon-right) | `/careers/` (same tab) | bg `#0A3D2A`; color `#FFFFFF`; `fill:#FFFFFF`; border `1px solid #0A3D2A`; radius `30px 30px 30px 30px`; padding `8px 20px 8px 20px`; "Inter Tight" 17px / weight 400 / line-height 20.44px; letter-spacing not set; text-transform not set. Icon = inline SVG 25×24, positioned **right** of the label via `.elementor-button-content-wrapper { flex-direction: row-reverse }` with `gap: 10px`. Widget wrapper `padding: 44px 0 0 0`, `margin: 0`. Elementor size class `elementor-size-sm`. | `:hover, :focus { color: #7ECB2A }` and `:hover svg, :focus svg { fill: #7ECB2A }`. Background and border stay `#0A3D2A`. No active state defined. | none declared beyond Elementor's own button `transition` default |
| `Get Free Access` | Primary (lime pill, pulsing) | `https://app.pickyassist.com/signup/` — `target="_blank"` | bg `#78CA0D`; color `#FFFFFF`; `fill:#FFFFFF`; border `1px solid #0A3D2A`; radius `30px 30px 30px 30px`; padding `8px 18.06px 8px 18.06px`; "Inter Tight" 17px / weight 400 / line-height 20.44px. No icon. Widget wrapper `padding: 11px 0 0 0`, `margin: 0`. `elementor-size-sm`. | **No hover/focus rule declared.** | The widget div carries `id="glowing"`. Global CSS: `div#glowing a.elementor-button { animation: glowing 1300ms infinite; }` with `@keyframes glowing { 0% { background-color:#96d526; box-shadow:0 0 3px #96d526 } 50% { background-color:#68bb59; box-shadow:0 0 15px #68bb59 } 100% { background-color:#96d526; box-shadow:0 0 3px #96d526 } }` — **the animation overrides the declared `#78CA0D` background at runtime**, pulsing between `#96d526` and `#68bb59` with a growing/shrinking glow. |
| Brand logo | Image link | `https://pickyassist.in/` (same tab) | natural 198×61, no chrome | none declared | none |
| Chrome Web Store badge | Image link | `https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?pli=1` `_blank` | see Components §B | `elementor-animation-grow` | scale-up on hover |
| Google Play badge | Image link | `https://play.google.com/store/apps/details?id=com.pickyassistcrm&pcampaignid=web_share` `_blank` | see §B | `elementor-animation-grow` | scale-up on hover |
| App Store badge | Image link | `https://apps.apple.com/in/app/picky-crm/id6745926152` `_blank` | see §B | `elementor-animation-grow` | scale-up on hover |
| Meta partner badge | Image link | `#` (dead) | see §B | `elementor-animation-grow` | scale-up on hover |
| 4 × "Member of" badges | Image (not links) | — | see §C | `elementor-animation-grow` on the `<img>` | scale-up on hover |
| 42 × column links | Text link | see Iconography/link table below | "Inter Tight" 15px / 400 / 18px; `color:#FFFFFF`; no underline/icon; `elementor-list-item-link-full_width` makes the `<a>` span the column width | `.elementor-icon-list-item:hover .elementor-icon-list-text { color: #78CA0D }` | `transition: color 0.3s` on `.elementor-icon-list-text` |
| 5 × social icons | Icon link | see Iconography | see Iconography | `elementor-animation-grow` | scale-up on hover |

**Full link inventory (verbatim label → href → target):**

*Products* — `Teambox` → `/products/whatsapp-multi-agent-teambox/` · `Broadcaster V2` → `/products/broadcast-messages-on-whatsapp/` · `No Code Flow Builder` → `/products/whatsapp-nocode-chatbot-builder/` · `Smart Replies` → `/products/smart-replies/` · `Connector` → `/products/connector/` · `All in one CRM` → `/products/all-in-one-management-crm/` · `Conversational Funnel` → `/products/conversational-funnel/` · `WhatsApp Flows` → `/products/whatsapp-flows/` · `Al Mate` → `/products/ai-mate/` · `WhatsApp Catalog Automation` → `/products/whatsapp-catalog-automation/` · `WhatsApp Payment Automation` → `/products/whatsapp-payment-automation/` — **all same tab.**

*Case study* — `Ecommerce` → `/case-study/haifabz/` · `Agriculture` → `/case-study/cj-farms-agritech/` · `Travel ` → `/case-study/travel-zappy/` · `Logistics & Cargo` → `/case-study/jbc-express-freight` *(no trailing slash)* · `NGO Sector` → `/case-study/art-of-living/` · `Electronics` → `/case-study/gold-medal-electricals/` · `Financial Services` → `/case-study/nirmal-bang/` · `Education` → `/case-study/bizz-international/` · `Healthcare` → `/case-study/health-yana-ivf/` — **all same tab.**

*Quick Links* — `Status Page` → `http://status.pickyassist.com/` **`_blank`** *(plain http)* · `Products` → `/products/` · `Integration` → `/integrations/` · `Pricing` → `/pricing/` · `Help Desk` → `https://help.pickyassist.com/` **`_blank`** · `Blog` → `https://pickyassist.com/blog/` **`_blank`** · `API Documentation` → `https://help.pickyassist.com/api-documentation-v2/introduction` **`_blank`** · `Affiliate Partners` → `/affilate-partners/` *(sic — "affilate" misspelt in the URL)* · `Contact Sales` → `https://meet.pickyassist.com/team/sales/discovery` *(external but **same tab**)* · `Demo Chatbots` → `/whatsapp-chatbot-demo/` **`_blank`** *(internal but new tab)* · `WhatsApp Pricing Calculator` → `/whatsapp-pricing-calculator/` · ` ROI calculator` → `/picky-assist-roi-calculator/` · `Call Tracking (Android)` → `/channels/call-tracking-android/`

*Legal* — `Privacy Policy` → `https://pickyassist.com/resources/Privacy-Picky.pdf` **`_blank`** · `GDPR` → `https://pickyassist.com/resources/GDPR-Data-Processing-Agreement.pdf` **`_blank`** · `Cancellation & Refund Policies` → `https://pickyassist.com/resources/Refund-Policy-Picky-Assist.pdf` **`_blank`** — all three are direct PDF downloads.

*About* — `About Us` → `/about-us/` · `Contact Us` → `/contact-us/` — same tab.

*Compare* — `Picky Assist Vs WATI` → `/wati-alternative/` · `Picky Assist Vs Zoho CRM` → `/zoho-crm-alternative` *(no trailing slash)* · `Salesforce Alternative` → `https://pickyassist.com/blog/salesforce-crm-alternative/` **`_blank`** · `Excel vs CRM` → `/excel-vs-crm/`

None of the `_blank` links carry `rel="noopener"`.

**Tabs / accordions / carousels / swipers:** none — the footer contains no Swiper, no tab widget, no accordion, no counter, no marquee, no video embed, no lightbox.
**Popups / modals:** no popup is triggered from within the footer. (The `BUTTON class="pum-close popmake-close" Close` that appears at the tail of the outline slice belongs to the Popup Maker dialog `#pum-4436` — "booking-popup", theme 4361 — which is markup that *follows* the footer in the DOM, not part of it.)
**Sticky behaviour:** none — no `elementor-sticky*` class and no `data-settings` sticky key anywhere in the footer.
**Scroll animations:** none — no `elementor-invisible`, no `fadeInUp`/`animated` class, no `_animation` setting. The only animation classes present are `elementor-animation-grow` (hover) and the custom `#glowing` keyframe loop.
**Inline styles / z-index:** none in the footer markup.

---

#### Typography

| Role | Element(s) | Font-family | Size (desktop / tablet / mobile) | Weight | Line-height | Letter-spacing | Colour | Transform / style |
|---|---|---|---|---|---|---|---|---|
| Band heading (H2) | `#85014c9` | `"Inter Tight", Sans-serif` | **32px / 32px / 21px** | 500 | 42.757px | **-0.35px** | `#FFFFFF` | `text-transform: capitalize`; **`font-style: italic`**; `text-align: center` |
| Column heading (H2) ×7 | `#7d23dde` `#25e4457` `#b21bb11` `#4f8ffce` `#40c6931` `#bd53358` `#26b4852` | `"Inter Tight", Sans-serif` | **18px** (no responsive override) | **700** | not set | not set | `#7ECB2A` | none; inherits left align |
| Column link | all 6 icon-lists, `.elementor-icon-list-item > a` / `> .elementor-icon-list-text` | `"Inter Tight", Sans-serif` | **15px** (no responsive override) | 400 | **18px** | not set | `#FFFFFF` → hover `#78CA0D` | none |
| Button label | `#124df0e`, `#afe930e` | `"Inter Tight", Sans-serif` | **17px** | 400 | 20.44px | not set | `#FFFFFF` (hiring button hover `#7ECB2A`) | none |
| Copyright | `#54750c2` | `"Inter Tight", Sans-serif` | **14px** | **500** | 25.6px | not set | **`#EEEEEE`** | `text-align: center` |

Kit-level fallbacks that would apply if the above were absent: `.elementor-widget-heading .elementor-heading-title { font-family: var(--e-global-typography-primary-font-family); font-weight: var(--e-global-typography-primary-font-weight); color: var(--e-global-color-primary) }` and `.elementor-widget-icon-list .elementor-icon-list-text { color: var(--e-global-color-secondary) }` — both fully overridden here.

Note `#7ECB2A` (heading lime) and `#78CA0D` (link hover / band gradient start = `--e-global-color-primary`) are two **different** greens used side by side — do not consolidate them.

---

#### Iconography & media

**Social icon row `#8b5fd23`**
Widget classes: `elementor-grid-5 elementor-widget__width-inherit e-grid-align-mobile-center elementor-shape-rounded e-grid-align-center`.

- `--grid-template-columns: repeat(5, auto)`
- `width: 100%; max-width: 100%`
- `--icon-size: 33.058px`
- `--grid-column-gap: 8px`
- `.elementor-social-icon { --icon-padding: 1px }`
- Each of the five repeater items: `background-color: #02010100` — 8-digit hex with alpha `00`, i.e. **fully transparent**; the visible white disc comes from the SVG's own `<rect>`, not from CSS
- `.elementor-widget-container { text-align: center }` (declared at desktop and repeated at mobile)
- `> .elementor-widget-container { margin: 0px 0px 0px 0px; padding: 30px 0px 0px 0px }`
- Every `<a>` carries `elementor-icon elementor-social-icon elementor-social-icon- elementor-animation-grow elementor-repeater-item-XXXXXXX` — note the dangling `elementor-social-icon-` with no network suffix (custom SVGs, not Font Awesome brand icons)
- Each `<a>` opens with `target="_blank"` and contains an **empty** `<span class="elementor-screen-only"></span>`

The icons are **hand-authored inline SVGs**, not an icon font. Common recipe: a white rounded-square/circle plate (`fill="white"`) with a `#0A3D2A` stroke at `stroke-width="0.674576"`, and a `#0A3D2A` glyph.

| # | Network | href | Repeater class | SVG size / viewBox | Plate rect | Glyph |
|---|---|---|---|---|---|---|
| 1 | Facebook | `https://www.facebook.com/share/1ChAKCBjaB/` | `elementor-repeater-item-2d23201` | 34×34, `0 0 34 34` | `x=.337288 y=1.1283 w=32.3797 h=32.3797 rx=16.1898` | stroked path, `stroke:#0A3D2A stroke-width:.97139 stroke-linejoin:round` |
| 2 | Instagram | `https://www.instagram.com/pickyassist?igsh=M3NuMDlyd3phNG9v` | `elementor-repeater-item-6cce59d` | 34×34, `0 0 34 34` | `x=.486458 y=1.1283 w=32.3797 h=32.3797 rx=16.1898` | 3 stroked paths (`.97139`, `.97139`, `1.21424`) |
| 3 | LinkedIn | `https://www.linkedin.com/company/pickyassist/` | `elementor-repeater-item-fc9eab2` | 34×34, `0 0 34 34` | `x=.337288 y=.337288 w=33.0542 h=33.0542 rx=16.5271` | **filled** path, `fill:#0A3D2A`, `fill-rule=evenodd` |
| 4 | X | `https://x.com/pickyassist` | `elementor-repeater-item-9c2b4aa` | 34×34, `0 0 34 34` | `x=.635628 y=1.1283 w=32.3797 h=32.3797 rx=16.1898` | stroked path, `.97139`, round caps + joins |
| 5 | YouTube | `https://www.youtube.com/pickyassist` | `elementor-repeater-item-f2f4c40` | **35×35, `0 0 35 35`** | `x=.784722 y=.79139 w=33.0542 h=33.0542 rx=16.5271` | 2 **filled** paths, `fill:#0A3D2A` |

The YouTube SVG's intrinsic box is 35×35 while the other four are 34×34; `--icon-size:33.058px` normalises the rendered box.

**Button icon (`#124df0e`)** — inline SVG, `width="25" height="24" viewBox="0 0 25 24"`: white rounded plate `<rect x="0.561768" width="24" height="24" rx="12" fill="white">` + right-arrow path `stroke="#0A3D2A"` with `stroke-linecap="round" stroke-linejoin="round"`. Placed inside `<span class="elementor-button-icon">` which appears **before** the text span in the DOM but renders **after** it because of `flex-direction: row-reverse`.

**All image assets in the footer**

| Widget | src | Intrinsic | alt | WP class | Notes |
|---|---|---|---|---|---|
| `#546d5c3` | `https://pickyassist.com/wp-content/uploads/2025/08/Group-3-optimized.png` | 198×61 | `""` | `attachment-large size-large wp-image-65` | lazy; wrapped in `<a href="https://pickyassist.in/">` |
| `#d51f2b6` | `…/2025/08/image-72-1-optimized.png` | 170×49 | `""` | `elementor-animation-grow attachment-full size-full wp-image-84` | lazy |
| `#79cf158` | `…/2025/08/Google-Play-optimized.png` | 166×49 | `""` | `elementor-animation-grow attachment-full size-full wp-image-87` | lazy |
| `#ad14931` | `…/2025/08/App-Store-optimized.png` | 166×49 | `""` | `elementor-animation-grow attachment-full size-full wp-image-86` | lazy |
| `#fa20509` | `…/2025/08/meta-partner-optimized.png` | 170×48 | `""` | `elementor-animation-grow attachment-full size-full wp-image-10161` | lazy |
| `#d109e44` | `…/2025/08/unnamed-4-optimized.png` | 170×48 | `""` | `elementor-animation-grow attachment-full size-full wp-image-11931` | lazy, no link |
| `#3d839f4` | `…/2025/08/unnamed-5-optimized.png` | 170×48 | `""` | `elementor-animation-grow attachment-full size-full wp-image-11932` | lazy, no link |
| `#35c76fb` | `…/2025/08/unnamed-6-optimized.png` | 170×48 | `""` | `elementor-animation-grow attachment-full size-full wp-image-11933` | lazy, no link |
| `#8557043` | `…/2025/08/unnamed-7-optimized.png` | 170×48 | `""` | `elementor-animation-grow attachment-full size-full wp-image-11934` | lazy, no link |
| `#b2cb519` | `…/2025/08/image-73-optimized.png` | 450×57 | `""` | `attachment-large size-large wp-image-136` | lazy; `srcset` 450w + `image-73-300x38-optimized.png` 300w; `sizes="auto, (max-width: 450px) 100vw, 450px"` |
| `#4d67b23` bg | `…/2025/08/Footer-bg-optimized.png` | — | — | CSS background | `center center / cover` |

No `object-fit` is declared on any footer image. Only the sized-by-CSS images (`width:100%` / `25%` / `50%` / `150px`) deviate from their intrinsic size; height is always `auto` via the theme's `img { height: auto }`.

---

#### Notes for rebuild

1. **Two identical CSS blocks, second wins.** `scope-15.css` contains BLOCK 39 and BLOCK 40 which are byte-identical except one line: BLOCK 39 points the footer background at `https://test.pickyassist.com/…/Footer-bg-optimized.png` and BLOCK 40 at `https://pickyassist.com/…/Footer-bg-optimized.png`. The production URL wins by source order. A staging URL is still being shipped in the payload — worth cleaning up on rebuild.

2. **Media queries were stripped from the captured dumps.** Breakpoint attribution above follows Elementor's fixed emission order — base (all) → `@media(max-width:1024px)` → `@media(max-width:767px)` → `@media(min-width:768px)` → `@media(min-width:1025px)`. Consequently the `--width` values are *min-width* scoped: mobile gets **no** width at all (columns fall to `.e-con`'s default 100% and stack), tablet gets the `min-width:768px` set, desktop gets the `min-width:1025px` set.

3. **Desktop column widths sum to 274%.** With `flex-wrap` resolving to `nowrap` at desktop, 27+34+25+27+33+28+100 vastly overflows and every column is shrunk. The layout is therefore governed in practice by flex's default `min-width:auto` floors (each column can't shrink below its longest word / the 198px logo), with `#21b7999` (Quick Links) pinned by `--flex-grow:0; --flex-shrink:0` at a hard 27% and `#038b8bd` (Compare) given a 100% basis so it absorbs the remainder. Do **not** try to reproduce this with a clean 7-column grid and expect the same optical rhythm — measure the rendered widths.

4. **Tablet widths are editor-drag artifacts.** 199% / 173% / 131% / **10.647%** / 127% / 107% / 192% at `min-width:768px`, combined with `--flex-wrap:wrap` and a 40px gap. Every value exceeds 100% except Quick Links at 10.647%, so at 768–1024px each column wraps onto its own row and overflows the container horizontally. This is a genuine defect in the source; decide deliberately whether to reproduce or fix it.

5. **`--flex-wrap` is never declared at desktop**, only `--flex-wrap-mobile:wrap`. `flex-wrap: var(--flex-wrap)` with an undefined custom property is invalid-at-computed-value-time and falls back to the initial value `nowrap`. Rebuild must use `nowrap` on desktop, `wrap` on tablet and mobile.

6. **The green band is a "scoop", not a rectangle.** `--border-radius: 0 0 169px 169px` on a `min-height:58px` element: the browser's radius-overflow clamp reduces both bottom corners to ~58px, producing a full semicircular sweep on each end. At tablet the band is a fixed `628px` centred pill; at desktop it is `100%` wide; at mobile it is 100% wide with `min-height:45px` and the heading drops to 21px.

7. **`#b2cb519` is absolutely positioned and deliberately overlaps upward.** `top:-72px; left:322px` (with an RTL mirror using `right:322px`) pulls the 450×57 wordmark strip **72px above** its `#a33213c` parent — it overlaps the bottom of the link-columns row. No `z-index` is set anywhere in the footer, so stacking is pure DOM order and the wordmark paints over anything earlier that it overlaps. On mobile the offsets reset to `0/0` and `img{width:100%}`, so it becomes an ordinary in-flow-looking full-width band.

8. **`#bd53358` has a literal CSS typo:** `padding: 023px 0px 0px 0px` (leading zero). It parses as `23px` in every browser — keep it or normalise, but be aware it is not `0` + `23px`.

9. **`#glowing` is an ID selector on the widget wrapper, not the anchor.** The rule is `div#glowing a.elementor-button { animation: glowing 1300ms infinite }`, and the keyframes animate `background-color`, so the Elementor-set `background-color:#78CA0D` on that button is never actually seen — the button perpetually cycles `#96d526 → #68bb59 → #96d526` with a `3px → 15px → 3px` glow. An ID is used, so it must remain unique on the page.

10. **Custom / non-obvious classes to preserve:** `ekit-template-content-markup ekit-template-content-footer ekit-template-content-theme-support` (ElementsKit template wrapper — this is an ElementsKit footer template, not an Elementor Theme Builder location); `elementor-widget__width-inherit` on `#8b5fd23` and `#54750c2`; `elementor-widget-mobile__width-initial` on `#54750c2`; `elementor-grid-5`, `e-grid-align-center`, `e-grid-align-mobile-center`, `elementor-shape-rounded` on the social widget; `elementor-list-item-link-full_width` on all six icon-lists; `elementor-absolute` on `#b2cb519`; `elementor-size-sm` on both buttons.

11. **Vertical rhythm depends on the Kit's widget spacing.** `kit7.css` sets `.elementor-widget:not(:last-child){ margin-block-end: 20px }` and `.elementor-element{ --widgets-spacing: 20px 20px }`. Combined with the per-widget paddings this produces: heading → first link **43px** (20 + 23); logo → social row **50px** (20 + 30); social row → Chrome badge **91px** (20 + 71); badge → badge **32px** (20 + 12); About list → "Member of" **43px** (20 + 23); Compare list → "We're Hiring" **64px** (20 + 44); "We're Hiring" → "Get Free Access" **31px** (20 + 11). Drop the Kit rule and the whole footer collapses.

12. **Accessibility gaps to flag (present in the original):** all 11 images have `alt=""`; all five social links have an empty `.elementor-screen-only` span and therefore no accessible name; the column headings are `<h2>` (seven sibling H2s inside a footer, no `<nav>` or `<footer>` landmark element anywhere — the root is a plain `<div>`); `#fa20509` links to `#`; the `Status Page` link is plain `http://`; no `_blank` link has `rel="noopener"`.

13. **The copyright reads "2026"** — hard-coded, not dynamically generated.


---

## Part 8 — Completeness audit

*An adversarial pass over every spec above — what a rebuild would still get wrong, with element ids and file evidence.*



### Gaps found

#### A. Interactive mechanisms nobody owns

**1. Popup Maker modal `#pum-4436` / `#popmake-4436` — the site's only lightbox/modal, covered by ZERO specs.**
- `body.html:5664–5695`. Outline shows only its close button (`outline.txt:2240` — `BUTTON class="pum-close popmake-close"`), because `outline.py` skips `<div>`, so a walk of outline.txt alone misses the whole widget.
- Markup: `<div id="pum-4436" role="dialog" aria-modal="false" class="pum pum-overlay pum-theme-4361 pum-theme-lightbox popmake-overlay click_open">` › `<div id="popmake-4436" class="pum-container popmake theme-4361 size-custom">` › `.pum-content.popmake-content[tabindex=0]` › `<button class="pum-close popmake-close" aria-label="Close">×</button>`.
- `data-popmake` config: slug `booking-popup`, `theme_id 4361`, trigger `click_open`, cookie `pum-4436` set `on_popup_close` for `1 month`, size `custom` → `custom_width:97%`, `custom_height:380px` + `custom_height_auto:1`, `location:center`, `animation_type:fade` / `350ms` / origin `center top`, `zindex:1999999999`, `overlay_click:false`, `esc_press:false`, `mobile_disabled:null`.
- Styling (`all-styles.css:53–57`, theme 4361 "lightbox"): overlay `rgba(0,0,0,0.60)`; container `padding:18px; border-radius:3px; border:8px solid #000000; box-shadow:0 0 30px 0 rgba(2,2,2,1); background:#FFFFFF`; close button `26×26`, `top:-13px; right:-13px`, `border-radius:26px`, `border:2px solid #fff`, `background:#000`, `font:24px/24px Arial`, `color:#fff`.
- **The popup content is empty in the capture** (`<p></p>`) — the spec set has no record that this modal exists, let alone that its body is unrecoverable.

**2. Three CTAs are popup triggers, and all three specs describe them as ordinary links.**
- `#2bc3683` "Contact Sales" (`body.html:2085`) — classes `popmake-4436 one-line-button`, and its `<a>` has **`href=""`** (`outline.txt:651`). Header spec lists it as a plain button.
- `#077215d` "Schedule Meeting" (`body.html:2179`) — class `popmake-4436`, `href=""` (`outline.txt:745`). Hero spec calls it a CTA with no popup note.
- `#a6103cc` "Book a Live Demo" (`body.html:5038`) — class `popmake-4436 elementor-align-center`, `href=""`. ROI spec lists it as a link.
- `.one-line-button` on `#2bc3683` is also undocumented: `display:inline-block!important; width:auto!important` + `.one-line-button .elementor-widget-container{display:inline-block!important; white-space:nowrap!important; width:auto!important}`.

**3. Cal.com booking embed — undocumented third-party modal.**
- `index.html:206`: `<div style="visbility:hidden;width:0;height:0;position:absolute" class="appoinmentbrtn" data-cal-link="team/sales/discovery" data-cal-namespace="" data-cal-config='{"layout":"month_view"}'>` — a hidden proxy trigger in `<body>`.
- `index.html:7298–7307`: `Cal("init",{origin:"https://meet.pickyassist.com"})` + `Cal("ui",{"theme":"light","styles":{"branding":{"brandColor":"#000000"}},"hideEventTypeDetails":false,"layout":"month_view"})`.
- `index.html:~236`: a delegated handler clicks `.appoinmentbrtn` for any `[data-target=".contact-sales"]`. **No `.contact-sales` element exists on this page** (`grep contact-sales body.html` → 0), so the handler is inert here — but the Cal.com script still loads and the hidden div still renders.

**4. HelpDesk AI chat widget (floating) — completely absent from all specs.**
- `index.html:183–194`: `window.HelpDeskConfig = { apiUrl: "https://desk.pickyassist.com/api" }` + `<script src="https://desk.pickyassist.com/widget.js" async defer>`.
- `index.html:196–199`: `#hd-widget-root { background-color: transparent!important; }`.
- It is injected at runtime, so `grep hd-widget body.html` → 0. This is the page's floating chat launcher and no section owns it.

**5. Industry tabs activate on HOVER, not click — and the teams spec says the script is empty.**
- The `teams` spec states: "`#20d23ce` HTML widget — renders EMPTY in the captured DOM (its `<script>`/`<style>` payload was stripped by the capture)." **This is wrong.** `index.html:4834–4843` contains the payload:
  ```js
  document.addEventListener("mouseover", function (e) {
      const el = e.target.closest(".eael-tab-nav-item");
      if (!el) return;
      el.click();
  });
  ```
  A document-level mouseover delegate that clicks any EAEL tab nav item. This is the activation model for `#6ec679d` / `#mytab` (`outline.txt:1189`) and the `industries` spec's "pill tab-bar switches" description omits it.
- Container `#a95fe64` (`outline.txt:1175`) is therefore not a decorative orphan; it is the tab-interaction owner.

**6. Mega-menu panels also open on CLICK (tap) — the five mega-menu specs document hover only.**
- `index.html:~225–236`, DOMContentLoaded handler:
  ```js
  document.querySelectorAll('.ekit-menu-nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
      e.stopPropagation();
      const panel = this.nextElementSibling;
      if (panel && panel.classList.contains('elementskit-megamenu-panel'))
        panel.classList.toggle('elementskit-dropdown-open');
    });
  });
  ```
- All six panel specs (`mm-products`, `mm-industries`, `mm-solutions` A/B, `mm-resources`, `mm-freetools`) assert "opens on **hover**, not click". There is a second, JS-driven toggle state (`.elementskit-dropdown-open`) nobody documents.

**7. Geo-IP currency switcher (`ipapi.co`) — misattributed in the hero spec.**
- Hero spec says `#5f2b778` = "`<link>` to Fancybox CSS" and `#2cbcfe0` = "empty in capture (Fancybox init script, stripped)". **Both are wrong.**
  - `index.html:3607–3618` — `#5f2b778` contains the Fancybox CSS link **and** `<script src=".../fancybox.umd.js">` **and** `Fancybox.bind("[data-fancybox]", {})`. The init is here, not stripped.
  - `index.html:3621–3690` — `#2cbcfe0` is a **geo-IP / localStorage currency switcher**: reads `localStorage['pky_country_code']`, else `fetch('https://ipapi.co/json/')`, then `setup_country_price_load()` toggles `.USD_curr` / `.inr_curr` `display` and clicks `.e-n-tab-title` elements.
- This directly drives the ROI block: `body.html` contains `<span class="inr_curr">&nbsp;₹</span><span class="USD_curr" style="display:none">&nbsp;$</span>` inside the Average Deal Size field.

**8. ROI calculator form — the actual form controls and logic are undocumented.**
- ROI spec covers `#81abb64 html widget → <div id="leadcalculator">` and stops. The widget (`index.html:6271–6432`) contains the page's **only form controls**: `input.leads` (500), `input.dealSize` (5000), `input.conversionRate` (10), `input.missedLeads` (30), `input.reEngagement` (40) — all `type="number"` — plus `<button onclick="calculateROI()">` with `<img src="/wp-content/uploads/2025/11/cal-optimized.png">` and label "Show My Revenue Boost".
- Styling (`all-styles.css`, custom CSS): `.input-line{display:flex; align-items:center; border:1.2px solid #DDE0E4; border-radius:10px; padding:10px 14px; color:#6E757C; background:#fff; font:400 18px "Inter Tight"}`; `.input-line input{border:none;outline:none;width:80px;text-align:center;font-weight:500;color:#111;margin:0 6px;padding:0}` with spinners removed; `div#leadcalculator button{background:#7ECB2A; color:#fff; width:100%; margin-top:25px; font:700 21px "Inter Tight"; border-radius:7px; display:flex; align-items:center; justify-content:center; padding:16px 10px}`; grid via `.col-12/.col-6/.col-4` (100/50/33.33%, `padding:0 15px`, `.col-4{margin-top:25px}`).
- Undocumented behaviours: on submit it rewrites `.missedPercent/.missedCount/.missedLossAmount/.missedCRNote/.missedDealsNote/.reengagePercent/.reengageLossAmount/.reengageCustomersNote/.totalLossAmount/.boostedRevenue/.recommendedPlan/.roiPercent`, then `document.querySelector(".resultx")?.scrollIntoView({behavior:"smooth",block:"start"})` — i.e. `#2bffa1e` (`.resultx`) is a **smooth-scroll target**. Plan tiers are geo-dependent (`localStorage.pky_country_code === 'IN'` → ₹0 / ₹2,499 / ₹3,999 / ₹4,999; else $0 / $39 / $49 / $69).
- Responsive: `@media (min-width:768px) and (max-width:1010px){ .col-4,.col-6{width:100%} }` — a **non-Elementor breakpoint** that only the ROI spec hints at.

**9. ElementsKit off-canvas mobile drawer — orphaned by the section slicing.**
- `slice.py` puts the header at `outline.txt` lines 1–78, but the drawer markup lands at lines 643–646 (inside the `06-megamenu-freetools` slice, whose spec explicitly says these "belong to the header template… not to the panel" and then does not spec them).
- Elements: `<button class="elementskit-menu-hamburger elementskit-menu-toggler" aria-label="hamburger-icon">` (`outline.txt:72`, `body.html:61`) with `data-hamburger-icon="https://pickyassist.in/wp-content/uploads/2025/08/menu-02.svg"`, `data-hamburger-icon-type="url"`, `data-responsive-breakpoint="1024"`, fallback inline SVG 30×30 `fill="#78CA0D"`; `<div class="elementskit-nav-identity-panel">` › `<a class="elementskit-nav-logo" href="https://pickyassist.com"><img …/Layer-1-optimized.png title="Layer 1"></a>` + `<button class="elementskit-menu-close elementskit-menu-toggler">X</button>` (`body.html:2078`); `<div class="elementskit-menu-overlay elementskit-menu-offcanvas-elements elementskit-menu-toggler ekit-nav-menu--overlay">` (`body.html:2079`).
- **The overlay is force-disabled**: `.elementskit-menu-overlay { display: none !important; }` (custom CSS) — the drawer opens with no scrim. Nobody documents this.
- Drawer styling lives in `css/scope-1789.css` lines 313, 330, 335, 342, 346, 376, 379, 383, 722, 739, 744, 751 (`.elementskit-nav-identity-panel`, `.elementskit-menu-close`, `.elementskit-nav-logo > img`) across three breakpoints — entirely unclaimed.

**10. Mobile-only header CTAs styled as buttons inside the drawer.**
- `#5688267` (desktop CTA cluster) is `elementor-hidden-tablet elementor-hidden-mobile`, so below 1024px the *only* Log In / Get Free Access CTAs are menu items `#menu-primary li.menu-item-3945` / `li.menu-item-3946` (`outline.txt:64–69`, `body.html:63`).
- Custom CSS: desktop `.menu-item-3945, .menu-item-3946 { display:none }`; `@media (min-width:768px) and (max-width:1010px)` and `@media (max-width:767px)` → `display:block`, plus `.menu-item-3945{background:#7ECB2A}`, `.menu-item-3946{background:#0A3D2A}`, `.menu-item-3945 a, .menu-item-3946 a{color:#fff!important; display:block!important; text-align:center}`. No spec covers these two mobile CTA pills.

**11. Footer "Get Free Access" has a pulsing keyframe animation.**
- `#afe930e` (`outline.txt:2230`, `body.html:5629`) carries the custom CSS ID **`id="glowing"`** — footer spec mentions "2 buttons" in `#038b8bd` without ids or this behaviour.
- `all-styles.css:164`: `div#glowing a.elementor-button { animation: glowing 1300ms infinite; }` with `@keyframes glowing { 0%,100%{background-color:#96d526; box-shadow:0 0 3px #96d526} 50%{background-color:#68bb59; box-shadow:0 0 15px #68bb59} }`.
- Sibling `#124df0e` "We're Hiring" (`href="/careers/"`, white 24×24 rounded rect + arrow SVG) is also unnamed in the footer spec.

**12. Industry-panel carousel arrow skin (`.lowq`) undocumented.**
- All 8 panel carousels (`#9cc9b62 #25844c3 #58fbda2c #243ddd80 #5bf939c2 #170fbde8 #5764b22 #7fb8128c`) carry class `lowq`.
- `.lowq i.icon.icon-chevron-left, .lowq i.icon.icon-chevron-right { width:50px; height:50px; display:flex; align-items:center; justify-content:center; color:#7ECB2A }` and `@media(max-width:767px){ .lowq .elementor-swiper-button{ display:none !important } }` — arrows are removed entirely on mobile.
- Also: each of these 8 carousels has **exactly one** `carousel_items` entry (`{"slide_title":"Education"}` etc.) yet runs `autoplay:yes, autoplay_speed:5000, infinite:yes, arrows:yes, speed:500` — worth stating, since a reader would assume multi-slide.

**13. Trust-bar carousel `#df55423` is a distinct, faster autoplay config.**
- `autoplay_speed:2000`, `speed:100`, `offset_sides:"right"`, `offset_width:100px`, `image_spacing_custom:30px`, `slides_to_show 4 / 3 / 1`, `pause_on_interaction:yes`, **no `pause_on_hover`** and **no `arrows`** — a near-continuous ticker, materially different from `#db2a4de` (4000ms / 500 / 20px gap / `pause_on_hover:yes`) and `#1c19c25` (3 → 2 on mobile, `arrows:yes`, mobile `offset_width:100px`). The hero spec says only "auto-playing 4-slide".

**14. `.eael-wrapper-link` whole-card click targets.**
- 23 occurrences (`body.html`), e.g. `<a href="/case-study/jbc-express-freight/" class="eael-wrapper-link-e52cad4 --eael-wrapper-link-tag">` wrapping trust-bar slide `#e52cad4` (`outline.txt:750`). Wrapper-link ids: `00bf345 1d4c059 302e5f9 31e5b37 35709fe 35dcd97 39c13ab 3d43e8e 439465d 52d970c 55630e9 57a6f3c 5fb1592 7ca00fa 8c159b2 97a9f78 a51befa ac27afd b1c9d67 badaee0 df7fec0 e52cad4 e78f6ca`. Note slide 2 of the trust bar (`#3e2aead`) has **no** wrapper link — an asymmetry no spec records.

#### B. Global page chrome nobody owns

**15. Skip link — unowned, and possibly unstyled.**
- `outline.txt:1–2` / `body.html:9`: `<a class="skip-link screen-reader-text" href="#content">Skip to content</a>`, targeting `<main id="content" class="site-main post-4389 …">` (`body.html:2157`, `outline.txt:714`).
- `grep 'skip-link\|screen-reader-text' all-styles.css` → **0 matches**. Its visually-hidden rule lives in hello-elementor `reset.css`, which is not in the capture — so a rebuild from these specs would render a visible "Skip to content" link at the top-left.

**16. `<main id="content">` wrapper itself is unowned.** No spec assigns the `.site-main` element or `<body class="home … elementor-kit-7 elementor-page-4389">` (`index.html:760`), which is where the kit-level tokens land.

**17. Scroll-to-top, preloader, breadcrumb, announcement bar, cookie/GDPR banner, exit-intent popup, floating WhatsApp button — genuinely absent.** Verified: `scroll-to-top / scrolltop / backtotop / go-top / ekit-scroll / preloader / announce / notification-bar / cookie-notice / cookieconsent / borlabs / cmplz / moove_gdpr` all return 0 in both `body.html` and `index.html`; the only `breadcrumb` hit is inside the Yoast JSON-LD graph (`index.html:28`), and the only `gdpr` hits are content copy (badge image + footer PDF link). The single popup is the click-triggered `#pum-4436` above — there is no exit-intent or timed popup.

#### C. Third-party embeds / scripts affecting UI

**18. Google Tag Manager `GTM-K2M93KL`** (`index.html:176–181`) plus a `<noscript>` iframe at the very top of `<body>` (`body.html:1`, `height=0 width=0 style="display:none;visibility:hidden"`), and **gtag `G-8QCGSJKG12`** (`index.html:768`). GTM can inject arbitrary UI; no spec mentions it.

**19. FirstPromoter affiliate tracking** — `fpr("init",{cid:"hin3dnyj"}); fpr("click");` + `https://cdn.firstpromoter.com/fpr.js` (`index.html:200–205`).

**20. jQuery UI 1.13.3 from `code.jquery.com`** — `<link rel="stylesheet" href="https://code.jquery.com/ui/1.13.3/themes/base/jquery-ui.css">` + `jquery-ui.min.js` (`index.html:3402–3403`). A full external theme stylesheet loaded on this page with no documented consumer; it can restyle inputs/widgets.

**21. Fancybox from jsDelivr** (`index.html:3610–3618`) — partially covered by the hero spec but with the wrong widget attribution (see #7). Also undocumented: the inline override `.fancybox-caption-wrap, .fancybox-infobar, .fancybox-toolbar { opacity:1; visibility:visible; }` (`all-styles.css:~121`).

**22. `ipapi.co` geolocation fetch** (see #7) — a runtime network call that mutates visible ROI-block currency markers.

#### D. Structural / factual corrections

**23. Header transparency is not documented and contradicts the stated background.**
- `#12507fb` `data-settings` (`body.html:17`) includes `"transparent":"yes"` with `"transparent_on":["desktop","tablet","mobile"]`, `"scroll_distance":{"size":60}`, `"she_offset_top":0`, `"she_width":100%`, `"she_padding":{top:0,bottom:0}`, and `"scroll_distance_hide_header":{"size":500}`.
- The header spec records only the 500px hide threshold and asserts `background-color:#EDFFF3`. But `ext/she-header-style.css` defines `.she-header-transparent-yes { background-color: rgba(0,0,0,0) !important; position: absolute !important; z-index: 99; }` — at scroll 0 the bar is **transparent and absolutely positioned**, only becoming the fixed mint bar (`.she-header{position:fixed!important;top:0}`, `z-index:9999`) after **60px** of scroll. The 500px value governs the hide-on-scroll-down class `.headerup { transform: translateY(-110vh) !important; transition: transform .4s ease-in-out }` — also undocumented.

**24. Section slice boundaries in `slice.py` cut four sections mid-container**, so the first lines of each are missing from the spec author's input:
- `#b72e0d1` starts at `outline.txt:715` but `07-hero` slice begins at 721 (hero shell + `#e9fec8d` + `#7020fb1` + `#8a77477` fell into `06-megamenu-freetools`).
- `#1ef2051` starts at 1177 but `11-industries-tabs` begins at 1180.
- `#32cf420` starts at 1723 but `12-case-studies` begins at 1726.
- `#488f3d1` starts at 1783 but `13-roi-calculator` begins at 1787.
- `#a32080d` starts at 1958 but `14-differentiators-trust` begins at 1961.
- `#4d67b23` starts at 2020 but `15-footer` begins at 2055 (the green band `#b5ac10f`/`#85014c9` and the brand column were only picked up incidentally by the `trust` spec).

**25. Base plugin/theme stylesheets are missing from the capture, so "not set" claims across every spec are unverified.**
- `index.html` references 24 stylesheets (`reset.css theme.css header-footer.css frontend.min.css swiper.min.css e-swiper.min.css general.min.css site.css widget-styles.css widget-counter/heading/icon-box/icon-list/image/social-icons/nav-menu/nested-carousel.min.css style.min.css block-library-style.css responsive.css apple-webkit.min.css e-animation-grow.min.css fadeIn/fadeInUp.min.css she-header-style.css`) but `ext/` holds only 6.
- Concretely absent: `.pum-overlay{` → 0 hits in `all-styles.css` (Popup Maker `site.css` missing — no positioning/animation base for #1); `.elementskit-megamenu-panel{` → 0 hits (ElementsKit `widget-styles.css` missing — the panel's closed state and the `data-vertical-menu` width application are unrecoverable, which `mm-freetools` correctly flags but the other four panel specs do not).

**26. Element-type mislabel to be aware of when reading the outline:** `outline.py` emits `WIDGET[mobile__width-initial] #54750c2` (`outline.txt:2237`) — that is a regex artifact of `elementor-widget-mobile__width-initial`; the widget is `text-editor.default` (the copyright line). Any other `WIDGET[...__width-...]` labels in the outline are the same artifact.



---

## Part 9 — Rebuild plan

If the goal is to reproduce or improve this page, this is the order to work in and the decisions to make.

### 9.1 Tokens to define first

Everything else depends on these. The current site hard-codes values instead of using tokens — fixing that is the highest-leverage change.

```css
:root {
  /* colour */
  --ink:            #14140F;   /* all primary text */
  --forest:         #0A3D2A;   /* dark bands, outline buttons, footer */
  --leaf:           #7ECB2A;   /* primary action */
  --surface:        #FFFFFF;
  --mint-100:       #F7FBF9;   /* faintest wash */
  --mint-200:       #F0FFF8;
  --mint-300:       #EDFFF3;   /* header bar */
  --mint-400:       #D4FFEA;
  --cream:          #F5F5EB;
  --danger:         #EC3B3B;   /* problem-state only, never interactive */
  --danger-tint:    #FDEBEB;
  --danger-tint-2:  #F9C8C8;
  --muted:          #707070;
  --muted-strong:   #464646;
  --line:           #E2E2E2;

  /* radius */
  --r-card:  15px;
  --r-pill:  50px;
  --r-notch: 50px 50px 0 50px;   /* the signature asymmetric card */

  /* elevation */
  --shadow-card:  0 0 4.17px rgba(0,0,0,.10);
  --shadow-cta:   0 0 9px    rgba(0,0,0,.32);
  --shadow-glow:  8px 4px 80px rgba(10,61,42,.10);

  /* motion */
  --ease:          ease-in-out;
  --dur-hover:     .3s;
  --dur-header:    .4s;
  --stagger:       300ms;
}
```

### 9.2 Rationalise the type scale

The live site uses **26 distinct font sizes**. Collapse to eight steps and the design will read as more deliberate, not less:

| Step | Size / line-height | Tracking | Use |
|---|---|---|---|
| Display XL | 90 / 108 | −2px | ROI stat numbers |
| Display L | 56 / 67.2 | −1.827px | Hero H1 |
| Display M | 46 / 55 | −1.04px | Section H2 |
| Heading | 32 / 40 | −0.88px | Sub-headings |
| Title | 24 / 31 | −0.35px | Card headings |
| Lead | 20 / 30 | −0.22px | Intro paragraphs |
| Body | 18 / 27 | −0.2px | Default text, button labels |
| Small | 16 / 25.6 | −0.18px | Captions, nav |

Keep **Inter Tight** and the **400 / 500 / 700** weight set. Drop the unused 600.

### 9.3 Build order

1. **Tokens + type scale** (§9.1–9.2).
2. **Container primitive** — 1140px max, full-bleed modifier, tablet 1024 / mobile 767 breakpoints.
3. **Button component** — two variants, pill, right-aligned circular icon badge. Get the asymmetric padding right (§3.1); it defines the look.
4. **Card primitives** — icon-box, benefit-list, media-card, plus the `--r-notch` signature variant.
5. **Header** — three scroll states (§4.3) before anything else, because it changes how the hero is composed (the hero must sit *under* a transparent bar for the first 60px).
6. **Mega-menu panels** — five templates, each its own width (`900 / 1300 / 799 / 1077 / 737 / 899px`), hover-triggered on desktop, accordion in the mobile drawer.
7. **Sections in page order** (Part 7).
8. **Motion pass last** — entrance `fadeInUp` with 300 ms stagger, `scale(1.1)` hover, carousel configs (§4.5).

### 9.4 Fix these while rebuilding

The teardown surfaced concrete defects. None are cosmetic-only.

| # | Issue | Why it matters |
|---|---|---|
| 1 | **Modal traps focus with no escape** — `esc_press: false`, `overlay_click: false`, `aria-modal="false"` | Keyboard and screen-reader users can be stranded. Enable both, set `aria-modal="true"`. |
| 2 | **Two dead `nav-menu` widgets** (`#0afda52`, `#543439f`) hidden on all three breakpoints | Ships duplicate nav markup to every visitor; screen readers may still reach it. Delete. |
| 3 | **Eight single-slide carousels** with autoplay + arrows + infinite | Swiper chrome and JS for content that never moves. Render as static panels. |
| 4 | **Logo `alt=""`** in the header | The site's primary brand link is unlabelled. |
| 5 | **Both currencies in the DOM** until `ipapi.co` resolves | Flash of wrong price; a blocked/slow third-party call leaves both visible. Resolve server-side. |
| 6 | **Pulsing footer CTA** uses `#96d526` / `#68bb59` — neither is in the palette | Off-system colour, and a 1300 ms infinite animation ignores `prefers-reduced-motion`. |
| 7 | **"Automotive" vs "Automative"** — tab label and panel heading disagree | Straightforward copy bug, visible to users. |
| 8 | **2.5 MB HTML** from inline CSS | Switch Elementor to external CSS files; this is the single biggest performance win available. |
| 9 | **jQuery UI base theme** loaded from CDN with no consumer | Remove: a render-blocking external stylesheet for nothing. |
| 10 | **26 font sizes / 13 radii / 6 shadows** hard-coded | Tokenise (§9.1) or the drift continues. |
| 11 | **Carousel arrows vanish on mobile** (`.lowq`) with no dots substituted | No affordance that the content is swipeable. |
| 12 | **`prefers-reduced-motion` is never honoured** anywhere on the page | 94 scale-hovers, 17 entrance animations, 11 autoplaying carousels and an infinite pulse, all unconditional. |

### 9.5 What is genuinely good here — keep it

- **The asymmetric `50px 50px 0 50px` card.** A cheap, memorable form that does more brand work than any logo placement on the page.
- **The pill button with a flush circular icon badge.** Distinctive and consistently applied across 32 instances.
- **Red used only to describe the problem, never on a control.** Disciplined and unusual.
- **Proof before product.** The trust bar and Before/After land before any feature copy.
- **One typeface, one accent colour.** The restraint is why a page this dense still reads cleanly.

---

## Appendix — how this was produced

| | |
|---|---|
| Source | `https://pickyassist.com/` fetched 4 August 2026 |
| HTML analysed | 2,535,358 bytes |
| CSS analysed | 1,358,857 chars across 43 inline `<style>` blocks + 6 external plugin stylesheets |
| Elements indexed | 756 uniquely-styled Elementor elements, indexed by id with all `:hover` and `@media` rules |
| DOM outline | 2,240 nodes, sliced into 15 section files |
| Extraction | 15 parallel agents, one per section, each reading the raw DOM and the per-element CSS index |
| Verification | 1 adversarial completeness critic (Part 8), which found 26 gaps — the material ones are folded into Parts 3 and 4 |
| Agent tool calls | 670 |

**Known limits.** Six of the 24 referenced stylesheets were not captured (`reset.css`, `theme.css`, Popup Maker `site.css`, ElementsKit `widget-styles.css` among them), so some "not set" statements in Part 7 reflect base styles that exist but were not read — Part 8 §25 lists exactly which. Nothing here was measured from a rendered browser; all values are as-authored in CSS.
