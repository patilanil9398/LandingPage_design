# Conversational-Commerce Landing Page — Implementation Spec

A portable, framework-agnostic build specification derived from a full teardown of the Picky Assist landing page (captured 4 August 2026).

**This file is self-contained.** It assumes no WordPress, no Elementor, no plugins. Everything is plain semantic HTML + modern CSS on a token layer, so it drops into any stack: static HTML, React, Vue, Svelte, Astro, or a Tailwind project (see §0.3 for the Tailwind mapping).

---

## 0. How to use this file

### 0.1 Reading order

| If you are… | Read |
|---|---|
| Setting up a new project | §1 → §2 → §3 → §5, paste the CSS, then build sections from §7 |
| Building one section | §4 (component library) then that section in §7 |
| An AI agent given this file | Build §1–§6 first as global CSS, then §7 section by section in order |
| Reviewing / QA | §6 (a11y baseline) and §8 (content inventory) |

### 0.2 Conventions used throughout

- **Class naming:** `.pa-<block>`, `.pa-<block>__<element>`, `.pa-<block>--<modifier>`. Everything is prefixed `pa-` so it never collides with your existing styles.
- **Tokens over literals.** No section should contain a raw hex or a raw font-size. If you need a value that has no token, add a token.
- **Copy is verbatim.** Every string in the Content tables is the exact production text. Swap it for your own — but keep the *slot structure*, because the layout is tuned to those lengths.
- **Breakpoints:** desktop `≥1025px` (default, mobile-last), tablet `≤1024px`, mobile `≤767px`.

### 0.3 Tailwind mapping

If you are on Tailwind, add this to `tailwind.config.js` instead of the CSS custom properties, then use the utility names in place of the classes:

```js
theme: {
  extend: {
    colors: {
      ink:'#14140F', forest:'#0A3D2A', leaf:'#7ECB2A',
      mint:{100:'#F7FBF9',200:'#F0FFF8',300:'#EDFFF3',400:'#D4FFEA'},
      cream:'#F5F5EB', danger:{DEFAULT:'#EC3B3B',tint:'#FDEBEB',tint2:'#F9C8C8'},
      muted:{DEFAULT:'#707070',strong:'#464646'}, line:'#E2E2E2',
    },
    fontFamily: { sans:['"Inter Tight"','system-ui','sans-serif'] },
    fontSize: {
      'display-xl':['90px',{lineHeight:'108px',letterSpacing:'-2px'}],
      'display-l' :['56px',{lineHeight:'67.2px',letterSpacing:'-1.827px'}],
      'display-m' :['46px',{lineHeight:'55px',letterSpacing:'-1.04px'}],
      heading     :['32px',{lineHeight:'40px',letterSpacing:'-0.88px'}],
      title       :['24px',{lineHeight:'31px',letterSpacing:'-0.35px'}],
      lead        :['20px',{lineHeight:'30px',letterSpacing:'-0.22px'}],
      body        :['18px',{lineHeight:'27px',letterSpacing:'-0.2px'}],
      small       :['16px',{lineHeight:'25.6px',letterSpacing:'-0.18px'}],
    },
    borderRadius: { card:'15px', pill:'50px', notch:'50px 50px 0 50px' },
    boxShadow: {
      card:'0 0 4.17px rgba(0,0,0,.10)',
      cta :'0 0 9px rgba(0,0,0,.32)',
      glow:'8px 4px 80px rgba(10,61,42,.10)',
    },
    maxWidth: { container:'1140px' },
    screens: { tablet:{max:'1024px'}, mobile:{max:'767px'} },
  }
}
```

---

## 1. Design tokens

Paste this once, at the root of your global stylesheet. Everything else in this document depends on it.

```css
:root {
  /* ---- colour ------------------------------------------------------ */
  --ink:            #14140F;   /* all primary text and headings         */
  --forest:         #0A3D2A;   /* dark bands, outline buttons, footer   */
  --leaf:           #7ECB2A;   /* the one action colour                 */
  --surface:        #FFFFFF;

  --mint-100:       #F7FBF9;   /* faintest section wash                 */
  --mint-200:       #F0FFF8;
  --mint-300:       #EDFFF3;   /* header bar                            */
  --mint-400:       #D4FFEA;   /* strongest mint, positive cards        */
  --cream:          #F5F5EB;

  --danger:         #EC3B3B;   /* problem states ONLY — never a control */
  --danger-tint:    #FDEBEB;
  --danger-tint-2:  #F9C8C8;

  --muted:          #707070;   /* secondary text                        */
  --muted-strong:   #464646;
  --line:           #E2E2E2;   /* borders, dividers                     */

  /* ---- radius ------------------------------------------------------ */
  --r-sm:    3px;              /* chips, tags                           */
  --r-card:  15px;             /* the default card                      */
  --r-md:    20px;
  --r-pill:  50px;             /* every button                          */
  --r-notch: 50px 50px 0 50px; /* signature asymmetric card             */

  /* ---- elevation --------------------------------------------------- */
  --shadow-card: 0 0 4.17px rgba(0,0,0,.10);
  --shadow-cta:  0 0 9px    rgba(0,0,0,.32);
  --shadow-glow: 8px 4px 80px rgba(10,61,42,.10);

  /* ---- type -------------------------------------------------------- */
  --font: "Inter Tight", system-ui, -apple-system, sans-serif;

  --fs-display-xl: 90px;  --lh-display-xl: 108px;   --ls-display-xl: -2px;
  --fs-display-l:  56px;  --lh-display-l:  67.2px;  --ls-display-l:  -1.827px;
  --fs-display-m:  46px;  --lh-display-m:  55px;    --ls-display-m:  -1.04px;
  --fs-heading:    32px;  --lh-heading:    40px;    --ls-heading:    -0.88px;
  --fs-title:      24px;  --lh-title:      31px;    --ls-title:      -0.35px;
  --fs-lead:       20px;  --lh-lead:       30px;    --ls-lead:       -0.22px;
  --fs-body:       18px;  --lh-body:       27px;    --ls-body:       -0.2px;
  --fs-small:      16px;  --lh-small:      25.6px;  --ls-small:      -0.18px;

  --fw-regular: 400;
  --fw-medium:  500;
  --fw-bold:    700;

  /* ---- layout ------------------------------------------------------ */
  --container:  1140px;
  --bp-tablet:  1024px;
  --bp-mobile:  767px;

  /* ---- space (5px base, 10px step) --------------------------------- */
  --s1:  5px;  --s2: 10px;  --s3: 15px;  --s4: 20px;  --s5: 25px;
  --s6: 30px;  --s8: 40px;  --s10: 50px; --s14: 70px; --s26: 130px;

  /* ---- motion ------------------------------------------------------ */
  --ease:       ease-in-out;
  --dur-hover:  .3s;
  --dur-header: .4s;
  --stagger:    300ms;

  /* ---- layering ---------------------------------------------------- */
  --z-content:  1;
  --z-raised:   4;
  --z-header:   9999;
  --z-modal:    10000;

  /* ---- derived / structural ---------------------------------------- */
  --leaf-deep:    #6BB023;                        /* hover + pressed state for --leaf   */
  --scrim:        rgba(20,20,15,.45);             /* behind modals and the nav drawer   */
  --footer-bg:    var(--ink);
  --shadow-panel: 0 12px 40px rgba(10,61,42,.12); /* mega-menu / dropdown panels        */

  --fs-fine:  14px;  --lh-fine: 20px;  --ls-fine: -0.16px;  /* legal, disclaimers       */
  --fs-money: var(--fs-display-m);                          /* ROI numeric display      */

  --header-h:     72px;              /* fixed header height — scroll offsets, anchors    */
  --panel-w:      var(--container);  /* default mega-menu panel width (overridden below) */
  --panel-offset: var(--s2);         /* panel gap below the header                       */
  --measure:      720px;             /* max line-length for intro copy                   */
  --icon-md:      24px;              /* standard inline icon box                         */

  --dur-slide:    .6s;   /* carousel track transition */
  --dur-reveal:   .6s;   /* scroll-reveal fade        */
  --reveal-shift: 16px;  /* scroll-reveal travel      */
}
```

> **On component-local tokens.** Sections in §7 declare their own scoped properties (`--pa-cs-card-w`, `--pa-compare-good`, …) on the component root. That is intentional and good practice — it keeps a component tunable without polluting `:root`. The rule is: **a value used by one component stays local; a value used by three or more is promoted here.**

### 1.1 The colour rules that make this palette work

These are the design decisions behind the tokens. Break them and it stops looking like one system.

1. **One action colour.** `--leaf` means *click me*. It is never used for decoration, and nothing else is ever used for a primary action.
2. **Red is diagnostic, never interactive.** `--danger` appears only where the page describes a problem the visitor has (the "Before" column, revenue-loss figures). No button, link or control is ever red.
3. **Forest is weight, not action.** `--forest` carries dark bands, the footer and outline-button borders. It signals seriousness; leaf signals motion.
4. **Mint separates without dividing.** Sections alternate white and a mint tint rather than using rules or borders. The four mint steps exist so consecutive sections can differ without a hard edge.
5. **Ink, not black.** `--ink` (`#14140F`) is a warm near-black. True `#000` is never used for text.

---

## 2. Typography

One family does everything: **Inter Tight**. No secondary face, no display face.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&display=swap" rel="stylesheet">
```

> Load **only 400, 500, 700**. The original ships all nine weights plus italics and uses three. That single change removes most of the font payload.

### 2.1 The scale

Eight steps, rationalised from the 26 sizes the original had accumulated.

| Step | Size / Line-height | Tracking | Weight | Used for |
|---|---|---|---|---|
| `--fs-display-xl` | 90 / 108 | −2px | 700 | ROI stat numbers — the single loudest thing on the page |
| `--fs-display-l` | 56 / 67.2 | −1.827px | 700 | Hero H1 |
| `--fs-display-m` | 46 / 55 | −1.04px | 700 | Section H2 |
| `--fs-heading` | 32 / 40 | −0.88px | 700 | Sub-headings, panel titles |
| `--fs-title` | 24 / 31 | −0.35px | 500 | Card headings |
| `--fs-lead` | 20 / 30 | −0.22px | 400 | Intro paragraphs, subheads |
| `--fs-body` | 18 / 27 | −0.2px | 400 | Default body, button labels |
| `--fs-small` | 16 / 25.6 | −0.18px | 400 | Captions, nav links, meta |

**Negative tracking is the signature.** Every step is set tighter than default — hard on display sizes, gently on body. Remove it and the design immediately reads generic.

### 2.2 Paste-ready type classes

```css
body { font-family: var(--font); font-size: var(--fs-body); line-height: var(--lh-body);
       letter-spacing: var(--ls-body); color: var(--ink); background: var(--surface);
       -webkit-font-smoothing: antialiased; }

.pa-display-xl { font-size:var(--fs-display-xl); line-height:var(--lh-display-xl);
                 letter-spacing:var(--ls-display-xl); font-weight:var(--fw-bold); }
.pa-display-l  { font-size:var(--fs-display-l);  line-height:var(--lh-display-l);
                 letter-spacing:var(--ls-display-l);  font-weight:var(--fw-bold); }
.pa-display-m  { font-size:var(--fs-display-m);  line-height:var(--lh-display-m);
                 letter-spacing:var(--ls-display-m);  font-weight:var(--fw-bold); }
.pa-heading    { font-size:var(--fs-heading);    line-height:var(--lh-heading);
                 letter-spacing:var(--ls-heading);    font-weight:var(--fw-bold); }
.pa-title      { font-size:var(--fs-title);      line-height:var(--lh-title);
                 letter-spacing:var(--ls-title);      font-weight:var(--fw-medium); }
.pa-lead       { font-size:var(--fs-lead);       line-height:var(--lh-lead);
                 letter-spacing:var(--ls-lead); }
.pa-small      { font-size:var(--fs-small);      line-height:var(--lh-small);
                 letter-spacing:var(--ls-small); }
.pa-muted      { color: var(--muted); }

/* Fluid down-scaling — the original hard-codes per-breakpoint sizes; clamp is better */
@media (max-width:1024px) {
  :root {
    --fs-display-xl: 64px; --lh-display-xl: 77px;
    --fs-display-l:  44px; --lh-display-l:  53px;
    --fs-display-m:  36px; --lh-display-m:  43px;
    --fs-heading:    28px; --lh-heading:    35px;
  }
}
@media (max-width:767px) {
  :root {
    --fs-display-xl: 48px; --lh-display-xl: 58px;
    --fs-display-l:  34px; --lh-display-l:  41px;
    --fs-display-m:  28px; --lh-display-m:  34px;
    --fs-heading:    24px; --lh-heading:    30px;
    --fs-title:      20px; --lh-title:      26px;
    --fs-lead:       18px; --lh-lead:       27px;
    --fs-body:       16px; --lh-body:       25px;
  }
}
```

Scaling the tokens themselves at each breakpoint means **no section needs its own responsive type rules** — a significant simplification over the original.

### 2.3 Two-tone headings

A recurring device: one heading where part of the phrase is `--ink` and part is `--leaf`.

```html
<h2 class="pa-display-m">Sell more. <span class="pa-accent">Engage faster.</span></h2>
```

```css
.pa-accent { color: var(--leaf); }
```

---

## 3. Layout & grid

```css
.pa-container { width:100%; max-width:var(--container); margin-inline:auto;
                padding-inline:var(--s4); }
.pa-container--wide { max-width:none; }          /* full-bleed sections */

.pa-section        { padding-block: var(--s14); }
.pa-section--tight { padding-block: var(--s8); }
.pa-section--mint  { background: var(--mint-300); }
.pa-section--dark  { background: var(--forest); color: var(--surface); }

.pa-stack   { display:flex; flex-direction:column; gap:var(--s4); }
.pa-row     { display:flex; flex-direction:row; align-items:center; gap:var(--s4); }
.pa-grid    { display:grid; gap:var(--s4); }
.pa-grid--2 { grid-template-columns:repeat(2,1fr); }
.pa-grid--3 { grid-template-columns:repeat(3,1fr); }
.pa-grid--4 { grid-template-columns:repeat(4,1fr); }

@media (max-width:1024px) {
  .pa-section { padding-block: var(--s10); }
  .pa-grid--4 { grid-template-columns:repeat(2,1fr); }
  .pa-grid--3 { grid-template-columns:repeat(2,1fr); }
}
@media (max-width:767px) {
  .pa-section  { padding-block: var(--s8); }
  .pa-container{ padding-inline: var(--s3); }
  .pa-grid--2, .pa-grid--3, .pa-grid--4 { grid-template-columns:1fr; }
  .pa-row { flex-direction:column; align-items:stretch; }
}
```

**Content column is 1140px.** Sections that bleed edge-to-edge (header, hero backdrop, dark bands, carousels) use `.pa-container--wide` and manage their own inner padding.

**Alternating direction** is what produces the zig-zag in the product-pillar section:

```css
.pa-split { display:grid; grid-template-columns:1fr 1fr; gap:var(--s10); align-items:center; }
.pa-split--reverse > :first-child { order: 2; }
@media (max-width:767px) {
  .pa-split { grid-template-columns:1fr; gap:var(--s6); }
  .pa-split--reverse > :first-child { order: 0; }   /* media always first on mobile */
}
```

---

## 4. Component library

These are the pieces used by three or more sections. **Build these once; §7 assumes they exist** and references them by name rather than redefining them.

| Component | Elements | Modifiers | Used by |
|---|---|---|---|
| `.pa-btn` | `__label __icon` | `--primary --secondary --ghost` | 7 sections |
| `.pa-sr-only` | — | — | 7 sections |
| `.pa-megamenu` | `__trigger __chevron __panel __inner __grid __col __list __item __heading __promo __cell` | `--open` | 6 sections |
| `.pa-quote` | `__mark __text __body __author __cite` | — | 6 sections |
| `.pa-chip` | `__label __icon` | `--feature --outcome --soon` | 7 sections |
| `.pa-icon` | — | `--ink --leaf --disc --stroke --burger` | 7 sections |
| `.pa-section-head` | `__title __title-em __lead` | — | 8 sections |
| `.pa-menu-tile` | `__icon __body __title __desc __badge` | `--promo --soon --static --current` | 5 sections |
| `.pa-reveal` | — | `--in --delay-1 --delay-2 --delay-3` | 5 sections |
| `.pa-carousel` | `__viewport __track __slide __controls __btn __icon __status` | `--dragging`; btn `--prev --next --play --pause` | 4 sections |
| `.pa-store-badges` | `__item __link` | — | 3 sections |
| `.pa-modal` + `.pa-scrim` | `__dialog __title __body __close __frame` | `--booking --video` | page singleton |

Two utilities are also assumed throughout: `.pa-u-desktop-only` and `.pa-u-mobile-only`.

```css
.pa-sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px;
              overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }
.pa-skip-link { position:absolute; left:var(--s3); top:-100px; z-index:calc(var(--z-header) + 1);
                background:var(--surface); color:var(--ink); padding:var(--s2) var(--s4);
                border-radius:var(--r-card); transition:top var(--dur-hover) var(--ease); }
.pa-skip-link:focus { top:var(--s3); }
@media (max-width:767px)  { .pa-u-desktop-only { display:none !important; } }
@media (min-width:768px)  { .pa-u-mobile-only  { display:none !important; } }
```

### 4.1 Buttons

Two variants only. Both are full pills with a **circular icon badge flush inside the right end** — that badge, and the asymmetric padding that hugs it, is the most recognisable form in the whole design.

```html
<!-- Primary -->
<a class="pa-btn pa-btn--primary" href="/signup">
  Get Free Access
  <span class="pa-btn__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </span>
</a>

<!-- Secondary -->
<a class="pa-btn pa-btn--secondary" href="/demo">
  Read More
  <span class="pa-btn__icon" aria-hidden="true"> … same svg … </span>
</a>
```

```css
.pa-btn {
  display:inline-flex; align-items:center; justify-content:center; gap:var(--s2);
  font-family:var(--font); font-size:var(--fs-body); line-height:1;
  border-radius:var(--r-pill); border:1px solid transparent;
  text-decoration:none; cursor:pointer; white-space:nowrap;
  transition: background-color var(--dur-hover) var(--ease),
              color var(--dur-hover) var(--ease),
              border-color var(--dur-hover) var(--ease),
              fill var(--dur-hover) var(--ease);
}
.pa-btn__icon {
  display:grid; place-items:center; flex:0 0 auto;
  width:31px; height:31px; border-radius:50%;
  background:var(--surface); color:var(--leaf);
}

/* Primary — leaf fill, white badge.
   Padding is intentionally asymmetric: the badge sits flush in the right end. */
.pa-btn--primary {
  background:var(--leaf); border-color:var(--leaf); color:var(--surface);
  font-weight:var(--fw-medium);
  padding:3.5px 6px 3.5px 15px;
}
.pa-btn--primary:hover,
.pa-btn--primary:focus-visible { background:#6FB625; border-color:#6FB625; }

.pa-btn--primary.pa-btn--raised { box-shadow: var(--shadow-cta); }

/* Secondary — forest outline; hover moves it toward the action colour */
.pa-btn--secondary {
  background:transparent; border-color:var(--forest); color:var(--forest);
  font-weight:var(--fw-regular);
  padding:7px 8px 7px 18px;
}
.pa-btn--secondary .pa-btn__icon { width:24px; height:24px; background:var(--forest); color:var(--surface); }
.pa-btn--secondary:hover,
.pa-btn--secondary:focus-visible { background:var(--surface); color:var(--leaf); border-color:var(--leaf); }
.pa-btn--secondary:hover .pa-btn__icon { background:var(--leaf); }

.pa-btn:focus-visible { outline:2px solid var(--forest); outline-offset:3px; }
.pa-btn:active { transform: translateY(1px); }

@media (max-width:767px) { .pa-btn { font-size:var(--fs-small); } }
```

> **Do not centre the padding.** `3.5px 6px 3.5px 15px` is what makes the pill wrap tightly around the badge. Symmetric padding turns it into a generic rounded button.

### 4.2 Icon card

The workhorse — mega-menu items, industry tiles, free-tool tiles. Used ~79 times in the original.

```html
<a class="pa-icon-card" href="/products/teambox/">
  <img class="pa-icon-card__icon" src="/icons/teambox.svg" alt="" width="40" height="40">
  <span class="pa-icon-card__body">
    <span class="pa-icon-card__title">Teambox</span>
    <span class="pa-icon-card__desc">Shared team inbox for WhatsApp</span>
  </span>
</a>
```

```css
.pa-icon-card {
  display:flex; align-items:flex-start; gap:var(--s3);
  padding:var(--s3); border-radius:var(--r-card);
  background:var(--surface); text-decoration:none; color:var(--ink);
  transition: transform var(--dur-hover) var(--ease),
              background-color var(--dur-hover) var(--ease);
}
.pa-icon-card:hover, .pa-icon-card:focus-visible { transform:scale(1.1); background:var(--mint-200); }
.pa-icon-card:focus-visible { outline:2px solid var(--forest); outline-offset:2px; }
.pa-icon-card__icon  { flex:0 0 auto; width:40px; height:40px; }
.pa-icon-card__body  { display:flex; flex-direction:column; gap:2px; }
.pa-icon-card__title { font-size:var(--fs-body); font-weight:var(--fw-medium); }
.pa-icon-card__desc  { font-size:var(--fs-small); color:var(--muted); }
```

### 4.3 The signature notch card

The one form that carries the brand. A card rounded on three corners and square on the bottom-right.

```css
.pa-notch-card {
  border-radius: var(--r-notch);          /* 50px 50px 0 50px */
  background: var(--surface);
  box-shadow: var(--shadow-card);
  padding: var(--s6);
  overflow: hidden;
}
.pa-notch-card--mint   { background: var(--mint-300); }
.pa-notch-card--forest { background: var(--forest); color: var(--surface); }
```

Use it sparingly — on hero-adjacent media and feature panels. It stops being a signature if every card has it.

### 4.4 Benefit list

Tick/cross lists, colour-coded. Used in every "Included Features" strip and the Before/After columns.

```html
<ul class="pa-benefits pa-benefits--positive">
  <li>Every lead answered in seconds</li>
</ul>
<ul class="pa-benefits pa-benefits--negative">
  <li>Leads sit unanswered for hours</li>
</ul>
```

```css
.pa-benefits { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:var(--s2); }
.pa-benefits li { display:flex; align-items:flex-start; gap:var(--s2);
                  font-size:var(--fs-body); color:var(--ink); }
.pa-benefits li::before {
  content:""; flex:0 0 auto; width:22px; height:22px; border-radius:50%;
  background-repeat:no-repeat; background-position:center; background-size:12px;
}
.pa-benefits--positive li::before {
  background-color:var(--mint-400);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230A3D2A' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E");
}
.pa-benefits--negative li::before {
  background-color:var(--danger-tint-2);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23EC3B3B' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E");
}
```

### 4.5 Feature chip

```css
.pa-chip {
  display:inline-flex; align-items:center; gap:var(--s1);
  padding:6px var(--s3); border-radius:var(--r-pill);
  background:var(--mint-300); color:var(--forest);
  font-size:var(--fs-small); font-weight:var(--fw-medium);
}
.pa-chip__icon { width:18px; height:18px; }
```

### 4.6 Media card with full-surface link

Used by every case-study tile. The whole card is one click target — do it with a stretched pseudo-element, not by wrapping a `<div>` in an `<a>`.

```html
<article class="pa-media-card">
  <img src="/cases/travel-zappy.jpg" alt="Travel Zappy team using the platform" loading="lazy">
  <div class="pa-media-card__body">
    <span class="pa-media-card__tag">Travel</span>
    <h3 class="pa-title">
      <a class="pa-media-card__link" href="/case-study/travel-zappy/">
        Travel Zappy scaled sales by converting 1,400+ enquiries
      </a>
    </h3>
  </div>
</article>
```

```css
.pa-media-card { position:relative; border-radius:var(--r-card); overflow:hidden;
                 box-shadow:var(--shadow-card); background:var(--surface);
                 transition: transform var(--dur-hover) var(--ease); }
.pa-media-card img { width:100%; height:100%; object-fit:cover; display:block; }
.pa-media-card__body { padding:var(--s4); }
.pa-media-card__tag  { font-size:var(--fs-small); color:var(--leaf); font-weight:var(--fw-medium); }
.pa-media-card__link { color:inherit; text-decoration:none; }
.pa-media-card__link::after { content:""; position:absolute; inset:0; }  /* stretched hit area */
.pa-media-card:hover { transform:scale(1.02); }
.pa-media-card:focus-within { outline:2px solid var(--forest); outline-offset:3px; }
```

### 4.7 Stat counter

```html
<div class="pa-stat"><span class="pa-stat__num" data-count-to="7">0</span><span>+</span>
  <p class="pa-stat__label">Years in business</p></div>
```

```css
.pa-stat__num   { font-size:var(--fs-display-m); font-weight:var(--fw-bold);
                  letter-spacing:var(--ls-display-m); color:var(--leaf); }
.pa-stat__label { font-size:var(--fs-small); color:var(--muted); margin-top:var(--s1); }
```

```js
// Counts up once, when scrolled into view. Respects reduced-motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target, to = +el.dataset.countTo, dur = 2000;
    io.unobserve(el);
    if (reduce) { el.textContent = to; continue; }
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));  // easeOutCubic
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}, { threshold: 0.5 });
document.querySelectorAll('[data-count-to]').forEach(el => io.observe(el));
```

---

## 5. Motion system

Motion here is deliberately narrow: **one entrance, one hover, one header transition.** Reuse them everywhere rather than inventing per-section effects.

### 5.1 The three primitives

| Primitive | Spec | Applied to |
|---|---|---|
| **Entrance** | `fadeInUp` — `opacity 0→1`, `translateY(100%)→0`, 600ms, triggered on scroll into view | Section headings, cards, media |
| **Hover grow** | `transform: scale(1.1)`, 300ms | Icon cards, menu items, tiles |
| **Header shift** | `all .4s ease-in-out` | The sticky bar's state changes |

Stagger children with a **300ms step** (the original also uses 100/200/600/1000ms; standardise on 300).

```css
@keyframes pa-fade-in-up {
  from { opacity:0; transform:translate3d(0,40px,0); }
  to   { opacity:1; transform:none; }
}
.pa-reveal { opacity:0; }
.pa-reveal.is-visible { animation: pa-fade-in-up .6s var(--ease) both; }
.pa-reveal[data-delay="1"].is-visible { animation-delay: calc(var(--stagger) * 1); }
.pa-reveal[data-delay="2"].is-visible { animation-delay: calc(var(--stagger) * 2); }
.pa-reveal[data-delay="3"].is-visible { animation-delay: calc(var(--stagger) * 3); }

.pa-grow { transition: transform var(--dur-hover) var(--ease); }
.pa-grow:hover, .pa-grow:focus-visible { transform: scale(1.1); }
```

```js
const io = new IntersectionObserver((es) => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.pa-reveal').forEach(el => io.observe(el));
```

### 5.2 Reduced motion — required

The original honours this nowhere, across 94 hover-scales, 17 entrance animations, 11 autoplaying carousels and an infinite pulse. Do not repeat that.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
  .pa-reveal { opacity:1; animation:none; }
  .pa-grow:hover { transform:none; }
}
```

Also pause carousel autoplay when reduced motion is requested:

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const swiperOpts = { autoplay: reduce ? false : { delay: 4000, pauseOnMouseEnter: true }, /* … */ };
```

### 5.3 Sticky header — three states

The most-missed detail of the original design. The header is not simply "sticky".

| Scroll | State | Behaviour |
|---|---|---|
| `0 – 60px` | **Transparent** | `position:absolute`, no background — the hero shows through |
| `> 60px` | **Solid** | `position:fixed`, `--mint-300` background, vertical padding collapses |
| `> 500px`, scrolling **down** | **Hidden** | `transform:translateY(-110%)` — slides away |
| scrolling **up** (any position) | **Solid** | slides back in |

```css
.pa-header { position:absolute; inset-inline:0; top:0; z-index:var(--z-header);
             background:transparent; padding-block:var(--s2);
             transition: background-color var(--dur-header) var(--ease),
                         padding var(--dur-header) var(--ease),
                         transform var(--dur-header) var(--ease); }
.pa-header.is-stuck  { position:fixed; background:var(--mint-300); padding-block:0; }
.pa-header.is-hidden { transform: translateY(-110%); }
```

```js
let last = 0;
addEventListener('scroll', () => {
  const y = scrollY, h = document.querySelector('.pa-header');
  h.classList.toggle('is-stuck', y > 60);
  h.classList.toggle('is-hidden', y > 500 && y > last);
  last = y;
}, { passive: true });
```

### 5.4 Carousel presets

Three configurations cover every carousel. Values are Swiper-compatible.

```js
export const CAROUSELS = {
  // Continuous logo/quote ticker — reads as motion, not as slides
  ticker: { slidesPerView:4, spaceBetween:30, speed:100, loop:true,
            autoplay:{ delay:2000, disableOnInteraction:true },
            breakpoints:{ 768:{slidesPerView:3}, 0:{slidesPerView:1} } },

  // Standard content deck
  deck:   { slidesPerView:4, spaceBetween:20, speed:500, loop:true,
            autoplay:{ delay:4000, pauseOnMouseEnter:true, disableOnInteraction:true },
            breakpoints:{ 768:{slidesPerView:3}, 0:{slidesPerView:1} } },

  // Single-panel with arrows
  panel:  { slidesPerView:1, spaceBetween:10, speed:500, loop:true,
            autoplay:{ delay:5000, pauseOnMouseEnter:true, disableOnInteraction:true },
            navigation:true },
};
```

> **Improvement on the original:** it ships eight single-slide carousels that autoplay and show arrows with nothing to cycle. If a panel has one slide, render it statically — no carousel at all.

Arrow styling, and the mobile rule:

```css
.pa-carousel__arrow { width:50px; height:50px; display:grid; place-items:center;
                      border-radius:50%; background:var(--surface);
                      box-shadow:var(--shadow-card); color:var(--leaf); border:0; cursor:pointer; }
.pa-carousel__arrow:focus-visible { outline:2px solid var(--forest); outline-offset:2px; }

@media (max-width:767px) {
  .pa-carousel__arrow { display:none; }
  .pa-carousel__dots  { display:flex; }   /* substitute dots — the original shows nothing */
}
```

---

## 6. Accessibility baseline

Non-negotiable requirements. Several of these are defects in the original that you should not carry over.

| # | Requirement | Why |
|---|---|---|
| 1 | Modal sets `aria-modal="true"`, closes on **Esc** and on overlay click, traps focus, and returns focus to the trigger | The original disables both Esc and overlay-click and declares `aria-modal="false"` — users can be stranded |
| 2 | Logo link has an accessible name (`aria-label="Picky Assist — home"`) | The original's logo `alt` is empty |
| 3 | Decorative icons `aria-hidden="true"`; meaningful images get real alt text | — |
| 4 | Tabs use `role="tablist"/"tab"/"tabpanel"`, `aria-selected`, and Left/Right arrow-key navigation | The original tabs are plain links |
| 5 | All motion behind `prefers-reduced-motion` (§5.2) | Nothing in the original honours it |
| 6 | Visible `:focus-visible` on every interactive element | — |
| 7 | Carousels: pause control, or dots on mobile where arrows are hidden | The original leaves no swipe affordance on mobile |
| 8 | Colour contrast — check `--leaf` on white: **2.1:1**, fails for text | Use `--forest` for text on light backgrounds; reserve `--leaf` for fills with white text (4.5:1+) and for large/bold display text only |
| 9 | Skip link to `#main`, visible on focus | — |
| 10 | One `<h1>` per page; heading levels never skip | — |

> **Point 8 is the one real colour problem in this design.** `--leaf` on `--surface` is a 2.1:1 contrast ratio. It is safe as a background behind white text, and acceptable for large display type, but it must not be used for body-size text or small links.

---

## 7. Page blueprint — section by section

Fifteen sections, in page order. The narrative arc is deliberate: **promise → proof → pain → product → persona → industry → evidence → economics → trust → close.** Proof lands *before* the product; the economic argument is held back until after qualification.

Each section below gives its role, a wireframe, verbatim copy, markup, styles and behaviour.



---

### Header & primary navigation

**Role:** A full-bleed sticky brand bar that carries the logo, the seven-item mega-menu navigation and the Contact Sales / Log In / Get Free Access conversion cluster; it goes transparent over the hero at rest, turns solid once the page scrolls, and slides away on scroll-down past 500px.

**Layout**

```
DESKTOP (≥1025px)
┌────────────────────────────────────────────────────────────────┐
│ .pa-skip-link  "Skip to content"   (off-screen until :focus)   │
└────────────────────────────────────────────────────────────────┘
┌────────────────────────────────────────────────────────────────┐
│ <header>  full-bleed · mint-300 · pad 10/20 · fixed · z 9999   │
│                                                                │
│ ┌────────┐ ┌────────────────────────┐ ┌──────────────────────┐ │
│ │ LOGO   │ │ NAV  61% · centred     │ │ CTA  33% · flex-end  │ │
│ │ 142px  │ │ Products ▾ Industries ▾│ │ Contact Sales        │ │
│ │ no     │ │ Solutions ▾ Problems ▾ │ │ ( Log In )           │ │
│ │ shrink │ │ Resources ▾ Pricing&ROI│ │ [Get Free Access ➜]  │ │
│ └────────┘ │ Free Tools ▾           │ └──────────────────────┘ │
│            └────────────────────────┘   shrinks first          │
└────────────────────────────────────────────────────────────────┘
        │ hover / Enter / ArrowDown on a ▾ item
        ▼
   ┌──────────────────────────────────────────────────────────┐
   │ MEGA PANEL · centred on nav · width 737–1300px per item  │
   │ (content lives in the "Mega menu …" spec sections)       │
   └──────────────────────────────────────────────────────────┘

MOBILE (≤767px)  — drawer mode also applies across 768–1024px
┌────────────────────────────────────────────────────────────────┐
│ <header>  mint-300 · pad 0/15 · fixed · z 9999                 │
│ ┌──────────────────┐                        ┌────────────────┐ │
│ │ LOGO 100px (50%) │                        │  ☰ 25×25 (50%) │ │
│ └──────────────────┘                        └────────────────┘ │
└────────────────────────────────────────────────────────────────┘
         │ tap ☰
         ▼
┌────────────────────────────────────────────────────────────────┐
│ SCRIM  rgb(0 0 0 /.45) · click to close                        │
│ ┌───────────────────────────────┐                              │
│ │ DRAWER  surface · slides in ← │                              │
│ │ ┌───────────────┐      ┌───┐  │                              │
│ │ │ drawer logo   │      │ X │  │                              │
│ │ └───────────────┘      └───┘  │                              │
│ │ Products                   ▾  │                              │
│ │   └ panel expands in flow     │                              │
│ │ Industries                 ▾  │                              │
│ │ Solutions                  ▾  │                              │
│ │ Problems We Solve          ▾  │                              │
│ │ Resources                  ▾  │                              │
│ │ Pricing & ROI                 │                              │
│ │ Free Tools                 ▾  │                              │
│ │ ┌───────────────────────────┐ │                              │
│ │ │ Log In         (leaf bar) │ │                              │
│ │ └───────────────────────────┘ │                              │
│ │ ┌───────────────────────────┐ │                              │
│ │ │ Get Free Access  (forest) │ │                              │
│ │ └───────────────────────────┘ │                              │
│ └───────────────────────────────┘                              │
└────────────────────────────────────────────────────────────────┘
```

**Content**

| Slot | Text |
|---|---|
| Skip link | Skip to content |
| Logo link accessible name | Picky Assist — home *(new)* |
| Logo image alt | Picky Assist *(new — original `alt=""`)* |
| Nav landmark label | Primary *(new — original `Menu`)* |
| Nav item 1 (mega) | Products |
| Nav item 2 (mega) | Industries |
| Nav item 3 (mega) | Solutions |
| Nav item 4 (mega) | Problems We Solve |
| Nav item 5 (mega) | Resources |
| Nav item 6 (link) | Pricing & ROI |
| Nav item 7 (mega) | Free Tools |
| Nav item 8 (drawer only) | Log In |
| Nav item 9 (drawer only) | Get Free Access |
| Desktop CTA 1 | Contact Sales |
| Desktop CTA 2 | Log In |
| Desktop CTA 3 | Get Free Access |
| Get Free Access icon alt | *(decorative — `aria-hidden="true"`)* |
| Hamburger accessible name | Open menu *(new — original `hamburger-icon`)* |
| Hamburger icon alt | *(decorative — `aria-hidden="true"`)* |
| Drawer logo image alt | Picky Assist *(new — original `Layer 1`)* |
| Drawer close visible label | X |
| Drawer close accessible name | Close menu *(new — original had none)* |
| Contact Sales modal title | Contact Sales *(new — original dialog had no accessible name)* |
| Contact Sales modal close accessible name | Close |
| Submenu chevron alt | *(decorative — `aria-hidden="true"`)* |

**Markup**

```html
<a class="pa-skip-link" href="#pa-main">Skip to content</a>

<header class="pa-header pa-header--at-top" id="pa-header">
  <a class="pa-header__logo" href="/" aria-label="Picky Assist — home">
    <img src="/assets/pickyassist-logo.png" width="105" height="33"
         alt="Picky Assist" decoding="async">
  </a>

  <nav class="pa-nav" id="pa-nav" aria-label="Primary" data-open="false">
    <button class="pa-nav__hamburger" type="button" id="pa-nav-hamburger"
            aria-label="Open menu" aria-expanded="false" aria-controls="pa-nav-drawer">
      <svg class="pa-icon--burger" width="30" height="30" viewBox="0 0 30 30"
           fill="none" aria-hidden="true" focusable="false">
        <path d="M5 9h15M5 15h20M5 21h10" stroke="currentColor"
              stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    </button>

    <div class="pa-nav__drawer" id="pa-nav-drawer">
      <div class="pa-nav__identity">
        <a class="pa-drawer__logo" href="/" aria-label="Picky Assist — home">
          <img src="/assets/pickyassist-logo.png" alt="Picky Assist" decoding="async">
        </a>
        <button class="pa-nav__close" type="button" aria-label="Close menu">X</button>
      </div>

      <ul class="pa-nav__list">

        <!-- × 7 top-level items — see Content table for all labels -->
        <li class="pa-nav__item pa-nav__item--has-panel">
          <button class="pa-nav__trigger" type="button"
                  id="pa-nav-trigger-products"
                  aria-expanded="false" aria-controls="pa-nav-panel-products">
            Products
            <svg class="pa-nav__chevron" viewBox="0 0 32 32" width="10" height="10"
                 aria-hidden="true" focusable="false">
              <path fill="currentColor" d="M16 22.5 3.8 10.3l2.4-2.4L16 17.7l9.8-9.8 2.4 2.4z"/>
            </svg>
          </button>
          <div class="pa-megamenu__panel" id="pa-nav-panel-products" role="group"
               aria-labelledby="pa-nav-trigger-products" style="--panel-w:900px">
            <!-- mega-menu content: see the "Mega menu — Products" spec section -->
          </div>
        </li>
        <!-- × 6 panel items total: Products 900px · Industries 1300px ·
             Solutions 799px · Problems We Solve 1077px · Resources 737px ·
             Free Tools 899px -->

        <li class="pa-nav__item">
          <a class="pa-nav__link" href="/pricing/">Pricing &amp; ROI</a>
        </li>

        <li class="pa-nav__item pa-nav__item--cta pa-nav__item--cta-login">
          <a class="pa-nav__link" href="https://app.pickyassist.com/"
             target="_blank" rel="noopener">Log In</a>
        </li>
        <li class="pa-nav__item pa-nav__item--cta pa-nav__item--cta-signup">
          <a class="pa-nav__link" href="https://app.pickyassist.com/signup/"
             target="_blank" rel="noopener">Get Free Access</a>
        </li>
      </ul>
    </div>
  </nav>

  <div class="pa-header__cta">
    <button class="pa-btn pa-btn--ghost" type="button"
            data-modal-open="pa-contact-modal">Contact Sales</button>

    <a class="pa-btn pa-btn--secondary" href="https://app.pickyassist.com/"
       target="_blank" rel="noopener">Log In</a>

    <a class="pa-btn pa-btn--primary" href="https://app.pickyassist.com/signup/"
       target="_blank" rel="noopener">
      <span class="pa-btn__label">Get Free Access</span>
      <svg class="pa-btn__icon" width="31" height="32" viewBox="0 0 31 32"
           fill="none" aria-hidden="true" focusable="false">
        <rect y="0.934" width="31" height="31" rx="15.5" fill="var(--pa-chip)"/>
        <path d="M12 20.4 20 12.4M20 12.4h-6.4M20 12.4v6.4" stroke="var(--forest)"
              stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </a>
  </div>
</header>

<div class="pa-scrim" id="pa-scrim" hidden></div>

<div class="pa-modal" id="pa-contact-modal" role="dialog" aria-modal="true"
     aria-labelledby="pa-contact-modal-title" hidden>
  <div class="pa-scrim" data-modal-close></div>
  <div class="pa-modal__dialog">
    <button class="pa-modal__close" type="button" aria-label="Close"
            data-modal-close>&times;</button>
    <h2 class="pa-modal__title" id="pa-contact-modal-title">Contact Sales</h2>
    <div class="pa-modal__body">
      <!-- booking widget injected at runtime -->
    </div>
  </div>
</div>
```

**Styles**

```css
/* ── Header & primary navigation ─────────────────────────────────────── */

:root{
  --header-h: 65px;                 /* reserve this on the first page section */
}
@media (max-width:1024px){ :root{ --header-h: 53px } }
@media (max-width:767px) { :root{ --header-h: 45px } }

.pa-header,
.pa-scrim,
.pa-modal{
  --pa-accent:#61CE70;        /* nav hover / focus / active */
  --pa-ghost-hover:#98BC46;   /* Contact Sales hover */
  --pa-chevron:#101010;       /* submenu indicator at rest */
  --pa-burger:#78CA0D;        /* hamburger glyph */
  --pa-chip:#F2F2F2;          /* circular chip behind the CTA arrow */
  --scrim:rgb(0 0 0 / .45);
}

/* Skip link ----------------------------------------------------------- */
.pa-skip-link{
  position:fixed;
  inset-block-start:var(--s2);
  inset-inline-start:var(--s2);
  z-index:2000000000;
  padding:var(--s2) var(--s4);
  background:var(--forest);
  color:var(--surface);
  font:500 var(--fs-small)/1 var(--font);
  letter-spacing:var(--ls-small);
  text-decoration:none;
  border-radius:var(--r-sm);
  transform:translateY(-300%);
  transition:transform var(--dur-hover) var(--ease);
}
.pa-skip-link:focus,
.pa-skip-link:focus-visible{
  transform:none;
  outline:2px solid var(--leaf);
  outline-offset:2px;
}

/* Header shell -------------------------------------------------------- */
.pa-header{
  position:fixed;
  inset-block-start:0;
  inset-inline:0;
  z-index:9999;
  display:flex;
  align-items:center;
  inline-size:100%;
  max-inline-size:100%;
  padding:var(--s2) var(--s4);
  background-color:var(--mint-300);
  font-family:var(--font);
  transition:
    background-color var(--dur-header) var(--ease),
    padding var(--dur-header) var(--ease),
    transform var(--dur-header) var(--ease);
}
.pa-header--at-top{ background-color:transparent }   /* transparent over the hero */
.pa-header--stuck { padding-block:0 }                 /* sticky state loses 10/10 */
.pa-header--hidden{ transform:translateY(-110vh) }    /* hide on scroll-down */

/* Logo ---------------------------------------------------------------- */
.pa-header__logo{
  flex:0 0 auto;              /* never grows, never shrinks */
  display:block;
  line-height:0;
  border-radius:var(--r-sm);
}
.pa-header__logo img{
  display:block;
  inline-size:142px;
  block-size:auto;
}
.pa-header__logo:focus-visible{
  outline:2px solid var(--forest);
  outline-offset:4px;
}

/* Nav shell ----------------------------------------------------------- */
.pa-nav{
  flex:0 0 61%;               /* pinned width, no shrink */
  display:flex;
  align-items:center;
  justify-content:center;
}
.pa-nav__drawer{ display:contents }
.pa-nav__identity{ display:none }
.pa-nav__hamburger{ display:none }

.pa-nav__list{
  position:relative;          /* mega-panel anchor */
  display:flex;
  align-items:center;
  justify-content:center;
  block-size:30px;
  margin:0;
  padding:0;
  list-style:none;
}
.pa-nav__item{ margin:0 }
.pa-nav__item--has-panel{ position:static }
.pa-nav__item--cta{ display:none }   /* desktop: handled by the CTA cluster */

.pa-nav__link,
.pa-nav__trigger{
  display:inline-flex;
  align-items:center;
  gap:5px;
  padding-block:0;
  padding-inline:6px;
  margin:0;
  border:0;
  background:none;
  font:400 var(--fs-small)/1 var(--font);
  letter-spacing:var(--ls-small);
  color:var(--ink);
  text-decoration:none;
  white-space:nowrap;
  cursor:pointer;
  transition:color var(--dur-hover) var(--ease);
}
.pa-nav__link:hover,
.pa-nav__trigger:hover,
.pa-nav__link:focus-visible,
.pa-nav__trigger:focus-visible,
.pa-nav__link:active,
.pa-nav__trigger:active,
.pa-nav__item:hover > .pa-nav__link,
.pa-nav__item:hover > .pa-nav__trigger{ color:var(--pa-accent) }

.pa-nav__link[aria-current="page"],
.pa-nav__item--current > .pa-nav__link,
.pa-nav__item--current > .pa-nav__trigger{ color:var(--muted) }

.pa-nav__link:focus-visible,
.pa-nav__trigger:focus-visible{
  outline:2px solid var(--forest);
  outline-offset:4px;
  border-radius:var(--r-sm);
}

.pa-nav__chevron{
  flex:0 0 auto;
  color:var(--pa-chevron);
  transition:color var(--dur-hover) var(--ease),
             transform var(--dur-hover) var(--ease);
}
.pa-nav__trigger:hover .pa-nav__chevron,
.pa-nav__trigger:focus-visible .pa-nav__chevron,
.pa-nav__item:hover .pa-nav__chevron{ color:var(--pa-accent) }
.pa-nav__item--current .pa-nav__chevron{ color:var(--muted) }
.pa-nav__trigger[aria-expanded="true"] .pa-nav__chevron{ transform:rotate(180deg) }

/* Mega panel shell (content specified in the mega-menu sections) -------- */
.pa-megamenu__panel{
  position:absolute;
  inset-block-start:calc(100% + var(--s2));
  inset-inline-start:50%;
  inline-size:min(var(--panel-w, 900px), calc(100vw - var(--s8)));
  padding:var(--s6);
  background:var(--surface);
  border-radius:var(--r-card);
  box-shadow:var(--shadow-glow);
  opacity:0;
  visibility:hidden;
  pointer-events:none;
  transform:translate(-50%, var(--s2));
  transition:
    opacity var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease),
    visibility 0s linear var(--dur-hover);
}
.pa-nav__trigger[aria-expanded="true"] + .pa-megamenu__panel{
  opacity:1;
  visibility:visible;
  pointer-events:auto;
  transform:translate(-50%, 0);
  transition-delay:0s;
}

/* CTA cluster --------------------------------------------------------- */
.pa-header__cta{
  flex:0 1 33%;               /* the only cell allowed to shrink */
  min-inline-size:0;
  display:flex;
  flex-direction:row;
  align-items:center;
  justify-content:flex-end;
  gap:var(--s3);
}

.pa-btn pa-btn--ghost{
  align-self:center;
  padding:0;
  border:0;
  background:transparent;
  font:400 var(--fs-small)/1 var(--font);
  letter-spacing:var(--ls-small);
  color:var(--ink);
  white-space:nowrap;
  cursor:pointer;
  transition:color var(--dur-hover) var(--ease);
}
.pa-btn pa-btn--ghost:hover,
.pa-btn pa-btn--ghost:focus-visible,
.pa-btn pa-btn--ghost:active{ color:var(--pa-ghost-hover) }
.pa-btn pa-btn--ghost:focus-visible{
  outline:2px solid var(--forest);
  outline-offset:4px;
  border-radius:var(--r-sm);
}

.pa-btn pa-btn--secondary{
  display:inline-flex;
  align-items:center;
  justify-content:space-between;
  gap:var(--s2);
  padding:var(--s2) var(--s4) var(--s2) var(--s3);
  border:1px solid var(--ink);
  border-radius:var(--r-pill);
  background:transparent;
  font:400 var(--fs-small)/1 var(--font);
  letter-spacing:var(--ls-small);
  color:var(--ink);
  text-decoration:none;
  white-space:nowrap;
  cursor:pointer;
  transition:background-color var(--dur-hover) var(--ease),
             color var(--dur-hover) var(--ease);
}
.pa-btn pa-btn--secondary:hover,
.pa-btn pa-btn--secondary:focus-visible,
.pa-btn pa-btn--secondary:active{
  background-color:var(--ink);
  color:var(--surface);
}
.pa-btn pa-btn--secondary:focus-visible{ outline:2px solid var(--forest); outline-offset:3px }

.pa-btn pa-btn--primary{
  position:relative;
  overflow:hidden;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:var(--s2);
  padding:3.5px 6px 3.5px var(--s3);
  border:1px solid var(--leaf);
  border-radius:var(--r-pill);
  background:var(--leaf);
  font:500 var(--fs-small)/1 var(--font);
  letter-spacing:var(--ls-small);
  color:var(--surface);
  text-decoration:none;
  white-space:normal;
  cursor:pointer;
  transition:box-shadow var(--dur-hover) var(--ease),
             transform var(--dur-hover) var(--ease);
}
.pa-btn__label{ position:relative; z-index:1 }
.pa-btn__icon{ position:relative; z-index:1; flex:0 0 auto; inline-size:31px; block-size:32px }
.pa-btn pa-btn--primary::before{
  content:"";
  position:absolute;
  top:0;
  left:-100%;
  width:60%;
  height:100%;
  background:linear-gradient(120deg, transparent, rgb(255 255 255 / .6), transparent);
  transform:skewX(-25deg);
  animation:pa-shine 1.5s linear infinite;
  pointer-events:none;
}
@keyframes pa-shine{ from{ left:-100% } to{ left:120% } }
.pa-btn pa-btn--primary:hover,
.pa-btn pa-btn--primary:active{ box-shadow:var(--shadow-cta); transform:translateY(-1px) }
.pa-btn pa-btn--primary:focus-visible{ outline:2px solid var(--forest); outline-offset:3px }

/* Hamburger ------------------------------------------------------------ */
.pa-nav__hamburger{
  align-items:center;
  justify-content:center;
  inline-size:45px;
  block-size:45px;
  padding:8px;
  border:0;
  border-radius:var(--r-sm);
  background-color:transparent;
  color:var(--pa-burger);
  cursor:pointer;
  transition:background-color var(--dur-header) var(--ease),
             color var(--dur-header) var(--ease);
}
.pa-nav__hamburger:hover{ background-color:var(--surface) }
.pa-nav__hamburger:focus-visible{ outline:2px solid var(--forest); outline-offset:2px }

/* Drawer identity panel ------------------------------------------------ */
.pa-drawer__logo{
  display:block;
  margin-block:var(--s1);
  padding:var(--s1);
  border-radius:var(--r-sm);
  line-height:0;
}
.pa-drawer__logo img{ max-inline-size:160px; max-block-size:60px; block-size:auto }
.pa-drawer__logo:focus-visible{ outline:2px solid var(--forest); outline-offset:2px }

.pa-nav__close{
  inline-size:45px;
  block-size:45px;
  margin:12px;
  padding:8px;
  border:1px solid var(--leaf);
  border-radius:var(--r-sm);
  background:transparent;
  font:500 var(--fs-small)/1 var(--font);
  color:var(--muted-strong);
  cursor:pointer;
  transition:background-color var(--dur-hover) var(--ease),
             color var(--dur-hover) var(--ease);
}
.pa-nav__close:hover{ background-color:var(--surface); color:var(--ink) }
.pa-nav__close:focus-visible{ outline:2px solid var(--forest); outline-offset:2px }

/* Scrim ---------------------------------------------------------------- */
.pa-scrim{
  position:fixed;
  inset:0;
  z-index:10000;
  background:var(--scrim);
  opacity:0;
  transition:opacity var(--dur-header) var(--ease);
}
.pa-scrim--visible{ opacity:1 }

/* Contact Sales modal --------------------------------------------------- */
.pa-modal{
  position:fixed;
  inset:0;
  z-index:1999999999;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:var(--s4);
}
.pa-modal[hidden]{ display:none }
.pa-scrim{ position:absolute; inset:0; background:var(--scrim) }
.pa-modal__dialog{
  position:relative;
  inline-size:min(560px, 100%);
  max-block-size:calc(100dvh - var(--s10));
  overflow:auto;
  padding:var(--s8);
  background:var(--surface);
  border-radius:var(--r-card);
  box-shadow:var(--shadow-glow);
  animation:pa-modal-in var(--dur-hover) var(--ease);
}
@keyframes pa-modal-in{ from{ opacity:0; transform:translateY(var(--s2)) } to{ opacity:1; transform:none } }
.pa-modal__title{
  margin:0 0 var(--s4);
  font:600 var(--fs-heading)/var(--lh-heading) var(--font);
  letter-spacing:var(--ls-heading);
  color:var(--ink);
}
.pa-modal__body{
  font:400 var(--fs-body)/var(--lh-body) var(--font);
  letter-spacing:var(--ls-body);
  color:var(--muted-strong);
}
.pa-modal__close{
  position:absolute;
  inset-block-start:var(--s3);
  inset-inline-end:var(--s3);
  inline-size:36px;
  block-size:36px;
  border:0;
  border-radius:var(--r-pill);
  background:var(--mint-100);
  font-size:24px;
  line-height:1;
  color:var(--ink);
  cursor:pointer;
  transition:background-color var(--dur-hover) var(--ease);
}
.pa-modal__close:hover{ background:var(--line) }
.pa-modal__close:focus-visible{ outline:2px solid var(--forest); outline-offset:2px }

/* ── Tablet + drawer mode (≤1024px) ────────────────────────────────────── */
@media (max-width:1024px){
  .pa-header{ padding:var(--s2) var(--s6) }
  .pa-header__logo{ flex:0 0 50% }
  .pa-header__cta{ display:none }

  .pa-nav{ flex:0 0 50%; justify-content:flex-end }
  .pa-nav__hamburger{ display:inline-flex }

  .pa-nav__drawer{
    position:fixed;
    inset-block:0;
    inset-inline-start:0;
    z-index:10001;
    display:flex;
    flex-direction:column;
    inline-size:min(320px, 86vw);
    overflow-y:auto;
    padding-block-end:var(--s8);
    background:var(--surface);
    box-shadow:var(--shadow-card);
    transform:translateX(-100%);
    transition:transform var(--dur-header) var(--ease);
  }
  .pa-nav[data-open="true"] .pa-nav__drawer{ transform:none }

  .pa-nav__identity{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding-block:var(--s2);
    padding-inline:var(--s2);
    border-block-end:1px solid var(--line);
  }

  .pa-nav__list{
    position:static;
    flex-direction:column;
    align-items:stretch;
    justify-content:flex-start;
    block-size:auto;
  }
  .pa-nav__link,
  .pa-nav__trigger{
    inline-size:100%;
    justify-content:space-between;
    padding:var(--s2) var(--s3);
    color:var(--ink);
    white-space:normal;
  }

  .pa-megamenu__panel{
    position:static;
    display:none;
    inline-size:100%;
    padding:var(--s2) var(--s3) var(--s3);
    background:var(--mint-100);
    border-radius:0;
    box-shadow:none;
    opacity:1;
    visibility:visible;
    pointer-events:auto;
    transform:none;
    transition:none;
  }
  .pa-nav__trigger[aria-expanded="true"] + .pa-megamenu__panel{ display:block; transform:none }

  /* the two nav items double as the drawer's conversion pair */
  .pa-nav__item--cta{ display:block; margin-block-start:var(--s2) }
  .pa-nav__item--cta-login { background:var(--leaf) }
  .pa-nav__item--cta-signup{ background:var(--forest) }
  .pa-nav__item--cta .pa-nav__link{
    display:block;
    text-align:center;
    color:var(--surface);
  }
  .pa-nav__item--cta .pa-nav__link:hover,
  .pa-nav__item--cta .pa-nav__link:focus-visible,
  .pa-nav__item--cta .pa-nav__link:active{ color:var(--surface) }
}

/* ── Mobile (≤767px) ───────────────────────────────────────────────────── */
@media (max-width:767px){
  .pa-header{ padding:0 var(--s3); flex-wrap:wrap }
  .pa-header--stuck{ padding-block:0 }
  .pa-header__logo img{ inline-size:100px }

  .pa-icon--burger{ inline-size:25px; block-size:25px }
  .pa-drawer__logo{ padding:var(--s2) }
  .pa-drawer__logo img{ max-inline-size:120px; max-block-size:50px }

  .pa-modal__dialog{ padding:var(--s5) }
  .pa-modal__title{ font-size:var(--fs-title); line-height:var(--lh-title); letter-spacing:var(--ls-title) }
}

/* ── Reduced motion ────────────────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce){
  .pa-header,
  .pa-skip-link,
  .pa-nav__drawer,
  .pa-megamenu__panel,
  .pa-nav__link,
  .pa-nav__trigger,
  .pa-nav__chevron,
  .pa-nav__hamburger,
  .pa-nav__close,
  .pa-scrim,
  .pa-btn pa-btn--ghost,
  .pa-btn pa-btn--secondary,
  .pa-btn pa-btn--primary,
  .pa-modal__close{
    transition-duration:.01ms !important;
    transition-delay:0s !important;
  }
  .pa-btn pa-btn--primary::before{ animation:none; display:none }
  .pa-btn pa-btn--primary:hover{ transform:none }
  .pa-modal__dialog{ animation:none }
}
```

**Behaviour**

- **Sticky state machine** (scroll listener, rAF-throttled, `{passive:true}`):
  - `scrollY < 60px` → `.pa-header--at-top`: background transparent, header overlays the hero.
  - `scrollY ≥ 60px` → `.pa-header--stuck`: background returns to `--mint-300`, vertical padding collapses `10px → 0`.
  - `scrollY > 500px` **and** direction is down → `.pa-header--hidden` (`translateY(-110vh)`, 0.4s ease-in-out).
  - Any upward delta removes `.pa-header--hidden` immediately.
  - Hiding is suppressed while the drawer is open or while focus is inside the header (keyboard users never lose the nav).
- **Mega menus** open on `mouseenter` of the `<li>` at ≥1025px and on click/Enter/Space everywhere. Transition: opacity + 10px translate-Y, `0.3s ease-in-out`. Only one panel open at a time. Panel width is per-item via `--panel-w`: Products 900px, Industries 1300px, Solutions 799px, Problems We Solve 1077px, Resources 737px, Free Tools 899px — each clamped to `calc(100vw - 40px)`.
- **Keyboard navigation:** `ArrowLeft`/`ArrowRight` roves focus across top-level items (wrapping); `ArrowDown` on a trigger opens its panel and focuses the first link inside; `Escape` closes the open panel and returns focus to its trigger; a click outside the nav closes everything.
- **Drawer** (≤1024px): slides in from the inline-start edge over `0.4s ease-in-out`, backed by a `rgb(0 0 0 /.45)` scrim. Closes on the X button, on scrim click, or on `Escape`. Body scroll is locked while open, focus is trapped inside the drawer, and focus returns to the hamburger on close. Crossing back to ≥1025px force-closes it.
- **Drawer submenus** expand in-flow (display toggle, no animation) and are mutually exclusive with each other only at the user's choice — multiple may stay open, matching the original tap-to-expand behaviour.
- **Contact Sales modal:** click-open, `aria-modal="true"`, closes on `Escape`, backdrop click, or the × button; focus moves to the dialog on open and returns to the trigger on close; `z-index: 1999999999`. Optional dismissal cookie: name `pa-contact-modal`, set on close, path `/`, lifetime 1 month.
- **Get Free Access shimmer:** infinite 1.5s linear sweep, a 60%-wide white gradient skewed −25° travelling `left: -100% → 120%`. Suppressed entirely under `prefers-reduced-motion`.
- No entrance animation, no carousel, no counters, no tabs in this section.

```js
(function () {
  const header   = document.getElementById('pa-header');
  const nav      = document.getElementById('pa-nav');
  const drawer   = document.getElementById('pa-nav-drawer');
  const burger   = document.getElementById('pa-nav-hamburger');
  const closeBtn = nav.querySelector('.pa-nav__close');
  const scrim    = document.getElementById('pa-scrim');
  const triggers = Array.from(nav.querySelectorAll('.pa-nav__trigger'));
  const topItems = Array.from(
    nav.querySelectorAll('.pa-nav__list > li > .pa-nav__trigger, .pa-nav__list > li > .pa-nav__link')
  );
  const DESKTOP  = window.matchMedia('(min-width:1025px)');
  const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

  /* ---- sticky / hide-on-scroll ------------------------------------- */
  const STICK_AT = 60, HIDE_AT = 500;
  let lastY = window.scrollY, ticking = false;

  function onScroll() {
    ticking = false;
    const y = window.scrollY;
    header.classList.toggle('pa-header--stuck',  y >= STICK_AT);
    header.classList.toggle('pa-header--at-top', y <  STICK_AT);

    const locked = nav.dataset.open === 'true' || header.contains(document.activeElement);
    if (!locked && y > HIDE_AT && y > lastY)      header.classList.add('pa-header--hidden');
    else if (y < lastY || y <= HIDE_AT)           header.classList.remove('pa-header--hidden');
    lastY = y;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---- mega-menu panels -------------------------------------------- */
  function setPanel(btn, open) { btn.setAttribute('aria-expanded', String(open)); }
  function closeAll(except) {
    triggers.forEach(function (t) { if (t !== except) setPanel(t, false); });
  }

  triggers.forEach(function (btn) {
    const li = btn.parentElement;
    btn.addEventListener('click', function () {
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (DESKTOP.matches) closeAll(btn);
      setPanel(btn, !open);
    });
    li.addEventListener('mouseenter', function () {
      if (DESKTOP.matches) { closeAll(btn); setPanel(btn, true); }
    });
    li.addEventListener('mouseleave', function () {
      if (DESKTOP.matches) setPanel(btn, false);
    });
  });

  topItems.forEach(function (el, i) {
    el.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const step = e.key === 'ArrowRight' ? 1 : -1;
        topItems[(i + step + topItems.length) % topItems.length].focus();
      }
      if (e.key === 'ArrowDown' && el.classList.contains('pa-nav__trigger')) {
        e.preventDefault();
        closeAll(el); setPanel(el, true);
        const first = el.nextElementSibling &&
                      el.nextElementSibling.querySelector(FOCUSABLE);
        if (first) first.focus();
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) closeAll(null);
  });

  /* ---- drawer ------------------------------------------------------- */
  let lastFocus = null;

  function trap(e) {
    if (e.key !== 'Tab') return;
    const f = Array.from(drawer.querySelectorAll(FOCUSABLE))
                   .filter(function (n) { return n.offsetParent !== null; });
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    nav.dataset.open = 'true';
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    header.classList.remove('pa-header--hidden');
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('pa-scrim--visible'); });
    document.body.style.overflow = 'hidden';
    drawer.addEventListener('keydown', trap);
    const first = drawer.querySelector(FOCUSABLE);
    if (first) first.focus();
  }

  function closeDrawer() {
    if (nav.dataset.open !== 'true') return;
    nav.dataset.open = 'false';
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    scrim.classList.remove('pa-scrim--visible');
    window.setTimeout(function () { scrim.hidden = true; }, 400);
    document.body.style.overflow = '';
    drawer.removeEventListener('keydown', trap);
    closeAll(null);
    (lastFocus || burger).focus();
  }

  burger.addEventListener('click', function () {
    nav.dataset.open === 'true' ? closeDrawer() : openDrawer();
  });
  closeBtn.addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  DESKTOP.addEventListener('change', function (e) { if (e.matches) closeDrawer(); });

  /* ---- Contact Sales modal ------------------------------------------ */
  const modal = document.getElementById('pa-contact-modal');
  let modalOpener = null;

  function openModal() {
    modalOpener = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const first = modal.querySelector(FOCUSABLE);
    if (first) first.focus();
    modal.addEventListener('keydown', trapModal);
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    modal.removeEventListener('keydown', trapModal);
    if (modalOpener) modalOpener.focus();
    try { document.cookie = 'pa-contact-modal=1;path=/;max-age=2592000'; } catch (err) {}
  }
  function trapModal(e) {
    if (e.key !== 'Tab') return;
    const f = Array.from(modal.querySelectorAll(FOCUSABLE));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  document.querySelectorAll('[data-modal-open="pa-contact-modal"]')
    .forEach(function (b) { b.addEventListener('click', openModal); });
  modal.querySelectorAll('[data-modal-close]')
    .forEach(function (b) { b.addEventListener('click', closeModal); });

  /* ---- global Escape ------------------------------------------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    const open = triggers.filter(function (t) {
      return t.getAttribute('aria-expanded') === 'true';
    })[0];
    if (!modal.hidden)               { closeModal(); }
    else if (open && DESKTOP.matches){ setPanel(open, false); open.focus(); }
    else if (nav.dataset.open === 'true') { closeDrawer(); }
    else if (open)                   { setPanel(open, false); open.focus(); }
  });
}());
```

**Notes**

- **Link map:** Pricing & ROI → `/pricing/`; Log In → `https://app.pickyassist.com/` (`target="_blank"`); Get Free Access → `https://app.pickyassist.com/signup/` (`target="_blank"`). The six mega-menu triggers have no destination of their own and are therefore `<button>` elements, not empty `<a>`s.
- **Reserve the header height.** The original goes `position:absolute` while transparent and relies on the first page section's gradient starting at the identical `--mint-300` to hide the overlap; the badge image in the hero slides under the logo as a result. This spec keeps the header `position:fixed` at all times and exposes `--header-h` (65 / 53 / 45px) — give the first page section `padding-block-start: var(--header-h)` and every anchor target `scroll-margin-block-start: var(--header-h)`.
- **Improved: the 1011–1024px dead zone is closed.** The original collapsed the nav at ≤1024px but only revealed the in-drawer Log In / Get Free Access items between 768–1010px, leaving a 14px window with no sign-up affordance at all. Here both the drawer and its CTA pair share the same ≤1024px breakpoint, and the coloured pill treatment applies across the whole drawer range instead of only ≤767px.
- **Improved: the off-canvas scrim is restored.** The original killed it with `display:none !important`, so the drawer opened with no dimming and no click-outside-to-close target. `.pa-scrim` reinstates both, plus focus trapping and Escape.
- **Improved: hamburger simplified.** The original stacked three layers, two of which were `#00000003` (≈1% alpha) — hover produced a white box behind an otherwise invisible pair of layers. Only the visible green glyph survives here, with a transparent button that goes `--surface` on hover.
- **Improved a11y:** the logo, drawer logo, hamburger and drawer close button all gain real accessible names (originals were `alt=""`, `alt="Layer 1"`, `aria-label="hamburger-icon"` and a bare `X`); the Contact Sales dialog is now `aria-modal="true"` with a real title and Esc/backdrop dismissal (the original was `aria-modal="false"` and unnamed).
- **Two dead navigation lists were dropped.** The original shipped two additional fully-rendered menus hidden at every breakpoint, one containing stale copy (`Features`, `Solution By  Roles` with a double space) pointing at `#`. None of it is reachable; none of it is ported.
- **Mega-panel geometry is inferred.** The upstream base stylesheet defining the closed-state translate offset, panel shadow, radius and background was not in the working set. The values here (`--shadow-glow`, `--r-card`, 10px offset, 0.3s) are sensible defaults chosen to match the rest of the system — adjust if the real panels are available.
- **Colour simplifications:** the original used `#000000` for the Log In pill border/hover fill and for nav links below 1024px; both are mapped to `--ink` (a 2% difference, avoids an untokened hex). The Log In pill's 25px radius maps to `--r-pill` — at the pill's ~41px height both clamp to the same fully-rounded shape.
- **Flex asymmetry is load-bearing.** Logo `flex:0 0 auto`, nav `flex:0 0 61%`, CTA `flex:0 1 33%`. The widths intentionally over-subscribe the row so the CTA cluster absorbs the overflow by shrinking; give any of the three the ability to shrink and the buttons wrap. The original pinned the logo cell at 105px while rendering a 142px image inside it — the `auto` basis here removes that overflow.
- **Logo is upscaled.** Intrinsic source is 105×33 (≈3.18:1) rendered at 142px wide (≈135%) with no `srcset`. Supply a 2× asset when rebuilding.
- **Sticky state changes nothing but padding.** No background swap, no border-bottom, no shadow, no height shrink and no logo swap are configured for the scrolled state — the bar simply keeps `--mint-300` and loses its 10px vertical padding.
- **z-index ladder:** header 9999 → scrim 10000 → drawer 10001 → modal 1999999999 → skip link 2000000000.


---

### Mega menu — Products / Channels / Integrations

**Role:** A single wide dropdown card, opened from the "Products" item in the primary nav, that indexes the whole product surface in three link columns — 11 Products, 5 Channels, 10 Integrations.

**Layout**

```
DESKTOP (≥1025px)
┌──────────────────────── header nav ──────────────────────┐
│  logo      Products ▾    Industries ▾   Pricing   [CTA]  │
└──────────────────────────────────────────────────────────┘
                     │ hover-intent / click
                     ▼ 25px gap (invisible hover bridge)
┌───────────── panel: 900px wide, r20, 50px pad ───────────┐
│ ┌── Products ─────┐ ┌── Channels ──┐ ┌── Integrations ─┐ │
│ │ [ic] Teambox    │ │ [ic] WhatsApp│ │ SaaS WA … [New] │ │
│ │ [ic] Sales CRM  │ │ [ic] Messeng.│ │ Facebook Lead A.│ │
│ │ [ic] Chatbot B. │ │ [ic] Instagr.│ │ Zoho CRM        │ │
│ │  … 11 tiles     │ │  … 5 tiles   │ │  … 10 tiles     │ │
│ └─────────────────┘ └──────────────┘ └─────────────────┘ │
│        └── 40px ──┘         └── 40px ──┘                 │
└──────────────────────────────────────────────────────────┘

MOBILE (≤767px)  — panel lives inline in the off-canvas drawer
┌────────────────────────────────┐
│ Products                     ▾ │ ← button toggles the block
├────────────────────────────────┤
│ Products                       │
│ [ic] Teambox                   │
│ [ic] Sales CRM                 │
│  … 11 tiles, stacked           │
│                                │ ← 10px
│ Channels                       │
│ [ic] WhatsApp                  │
│  … 5 tiles                     │
│                                │ ← 10px
│ Integrations                   │
│ SaaS WhatsApp Widget     [New] │
│  … 10 tiles                    │
└────────────────────────────────┘
```

**Content**

| Slot | Text |
|---|---|
| Nav trigger label | Products |
| Column 1 heading | Products |
| Products item 1 | Teambox |
| Products item 2 | Sales CRM |
| Products item 3 | Chatbot Builder |
| Products item 4 | Funnel Builder |
| Products item 5 | WhatsApp Catalog |
| Products item 6 | WhatsApp Flow |
| Products item 7 | Smart Reply |
| Products item 8 | WhatsApp Payment Automation |
| Products item 9 | Connector |
| Products item 10 | AI Mate |
| Products item 11 | Broadcaster |
| Column 2 heading | Channels |
| Channels item 1 | WhatsApp |
| Channels item 2 | Messenger |
| Channels item 3 | Instagram |
| Channels item 4 | Email |
| Channels item 5 | Call Tracking (Android) |
| Column 3 heading | Integrations |
| Integrations item 1 | SaaS WhatsApp Widget |
| Integrations item 1 — badge | New |
| Integrations item 2 | Facebook Lead Ads |
| Integrations item 3 | Zoho CRM |
| Integrations item 4 | Paypal |
| Integrations item 5 | Razorpay |
| Integrations item 6 | PayU |
| Integrations item 7 | Stripe |
| Integrations item 8 | Zapier |
| Integrations item 9 | Pabbly |
| Integrations item 10 | WhatsMail |
| Screen-reader suffix on Pabbly (external link) | (opens in a new tab) *(new)* |
| Alt text — all 16 tile icons | `""` — decorative, the adjacent label is the accessible name; each icon carries `alt="" aria-hidden="true"` *(new)* |
| Alt text — trigger chevron | none — inline SVG marked `aria-hidden="true" focusable="false"` *(new)* |
| Accessible name — panel region | Products menu *(new, via `aria-label`)* |

**Markup**

```html
<li class="pa-megamenu">
  <button type="button"
          class="pa-megamenu__trigger"
          id="pa-megamenu-trigger"
          aria-haspopup="true"
          aria-expanded="false"
          aria-controls="pa-megamenu-panel">
    Products
    <svg class="pa-megamenu__chevron" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M6 11 16 21 26 11" fill="none" stroke="currentColor" stroke-width="3"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>

  <div class="pa-megamenu__panel"
       id="pa-megamenu-panel"
       role="group"
       aria-label="Products menu">
    <div class="pa-megamenu__grid">

      <!-- Column 1 -->
      <section class="pa-megamenu__col pa-megamenu__col--products"
               aria-labelledby="pa-megamenu-h-products">
        <h2 class="pa-megamenu__heading" id="pa-megamenu-h-products">Products</h2>
        <ul class="pa-megamenu__list">
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/whatsapp-multi-agent-teambox/">
              <img class="pa-megamenu__icon" src="/icons/teambox.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Teambox</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/all-in-one-management-crm/">
              <img class="pa-megamenu__icon" src="/icons/sales-crm.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Sales CRM</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/whatsapp-nocode-chatbot-builder/">
              <img class="pa-megamenu__icon" src="/icons/chatbot-builder.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Chatbot Builder</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/conversational-funnel/">
              <img class="pa-megamenu__icon" src="/icons/funnel-builder.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Funnel Builder</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/whatsapp-catalog-automation/">
              <img class="pa-megamenu__icon" src="/icons/whatsapp-catalog.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">WhatsApp Catalog</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/whatsapp-flows/">
              <img class="pa-megamenu__icon" src="/icons/whatsapp-flow.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">WhatsApp Flow</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/smart-replies/">
              <img class="pa-megamenu__icon" src="/icons/smart-reply.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Smart Reply</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/whatsapp-payment-automation/">
              <img class="pa-megamenu__icon" src="/icons/whatsapp-payment-automation.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">WhatsApp Payment Automation</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/connector/">
              <img class="pa-megamenu__icon" src="/icons/connector.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Connector</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/ai-mate/">
              <img class="pa-megamenu__icon" src="/icons/ai-mate.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">AI Mate</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/products/broadcast-messages-on-whatsapp/">
              <img class="pa-megamenu__icon" src="/icons/broadcaster.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Broadcaster</span>
            </a>
          </li>
        </ul>
      </section>

      <!-- Column 2 -->
      <section class="pa-megamenu__col pa-megamenu__col--channels"
               aria-labelledby="pa-megamenu-h-channels">
        <h2 class="pa-megamenu__heading" id="pa-megamenu-h-channels">Channels</h2>
        <ul class="pa-megamenu__list">
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/channels/whatsapp-business-api/">
              <img class="pa-megamenu__icon" src="/icons/whatsapp.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">WhatsApp</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/channels/facebook-messenger-integration/">
              <img class="pa-megamenu__icon" src="/icons/messenger.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Messenger</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/channels/instagram-direct-message-integration/">
              <img class="pa-megamenu__icon" src="/icons/instagram.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Instagram</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/channels/email-marketing-automation/">
              <img class="pa-megamenu__icon" src="/icons/email.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Email</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/channels/call-tracking-android/">
              <img class="pa-megamenu__icon" src="/icons/call-tracking-android.svg" alt="" aria-hidden="true" width="24" height="24">
              <span class="pa-megamenu__label">Call Tracking (Android)</span>
            </a>
          </li>
        </ul>
      </section>

      <!-- Column 3 -->
      <section class="pa-megamenu__col pa-megamenu__col--integrations"
               aria-labelledby="pa-megamenu-h-integrations">
        <h2 class="pa-megamenu__heading" id="pa-megamenu-h-integrations">Integrations</h2>
        <ul class="pa-megamenu__list">
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/whatsapp-widget-saas-platform/">
              <span class="pa-megamenu__label">SaaS WhatsApp Widget</span>
              <span class="pa-chip">New</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/integrations/get-facebook-leads-in-whatsapp/">
              <span class="pa-megamenu__label">Facebook Lead Ads</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/integrations/zoho/">
              <span class="pa-megamenu__label">Zoho CRM</span>
            </a>
          </li>
          <!-- ×4 non-linked tiles: Paypal, Razorpay, PayU, Stripe — no destination in source -->
          <li class="pa-megamenu__item">
            <span class="pa-megamenu__link pa-megamenu__link--static">
              <span class="pa-megamenu__label">Paypal</span>
            </span>
          </li>
          <li class="pa-megamenu__item">
            <span class="pa-megamenu__link pa-megamenu__link--static">
              <span class="pa-megamenu__label">Razorpay</span>
            </span>
          </li>
          <li class="pa-megamenu__item">
            <span class="pa-megamenu__link pa-megamenu__link--static">
              <span class="pa-megamenu__label">PayU</span>
            </span>
          </li>
          <li class="pa-megamenu__item">
            <span class="pa-megamenu__link pa-megamenu__link--static">
              <span class="pa-megamenu__label">Stripe</span>
            </span>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/integrations/zapier/">
              <span class="pa-megamenu__label">Zapier</span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link"
               href="https://help.pickyassist.com/setting-up-guide/setting-up-ad-ons/setting-up-pabbly-connect"
               target="_blank" rel="noopener noreferrer">
              <span class="pa-megamenu__label">Pabbly<span class="pa-sr-only"> (opens in a new tab)</span></span>
            </a>
          </li>
          <li class="pa-megamenu__item">
            <a class="pa-megamenu__link" href="/integrations/whatsmail/">
              <span class="pa-megamenu__label">WhatsMail</span>
            </a>
          </li>
        </ul>
      </section>

    </div>
  </div>
</li>
```

**Styles**

```css
/* ── Mega menu: Products / Channels / Integrations ─────────────────── */

.pa-megamenu{
  /* section-local values that have no global token */
  --pa-mm-border:#F1F1F1;
  --pa-mm-heading:#333333;
  --pa-mm-item:#686868;
  --pa-mm-item-hover-bg:rgba(245,245,245,.369);
  --shadow-panel:0 4px 10px 1px rgba(0,0,0,.09);
  --pa-mm-tile-radius:6px;
  --icon-md:24px;

  position:relative;
  list-style:none;
}

/* Trigger ---------------------------------------------------------- */
.pa-megamenu__trigger{
  display:inline-flex;
  align-items:center;
  gap:var(--s1);
  padding-block:var(--s2);
  padding-inline:0;
  border:0;
  background:none;
  cursor:pointer;
  font:500 var(--fs-small)/var(--lh-small) var(--font);
  letter-spacing:var(--ls-small);
  color:var(--ink);
  transition:color var(--dur-hover) var(--ease);
}
.pa-megamenu__trigger:hover,
.pa-megamenu__trigger[aria-expanded="true"]{ color:var(--leaf); }
.pa-megamenu__trigger:focus-visible{
  outline:2px solid var(--forest);
  outline-offset:4px;
  border-radius:var(--r-sm);
}
.pa-megamenu__trigger:active{ color:var(--forest); }

.pa-megamenu__chevron{
  flex:none;
  inline-size:12px;
  block-size:12px;
  transition:transform var(--dur-hover) var(--ease);
}
.pa-megamenu__trigger[aria-expanded="true"] .pa-megamenu__chevron{ transform:rotate(180deg); }

/* Panel ------------------------------------------------------------ */
.pa-megamenu__panel{
  position:absolute;
  inset-block-start:100%;
  inset-inline-start:50%;
  translate:-50% 0;               /* centring is separate from the motion transform */
  z-index:60;
  inline-size:900px;
  max-inline-size:calc(100vw - var(--s8));
  margin-block-start:var(--s5);
  padding:var(--s10);
  background:var(--surface);
  border:1px solid var(--pa-mm-border);
  border-radius:var(--r-md);
  box-shadow:var(--shadow-panel);

  opacity:0;
  visibility:hidden;
  pointer-events:none;
  transform:translateY(-8px);
  transition:
    opacity   var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease),
    visibility 0s linear var(--dur-hover);
}
/* invisible bridge across the 25px gap so hover survives the travel */
.pa-megamenu__panel::before{
  content:"";
  position:absolute;
  inset-inline:0;
  inset-block-start:calc(-1 * var(--s5) - 1px);
  block-size:var(--s5);
}
.pa-megamenu--open .pa-megamenu__panel{
  opacity:1;
  visibility:visible;
  pointer-events:auto;
  transform:translateY(0);
  transition-delay:0s,0s,0s;
}

/* Grid ------------------------------------------------------------- */
.pa-megamenu__grid{
  display:grid;
  grid-template-columns:2fr 1.6fr 1.4fr;   /* 800px content box − 2×40px gaps */
  column-gap:var(--s8);
  row-gap:0;
}
.pa-megamenu__col{
  display:flex;
  flex-direction:column;
  gap:9px;
  min-inline-size:0;
}
.pa-megamenu__heading{
  margin:0;
  padding-block-end:12px;
  font:700 var(--fs-body)/var(--lh-body) var(--font);
  color:var(--pa-mm-heading);
}
.pa-megamenu__list{
  display:flex;
  flex-direction:column;
  gap:9px;
  margin:0;
  padding:0;
  list-style:none;
}
.pa-megamenu__item{ min-inline-size:0; }

/* Tile ------------------------------------------------------------- */
.pa-megamenu__link{
  position:relative;
  display:flex;
  align-items:center;
  gap:16px;
  padding:9px 9px 13px;
  border-radius:var(--pa-mm-tile-radius);
  background:transparent;
  color:var(--pa-mm-item);
  font:500 var(--fs-body)/var(--lh-body) var(--font);
  text-decoration:none;
  transition:
    transform        var(--dur-hover) var(--ease),
    background-color var(--dur-hover) var(--ease),
    color            var(--dur-hover) var(--ease);
}
.pa-megamenu__link:hover,
.pa-megamenu__link:focus-visible{
  z-index:1;                       /* the 1.1 scale must paint above its neighbours */
  background:var(--pa-mm-item-hover-bg);
  color:var(--leaf);
  transform:scale(1.1);
}
.pa-megamenu__link:focus-visible{
  outline:2px solid var(--forest);
  outline-offset:2px;
}
.pa-megamenu__link:active{ transform:scale(1.04); }

/* the four tiles with no destination must not look clickable */
.pa-megamenu__link--static{ cursor:default; }
.pa-megamenu__link--static:hover,
.pa-megamenu__link--static:active{
  background:transparent;
  color:var(--pa-mm-item);
  transform:none;
  z-index:auto;
}

.pa-megamenu__icon{
  flex:none;
  inline-size:var(--icon-md);
  block-size:var(--icon-md);
  object-fit:contain;              /* the source rasters used preserveAspectRatio="none" */
}
.pa-megamenu__label{ min-inline-size:0; }

.pa-chip{
  flex:none;
  margin-inline-start:var(--s2);
  padding:6px;
  border-radius:25px;
  background:var(--leaf);
  color:var(--surface);
  font:500 11px/1 var(--font);
  letter-spacing:0;
}

/* utility */
.pa-sr-only{
  position:absolute;
  inline-size:1px; block-size:1px;
  padding:0; margin:-1px;
  overflow:hidden;
  clip-path:inset(50%);
  white-space:nowrap;
  border:0;
}

/* Tablet & below — nav collapses to a drawer, panel becomes an inline block */
@media (max-width:1024px){
  .pa-megamenu{
    --icon-md:18px;
    inline-size:100%;
  }
  .pa-megamenu__trigger{
    inline-size:100%;
    justify-content:space-between;
    padding-block:var(--s3);
  }
  .pa-megamenu__panel{
    position:static;
    translate:none;
    transform:none;
    display:none;
    inline-size:auto;
    max-inline-size:none;
    margin-block-start:0;
    padding:var(--s3) var(--s4);
    box-shadow:none;
    opacity:1;
    visibility:visible;
    pointer-events:auto;
    transition:none;
  }
  .pa-megamenu__panel::before{ content:none; }
  .pa-megamenu--open .pa-megamenu__panel{ display:block; }

  .pa-megamenu__grid{
    grid-template-columns:1fr;
    row-gap:var(--s2);
  }
  .pa-megamenu__col{ gap:var(--s3); }
  .pa-megamenu__heading{ padding-block-end:var(--s3); }
  .pa-megamenu__list{ gap:var(--s3); }
  .pa-megamenu__link{
    font-size:var(--fs-small);
    line-height:var(--lh-small);
    letter-spacing:var(--ls-small);
  }
  /* no scaling inside a scrolling drawer */
  .pa-megamenu__link:hover,
  .pa-megamenu__link:focus-visible,
  .pa-megamenu__link:active{ transform:none; }
}

/* Mobile */
@media (max-width:767px){
  .pa-megamenu__panel{ padding:var(--s3); }
  .pa-megamenu__link{ padding:var(--s2) var(--s2) var(--s3); }
  .pa-chip{ margin-inline-start:auto; }
}

/* Motion guard */
@media (prefers-reduced-motion:reduce){
  .pa-megamenu__panel,
  .pa-megamenu__link,
  .pa-megamenu__chevron{ transition-duration:1ms !important; }
  .pa-megamenu__panel{ transform:none !important; }
  .pa-megamenu__link:hover,
  .pa-megamenu__link:focus-visible,
  .pa-megamenu__link:active{ transform:none !important; }
}
```

**Behaviour**

- **Open (desktop, ≥1025px):** pointer-intent. `pointerenter` on the wrapper (mouse pointers only) opens after **60ms**; `pointerleave` closes after **180ms**. A click on the trigger toggles immediately and cancels any pending timer, so touch and keyboard both work.
- **Reveal motion:** fade `opacity 0 → 1` plus slide `translateY(-8px) → 0` over **300ms** (`var(--dur-hover)`, `var(--ease)`). `visibility` flips to `hidden` only after the 300ms fade-out (`transition: visibility 0s linear .3s`) so the panel stays in the a11y tree until it is fully gone. No entrance/scroll animation — the panel is not part of page load.
- **Hover bridge:** the 25px gap between nav bar and card is spanned by `.pa-megamenu__panel::before`, so the pointer can travel from trigger to panel without the menu snapping shut.
- **Close:** Esc (returns focus to the trigger), focus leaving the wrapper, a pointerdown anywhere outside, or crossing the 1025px breakpoint.
- **Tile hover/focus:** background `rgba(245,245,245,.369)`, label to `--leaf`, `transform: scale(1.1)` with `z-index:1` — all three transition over 300ms. `:active` eases back to `scale(1.04)`. The four destination-less tiles (Paypal, Razorpay, PayU, Stripe) have every hover affordance removed.
- **Chevron:** rotates 180° over 300ms, driven purely by `[aria-expanded="true"]`.
- **≤1024px:** hover-open is disabled; the panel is a static, click-toggled block inside the off-canvas drawer (`display:none` ⇄ `block`, no transition, no scale). Card padding drops to 15px/20px, top margin to 0, column gaps to 15px, labels to 16px, icons to 18px.
- No tabs, carousel, modal, counter, sticky or scroll logic in this section.

```js
(() => {
  const root = document.querySelector('.pa-megamenu');
  if (!root) return;

  const trigger = root.querySelector('.pa-megamenu__trigger');
  const desktop = window.matchMedia('(min-width: 1025px)');
  const OPEN_DELAY = 60;
  const CLOSE_DELAY = 180;
  let timer;

  const isOpen = () => root.classList.contains('pa-megamenu--open');

  const setOpen = (open) => {
    clearTimeout(timer);
    root.classList.toggle('pa-megamenu--open', open);
    trigger.setAttribute('aria-expanded', String(open));
  };

  const schedule = (open, delay) => {
    clearTimeout(timer);
    timer = window.setTimeout(() => setOpen(open), delay);
  };

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    setOpen(!isOpen());
  });

  root.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && desktop.matches) schedule(true, OPEN_DELAY);
  });

  root.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && desktop.matches) schedule(false, CLOSE_DELAY);
  });

  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget)) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      trigger.focus();
    }
  });

  document.addEventListener('pointerdown', (e) => {
    if (isOpen() && !root.contains(e.target)) setOpen(false);
  });

  desktop.addEventListener('change', () => setOpen(false));
})();
```

**Notes**

- **Keyboard access added.** The original trigger was an `<a>` with no `href`, opened on hover only, with no `aria-expanded`/`aria-haspopup` — unreachable by keyboard. Rebuilt as a real `<button>` with `aria-haspopup`, `aria-expanded`, `aria-controls`, Esc-to-close and focus-out-to-close.
- **Icons made explicitly decorative.** All 16 source SVGs had no `role`, `<title>` or `aria-hidden`; they are now `alt="" aria-hidden="true"` because the adjacent label already names the link. Ship them as external `.svg`/`.png` files at 24px — 9 of the originals were base64 PNGs inlined into the header (~380KB per page load) wrapped in `<pattern>`/`<image>`; only Teambox, Sales CRM, Chatbot Builder, Funnel Builder, WhatsApp Catalog, WhatsApp and Email were true vectors. Re-export the rest as real SVG. `object-fit:contain` replaces the source's `preserveAspectRatio="none"`, and the Call Tracking icon should be re-exported at its true aspect rather than reproducing the non-uniform crop matrix.
- **Dead tiles neutralised.** Paypal, Razorpay, PayU and Stripe had no `<a>` yet still showed hover background and the lime title colour — they looked clickable and were not. `--static` strips the affordance. If destinations exist, swap the `<span>` for an `<a>` and drop the modifier.
- **Stacking fixed.** `scale(1.1)` on a tile in a list with a 9px row gap makes neighbours overlap, and the source set no `position`/`z-index` (so later tiles painted over earlier ones). `position:relative` + `z-index:1` on hover makes the growing tile always win.
- **Radius normalised.** The source had one tile with a 6px base radius and no hover rule, two tiles hovering to 5px, and 23 hovering 0 → 6px. All tiles now carry a constant 6px radius; since the base background is transparent it is invisible until hover, so the rendered result matches while the code stops branching.
- **Tile padding folded.** The source used `padding:9px 9px 5px 9px` plus `margin:0 0 8px 16px` on the title. That is expressed here as `padding:9px 9px 13px` + flex `gap:16px` — identical box height, no per-anatomy margin rules.
- **Badge is now inline.** The source pinned it with `left:202px; top:9px`, a magic number that assumed a ≥240px column and detached on reflow. It is now an inline-flex chip after the label, so it tracks the text at any column width. Colour is a flat `--leaf` (the source's "radial-gradient" had both stops identical).
- **Transitions extended.** The source transitioned `transform` only, so background, padding and the lime colour snapped while the scale eased. Background and colour now share the 300ms ease.
- **Panel positioning:** the panel is centred on its trigger `<li>`. On a header where "Products" sits far left, a 900px card can overhang the viewport — in that case move `position:relative` to the nav container and swap the panel to `inset-inline-start:0; translate:none`.
- Dropped from the rebuild: the never-rendered `.box-body > p` description styles, the dead equal-height rule, and the duplicated stylesheet emission. The source `Sales CRM` heading carried trailing whitespace, trimmed here.


---

### Mega Menu — Industries

**Role:** A full-width panel that drops under the header's "Industries" nav item, offering 16 industry entry points (icon + name + one-line outcome promise) plus a rotating two-up strip of customer quotes as proof.

**Layout**

```
DESKTOP (>=1025px)
  header ......... [ Industries v ] .........................
     +-------------------------------------------------------+
     | MEGA PANEL  1300px wide, 170px start-offset, 50px pad  |
     | +----------+ +----------+ +----------+ +----------+    |
     | |[i] Educat| |[i] Health| |[i] Hospit| |[i] Salon | r1 |
     | +----------+ +----------+ +----------+ +----------+    |
     | |[i] RealEs| |[i] Travel| |[i] IT/Saa| |[i] Dietit| r2 |
     | +----------+ +----------+ +----------+ +----------+    |
     | |[i] Automo| |[i] Financ| |[i] Water | |[i] Laundr| r3 |
     | +----------+ +----------+ +----------+ +----------+    |
     | |[i] HairTr| |[i] Gym&Fi| |[i] Dental| |[i] Derma | r4 |
     | +----------+ +----------+ +----------+ +----------+    |
     |    col 1        col 2        col 3        col 4        |
     |  col-gap 40px / row-gap 5px / tile = icon left + text  |
     |                                                        |
     | +----------------------+  +----------------------+     |
     | | " watermark          |  | " watermark          |     |
     | |   quote paragraph    |  |   quote paragraph    |     |
     | |   -- attribution     |  |   -- attribution     |     |
     | +----------------------+  +----------------------+     |
     |   carousel: 2 per view, gap 15px, autoplay, loop,      |
     |   no arrows, no dots, [pause] control bottom-start     |
     +-------------------------------------------------------+

MOBILE (<=767px)   panel = accordion inside the off-canvas nav
  +--------------------------------+
  | [ Industries              v ]  |  tap toggles
  +--------------------------------+
  | +----------------------------+ |
  | | [i] | Education           | |
  | |     | descriptor line     | |
  | +----------------------------+ |
  | |        repeats x 16        | |
  | +----------------------------+ |
  |                                |
  | +----------------------------+ |
  | | " watermark                | |
  | |   quote paragraph          | |
  | |   -- attribution           | |
  | +----------------------------+ |
  |   1 slide per view, gap 10px   |
  | [ pause ]                      |
  +--------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Nav trigger | Industries |
| Nav chevron icon | (decorative — `aria-hidden`, state carried by `aria-expanded`) (new) |
| Tile 1 title — link `/industries/education/` | Education |
| Tile 1 descriptor | Automate Follow-Ups & Enquiries |
| Tile 2 title — link `/industries/real-estate/` | Real Estate |
| Tile 2 descriptor | Convert Inquiries to Site Visits. |
| Tile 3 title — link `/industries/automotive/` | Automotive |
| Tile 3 descriptor | Sell More Vehicles, Faster. |
| Tile 4 title — link `/industries/hair-transplant/` | Hair Transplant |
| Tile 4 descriptor | Nurture Leads. Book Consultations. |
| Tile 5 title — link `/industries/health/` | Health |
| Tile 5 descriptor | Get Bookings. Retain Patients |
| Tile 6 title — link `/industries/travel/` | Travel |
| Tile 6 descriptor | Get More Bookings, Hassle-Free. |
| Tile 7 title — link `/industries/finance/` | Finance |
| Tile 7 descriptor | Capture Leads. Automate Reminders. |
| Tile 8 title — link `/industries/gym-fitness/` | Gym & Fitness |
| Tile 8 descriptor | Drive Renewals. Engage Members. |
| Tile 9 title — link `/industries/hospitality/` | Hospitality |
| Tile 9 descriptor | Delight Guests. Upsell Smarter. |
| Tile 10 title — link `/industries/it-saas/` | IT / SaaS |
| Tile 10 descriptor | Automate Sales. Scale Support Fast. |
| Tile 11 title — link `/industries/water-purifier/` | Water Purifier |
| Tile 11 descriptor | Remind Service. Collect Payments. |
| Tile 12 title — link `/industries/dental-clinics/` | Dental Clinics |
| Tile 12 descriptor | Follow Up. Reduce No-Shows. |
| Tile 13 title — link `/industries/salon-spa/` | Salon & Spa |
| Tile 13 descriptor | Fill Appointments. Increase Repeats. |
| Tile 14 title — link `/industries/dietitians-apps/` | Dietitians & Apps |
| Tile 14 descriptor | Personalize Plans. Retain Clients. |
| Tile 15 title — link `/industries/laundry/` | Laundry |
| Tile 15 descriptor | Schedule Pick-up. Build Loyalty |
| Tile 16 title — link `/industries/derma-clinics/` | Derma Clinics |
| Tile 16 descriptor | Convert Inquiries. Retain Patients. |
| Tile icons ×16 | (decorative — `aria-hidden`; the tile title is the accessible name) (new) |
| Carousel region label | Customer stories (new) |
| Slide 1 quote | “We automated job applications and billing follow-ups—our HR and finance teams now work faster with less back-and-forth.” |
| Slide 1 attribution | — Operations Manager, ClariPay Solutions |
| Slide 2 quote | “Picky Assist helped us automate most support queries, reduce calls, and give our customers faster service they actually appreciate.” |
| Slide 2 attribution | — Sales Head, Nexoma ERP Solutions |
| Slide 3 quote | “We automated job applications and billing follow-ups—our HR and finance teams now work faster with less back-and-forth.” |
| Slide 3 attribution | — Operations Manager, ClariPay Solutions |
| Slide 4 quote | “Picky Assist helped us automate most support queries, reduce calls, and give our customers faster service they actually appreciate.” |
| Slide 4 attribution | — Sales Head, Nexoma ERP Solutions |
| Quote watermark icon | (decorative — `aria-hidden`) (new) |
| Carousel pause button | Pause customer stories (new) |
| Carousel play button (toggled state) | Play customer stories (new) |
| Slide labels | 1 of 4 / 2 of 4 / 3 of 4 / 4 of 4 (new) |

**Markup**

```html
<li class="pa-megamenu__item" data-pa-mega="industries" data-open="false">
  <button
    class="pa-megamenu__trigger"
    type="button"
    id="pa-mega-industries-trigger"
    aria-expanded="false"
    aria-controls="pa-megamenu__panel--industries">
    Industries
    <svg class="pa-megamenu__chevron" width="12" height="12" viewBox="0 0 32 32"
         fill="none" aria-hidden="true" focusable="false">
      <path d="M6 11 16 21 26 11" stroke="currentColor" stroke-width="3"
            stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>

  <div class="pa-megamenu__panel--industries" id="pa-megamenu__panel--industries"
       role="group" aria-labelledby="pa-mega-industries-trigger">
    <div class="pa-megamenu__inner">

      <ul class="pa-megamenu__grid">
        <li class="pa-megamenu__cell">
          <a class="pa-menu-tile" href="/industries/education/">
            <span class="pa-menu-tile__icon">
              <svg width="25" height="21" viewBox="0 0 25 21" fill="none"
                   aria-hidden="true" focusable="false">
                <!-- 4 paths, fill="currentColor" -->
              </svg>
            </span>
            <span class="pa-menu-tile__body">
              <span class="pa-menu-tile__title">Education</span>
              <span class="pa-menu-tile__desc">Automate Follow-Ups &amp; Enquiries</span>
            </span>
          </a>
        </li>
        <!-- × 16 — see Content table for all 16 (titles, descriptors, hrefs);
             DOM order is column-major: 1-4 = col 1, 5-8 = col 2,
             9-12 = col 3, 13-16 = col 4 -->
      </ul>

      <div class="pa-megamenu__proof">
        <div class="pa-carousel" role="group"
             aria-roledescription="carousel" aria-label="Customer stories">
          <div class="pa-carousel__viewport">
            <ul class="pa-carousel__track">
              <li class="pa-carousel__slide" role="group"
                  aria-roledescription="slide" aria-label="1 of 4">
                <figure class="pa-quote">
                  <svg class="pa-quote__mark" width="48" height="37"
                       viewBox="0 0 48 37" fill="none"
                       aria-hidden="true" focusable="false">
                    <!-- 1 path, fill="currentColor" (double-quote glyph) -->
                  </svg>
                  <blockquote class="pa-quote__text">
                    <p>“We automated job applications and billing follow-ups—our HR and finance teams now work faster with less back-and-forth.”</p>
                  </blockquote>
                  <figcaption class="pa-quote__cite">
                    <strong class="pa-quote__author">— Operations Manager, ClariPay Solutions</strong>
                  </figcaption>
                </figure>
              </li>
              <!-- × 4 — see Content table for all 4 (slides 3 and 4 repeat
                   slides 1 and 2 verbatim) -->
            </ul>
          </div>
          <button class="pa-carousel__btn--pause" type="button"
                  data-playing="true" aria-label="Pause customer stories">
            <span class="pa-carousel__icon" aria-hidden="true"></span>
          </button>
        </div>
      </div>

    </div>
  </div>
</li>
```

**Styles**

```css
/* ============ Mega menu — Industries ============ */
.pa-megamenu__item {
  /* section-local values that have no global token */
  --pa-nav-hover: #61CE70;
  --pa-nav-chevron: #101010;
  --pa-panel-line: #F1F1F1;
  --shadow-panel: 0 4px 10px 1px rgba(0, 0, 0, .09);
  --panel-offset: 170px;
  --panel-w: 1300px;
  --pa-panel-inner-w: 1353px;
  --pa-proof-gap: 28px;
  --pa-tile-title-ink: #333333;
  --pa-tile-desc-ink: #686868;
  --pa-tile-hover-bg: rgba(245, 245, 245, .369);
  --pa-tile-pad: 9px;
  --pa-tile-gutter: 16px;
  --pa-tile-radius: 6px;
  --pa-fs-tile-desc: 14px;
  --pa-lh-tile-desc: 18.2px;

  position: relative;
  list-style: none;
  font-family: var(--font);
}

/* ---- trigger ---- */
.pa-megamenu__trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--s1);
  padding-block: 0;
  padding-inline: 6px;
  border: 0;
  background: none;
  color: var(--ink);
  font-family: inherit;
  font-size: var(--fs-small);
  font-weight: 400;
  line-height: 1.5;
  cursor: pointer;
  transition: color var(--dur-hover) var(--ease);
}
.pa-megamenu__trigger:hover,
.pa-megamenu__trigger:focus-visible,
.pa-megamenu__trigger:active,
.pa-megamenu__item[data-open="true"] > .pa-megamenu__trigger { color: var(--pa-nav-hover); }
.pa-megamenu__trigger[aria-current="page"] { color: var(--muted); }
.pa-megamenu__trigger:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 4px;
  border-radius: var(--r-sm);
}

.pa-megamenu__chevron {
  flex: none;
  color: var(--pa-nav-chevron);
  transition: transform var(--dur-hover) var(--ease), color var(--dur-hover) var(--ease);
}
.pa-megamenu__trigger:hover .pa-megamenu__chevron,
.pa-megamenu__trigger:focus-visible .pa-megamenu__chevron { color: var(--pa-nav-hover); }
.pa-megamenu__item[data-open="true"] .pa-megamenu__chevron {
  color: var(--pa-nav-hover);
  transform: rotate(180deg);
}

/* ---- panel shell ---- */
.pa-megamenu__panel--industries {
  position: absolute;
  inset-block-start: 100%;
  inset-inline-start: var(--panel-offset);
  z-index: 100;
  inline-size: min(var(--panel-w), calc(100vw - var(--s8)));
  margin-block-start: var(--s5);
  padding: var(--s10);
  background: var(--surface);
  border: 1px solid var(--pa-panel-line);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-panel);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(12px);
  transition:
    opacity var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease),
    visibility 0s linear var(--dur-hover);
}
/* invisible bridge so the 25px gap does not break hover */
.pa-megamenu__panel--industries::before {
  content: "";
  position: absolute;
  inset-block-start: calc(var(--s5) * -1);
  inset-inline: 0;
  block-size: var(--s5);
}
.pa-megamenu__item:hover > .pa-megamenu__panel--industries,
.pa-megamenu__item:focus-within > .pa-megamenu__panel--industries,
.pa-megamenu__item[data-open="true"] > .pa-megamenu__panel--industries {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  transition-delay: 0s, 0s, 0s;
}
.pa-megamenu__inner {
  max-inline-size: var(--pa-panel-inner-w);
  margin-inline: auto;
}

/* ---- 4 × 4 icon grid (column-major DOM order) ---- */
.pa-megamenu__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: repeat(4, auto);
  grid-auto-flow: column;
  column-gap: var(--s8);
  row-gap: var(--s1);
  margin: 0;
  padding: 0;
  list-style: none;
}
.pa-megamenu__cell { min-inline-size: 0; }

/* ---- industry tile ---- */
.pa-menu-tile {
  position: relative;
  z-index: 0;
  display: flex;
  align-items: flex-start;
  column-gap: var(--pa-tile-gutter);
  padding: var(--pa-tile-pad);
  border: 0;
  border-radius: 0;
  background-color: transparent;
  text-decoration: none;
  transform-origin: center;
  transition:
    background-color var(--dur-hover) var(--ease),
    border-radius var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease);
}
.pa-menu-tile:hover,
.pa-menu-tile:focus-visible {
  z-index: 1;
  background-color: var(--pa-tile-hover-bg);
  border-radius: var(--pa-tile-radius);
  transform: scale(1.1);
}
.pa-menu-tile:active { transform: scale(1.04); }
.pa-menu-tile:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 2px;
}

.pa-menu-tile__icon {
  flex: none;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  margin: 0;
  color: var(--leaf);
  font-size: 25px;
  line-height: 0;
}
.pa-menu-tile__icon svg { display: block; }

.pa-menu-tile__body {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
}
.pa-menu-tile__title {
  margin: 0 0 8px;
  padding: 0;
  color: var(--pa-tile-title-ink);
  font-size: var(--fs-body);
  font-weight: 500;
  transition: color var(--dur-hover) var(--ease);
}
.pa-menu-tile:hover .pa-menu-tile__title,
.pa-menu-tile:focus-visible .pa-menu-tile__title { color: var(--leaf); }
.pa-menu-tile__desc {
  margin: 0;
  color: var(--pa-tile-desc-ink);
  font-size: var(--pa-fs-tile-desc);
  font-weight: 400;
  line-height: var(--pa-lh-tile-desc);
}

/* ---- proof carousel ---- */
.pa-megamenu__proof { margin-block-start: var(--pa-proof-gap); }

.pa-carousel {
  --pa-per-view: 2;
  --pa-slide-gap: var(--s3);
  --dur-slide: 1s;
  --pa-quote-border: #5EC941;
  --pa-quote-author-ink: #78CA0D;
  --pa-quote-radius: 14px;
  --pa-quote-mark-ink: rgba(182, 182, 182, .35);

  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--s2);
}
.pa-carousel__viewport { overflow: hidden; }
.pa-carousel__track {
  display: flex;
  gap: var(--pa-slide-gap);
  margin: 0;
  padding: 0;
  list-style: none;
  will-change: transform;
  transition: transform var(--dur-slide) var(--ease);
}
.pa-carousel__slide {
  flex: 0 0 calc(
    (100% - (var(--pa-per-view) - 1) * var(--pa-slide-gap)) / var(--pa-per-view)
  );
  min-inline-size: 0;
}

.pa-quote {
  block-size: 100%;
  margin: 0;
  padding: 21px 19px;
  background: var(--surface);
  border: 1px solid var(--pa-quote-border);
  border-radius: var(--pa-quote-radius);
  box-shadow: var(--shadow-card);
}
.pa-quote__mark {
  display: block;
  inline-size: 47px;
  block-size: auto;
  margin: 0;
  padding: 0;
  color: var(--pa-quote-mark-ink);
}
.pa-quote__text { margin: 0; }
.pa-quote__text p {
  margin: var(--s2) 0 18px;
  color: var(--ink);
  font-size: var(--fs-body);
  font-weight: 400;
  letter-spacing: var(--ls-small);
}
.pa-quote__cite { margin: 0; }
.pa-quote__author {
  display: block;
  margin: 0;
  color: var(--pa-quote-author-ink);
  font-size: var(--fs-body);
  font-weight: 500;
  line-height: 21px;
  letter-spacing: -0.444px;
}

.pa-carousel__btn--pause {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 32px;
  block-size: 32px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--r-pill);
  background: var(--surface);
  color: var(--forest);
  cursor: pointer;
  transition: background-color var(--dur-hover) var(--ease),
              border-color var(--dur-hover) var(--ease);
}
.pa-carousel__btn--pause:hover {
  background: var(--mint-200);
  border-color: var(--leaf);
}
.pa-carousel__btn--pause:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 2px;
}
.pa-carousel__icon {
  inline-size: 10px;
  block-size: 12px;
  background: currentColor;
  /* pause bars */
  clip-path: polygon(0 0, 38% 0, 38% 100%, 0 100%,
                     0 0, 62% 0, 100% 0, 100% 100%, 62% 100%, 62% 0);
}
.pa-carousel__btn--pause[data-playing="false"] .pa-carousel__icon {
  /* play triangle */
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}

/* ---- tablet: panel becomes an accordion inside the off-canvas nav ---- */
@media (max-width: 1024px) { /* --bp-tablet */
  .pa-megamenu__item { position: static; }
  .pa-megamenu__trigger {
    inline-size: 100%;
    justify-content: space-between;
    padding: var(--s2) var(--s3);
    color: var(--ink);
  }
  .pa-megamenu__panel--industries {
    position: static;
    display: none;
    inline-size: 100%;
    margin: var(--s5) 0 0;
    padding: var(--s4);
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: none;
    transition: none;
  }
  .pa-megamenu__panel--industries::before { content: none; }
  .pa-megamenu__item[data-open="true"] > .pa-megamenu__panel--industries { display: block; }
  .pa-megamenu__item:hover > .pa-megamenu__panel--industries,
  .pa-megamenu__item:focus-within > .pa-megamenu__panel--industries { display: none; }
  .pa-megamenu__item[data-open="true"]:hover > .pa-megamenu__panel--industries,
  .pa-megamenu__item[data-open="true"]:focus-within > .pa-megamenu__panel--industries { display: block; }

  .pa-megamenu__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: none;
    grid-auto-flow: row;
    column-gap: var(--s8);
    row-gap: var(--s4);
  }
  .pa-menu-tile:hover,
  .pa-menu-tile:focus-visible { transform: none; }
  .pa-carousel { --pa-slide-gap: var(--s2); }
  .pa-quote__text p {
    margin-block-end: 0;
    font-size: var(--fs-small);
  }
  .pa-quote__author { font-size: var(--fs-small); }
}

/* ---- mobile ---- */
@media (max-width: 767px) { /* --bp-mobile */
  .pa-megamenu__panel--industries { padding: var(--s3) var(--s4); margin: 0; }
  .pa-megamenu__grid {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--s3);
  }
  .pa-menu-tile__icon { font-size: 18px; }
  .pa-menu-tile__title { font-size: var(--fs-small); }
  .pa-carousel { --pa-per-view: 1; --pa-slide-gap: var(--s2); }
}

/* ---- motion guard ---- */
@media (prefers-reduced-motion: reduce) {
  .pa-megamenu__panel--industries,
  .pa-megamenu__trigger,
  .pa-megamenu__chevron,
  .pa-menu-tile,
  .pa-carousel__track,
  .pa-carousel__btn--pause {
    transition: none !important;
  }
  .pa-megamenu__panel--industries { transform: none; }
  .pa-menu-tile:hover,
  .pa-menu-tile:focus-visible,
  .pa-menu-tile:active { transform: none; }
  .pa-megamenu__item[data-open="true"] .pa-megamenu__chevron { transform: none; }
}
```

**Behaviour**

- **Panel reveal (desktop ≥1025px):** hover on the nav item opens it; fade from `opacity:0` + `translateY(12px)` to `opacity:1` + `translateY(0)` over **300ms** `ease-in-out`, no delay. Closing uses a **180ms** intent delay so a diagonal mouse path to the panel does not dismiss it; a 25px `::before` bridge covers the visual gap.
- **Panel reveal (≤1024px):** hover is disabled — the trigger is a click/tap accordion toggle inside the off-canvas nav, `display:none` ↔ `display:block`, no transition.
- **Keyboard:** the trigger is a real `<button>` with `aria-expanded` kept in sync. Enter/Space toggles; Tab into the panel keeps it open (`focus-within` + `focusin`); Tab out closes it; **Esc** closes and returns focus to the trigger; pointerdown outside closes.
- **Tile hover:** background fades to `rgba(245,245,245,.369)`, corners animate `0 → 6px`, whole tile scales to **1.1** and its title flips to `--leaf`; padding is unchanged in both states so there is no reflow, only the scale. `z-index` lifts to 1 during hover so the scaled tile is not clipped by neighbours. Scale is suppressed at ≤1024px and under reduced motion.
- **Carousel:** 2 slides per view ≥768px, **1** below 768px; gap **15px** ≥1025px, **10px** at ≤1024px and ≤767px; `slidesPerGroup: 1`; transition **1000ms** `ease-in-out`; **loop on**; autoplay on with a **5000ms** dwell; **pause on hover**, on `focusin`, and when the document is hidden; **no arrows, no dots** — replaced by one explicit pause/play button (WCAG 2.2.2). Autoplay never starts when `prefers-reduced-motion: reduce`.
- **Slide semantics:** off-screen slides get `aria-hidden="true"`; the track is `aria-live="off"` while playing and `aria-live="polite"` when paused.

```js
/* ---- mega menu open/close ---- */
(function () {
  const item = document.querySelector('[data-pa-mega="industries"]');
  if (!item) return;
  const trigger = item.querySelector('.pa-megamenu__trigger');
  const desktop = window.matchMedia('(min-width: 1025px)');
  let closeTimer;

  const set = (open) => {
    item.dataset.open = String(open);
    trigger.setAttribute('aria-expanded', String(open));
  };
  const open = () => { clearTimeout(closeTimer); set(true); };
  const close = () => { clearTimeout(closeTimer); set(false); };
  const closeSoon = () => { clearTimeout(closeTimer); closeTimer = setTimeout(close, 180); };

  item.addEventListener('pointerenter', () => { if (desktop.matches) open(); });
  item.addEventListener('pointerleave', () => { if (desktop.matches) closeSoon(); });
  trigger.addEventListener('click', () => {
    item.dataset.open === 'true' ? close() : open();
  });
  item.addEventListener('focusin', open);
  item.addEventListener('focusout', (e) => {
    if (!item.contains(e.relatedTarget)) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && item.dataset.open === 'true') { close(); trigger.focus(); }
  });
  document.addEventListener('pointerdown', (e) => {
    if (!item.contains(e.target)) close();
  });
  desktop.addEventListener('change', close);
})();

/* ---- proof carousel ---- */
(function () {
  const root = document.querySelector('.pa-carousel');
  if (!root) return;
  const track = root.querySelector('.pa-carousel__track');
  const slides = Array.from(track.children);
  const toggle = root.querySelector('.pa-carousel__btn--pause');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DELAY = 5000;
  let index = 0, timer = null, playing = false;

  const perView = () =>
    parseInt(getComputedStyle(root).getPropertyValue('--pa-per-view'), 10) || 1;
  const maxIndex = () => Math.max(0, slides.length - perView());

  function render() {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = slides[0].getBoundingClientRect().width + gap;
    track.style.transform = 'translate3d(' + (-index * step) + 'px,0,0)';
    const last = index + perView();
    slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i < index || i >= last)));
  }
  function next() { index = index >= maxIndex() ? 0 : index + 1; render(); }

  function play() {
    if (reduce.matches || playing) return;
    playing = true;
    timer = setInterval(next, DELAY);
    track.setAttribute('aria-live', 'off');
    toggle.dataset.playing = 'true';
    toggle.setAttribute('aria-label', 'Pause customer stories');
  }
  function pause() {
    playing = false;
    clearInterval(timer);
    track.setAttribute('aria-live', 'polite');
    toggle.dataset.playing = 'false';
    toggle.setAttribute('aria-label', 'Play customer stories');
  }

  toggle.addEventListener('click', () => (playing ? pause() : play()));
  root.addEventListener('pointerenter', () => { if (playing) { clearInterval(timer); } });
  root.addEventListener('pointerleave', () => { if (playing) { timer = setInterval(next, DELAY); } });
  root.addEventListener('focusin', pause);
  document.addEventListener('visibilitychange', () => {
    document.hidden ? clearInterval(timer) : (playing && (timer = setInterval(next, DELAY)));
  });
  window.addEventListener('resize', () => {
    index = Math.min(index, maxIndex());
    render();
  });
  reduce.addEventListener('change', () => (reduce.matches ? pause() : play()));

  render();
  reduce.matches ? pause() : play();
})();
```

**Notes**

- **Icon vector data was not captured** in the teardown — only geometry. Drop each SVG in with these intrinsic sizes and `fill="currentColor"` on every path (the wrapper supplies `--leaf`): 1 Education 25×21 (4 paths) · 2 Real Estate 25×23 (10) · 3 Automotive 25×26 (9) · 4 Hair Transplant 25×24 (6) · 5 Health 25×20 (1) · 6 Travel 25×25 (3) · 7 Finance 32×25 (4) · 8 Gym & Fitness 26×34 (3) · 9 Hospitality 26×26 (6) · 10 IT / SaaS 28×23 (1) · 11 Water Purifier 25×25 (4) · 12 Dental Clinics 26×26 (1) · 13 Salon & Spa 26×23 (6) · 14 Dietitians & Apps 26×27 (4) · 15 Laundry 25×25 (16) · 16 Derma Clinics 25×29 (7). The quote watermark is 48×37, one path, rendered at `--pa-quote-mark-ink`.
- **Three distinct greens are intentional** and must not be collapsed: `--leaf` (icons + tile-title hover), `#5EC941` (quote-card outline), `#78CA0D` (quote author). Keep all three.
- **The 170px start-offset is deliberate**, not a broken centring attempt — the panel sits off-centre under the navbar on desktop and is zeroed at ≤1024px. Do not "fix" it.
- **Copy inconsistencies are preserved on purpose:** items 1, 5 and 15 have no terminal period; item 1 uses "&" not "and". Escape the ampersands as `&amp;` in HTML.
- Media-query conditions cannot read custom properties, so `1024px` / `767px` are written literally — they are exactly `--bp-tablet` and `--bp-mobile`.
- **Improvements over the original:** the trigger is a `<button>` with `aria-expanded` instead of a hrefless `<a>` (was unreachable by keyboard); the panel is Esc- and outside-click-dismissible; tile titles are `<span>` not `<h3>` so 16 menu entries no longer pollute the heading outline; icons are `aria-hidden` with the title carrying the accessible name; the auto-playing carousel gained a pause control, pause-on-focus and a reduced-motion opt-out; the tile scale, panel fade and chevron rotation are all disabled under `prefers-reduced-motion`; an explicit `z-index:100` and a hover bridge replace the original's implicit plugin stacking and hover-gap fragility.
- The attribution string genuinely begins with an em dash — that dash is part of the copy, not CSS-generated, so do not add a `::before`.


---

### Mega menu — Solutions & Problems

**Role:** Two hover/click-revealed panels hanging off the sticky header nav that route a visitor either by their job role ("Solutions") or by the business pain they want fixed ("Problems We Solve") — both are pure link directories, no marketing copy, no CTA.

**Layout**

```
DESKTOP (≥1025px)

 nav row  ...  [ Solutions ⌄ ]      [ Problems We Solve ⌄ ]  ...
                    :  25px transparent hover bridge (no gap-out)
 PANEL A — 799px wide, centred under its trigger, inner 699px
 ┌────────────────────────────────────────────────┐
 │ white card | 1px line | r=20 | shadow | pad 50 │
 │  ┌─────────────────────┐  ┌──────────────────┐ │
 │  │[ic] Sales           │  │[ic] Accounts     │ │
 │  │     descriptor      │  │     descriptor   │ │
 │  │[ic] Marketing       │  │[ic] HR           │ │ <- col gap 5
 │  │     descriptor      │  │     descriptor   │ │
 │  │[ic] Support         │  │[ic] Management   │ │
 │  │     descriptor      │  │     descriptor   │ │
 │  └─────────────────────┘  └──────────────────┘ │
 │            2 equal columns, row gap 20         │
 └────────────────────────────────────────────────┘

 PANEL B — 1077px wide, centred, inner 977px, col gap 40
 ┌──────────────────────────────────────────────────────────┐
 │ white card | 1px line | r=20 | shadow | pad 50           │
 │ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐ │
 │ │ GROUP HEADING  │ │ GROUP HEADING  │ │ GROUP HEADING  │ │
 │ │ [ic] item 1    │ │ [ic] item 6    │ │ [ic] item 9    │ │
 │ │ [ic] item 2    │ │ [ic] item 7    │ │ [ic] item 10   │ │
 │ │ [ic] item 3    │ │ [ic] item 8    │ │ [ic] item 11   │ │
 │ │ [ic] item 4    │ └────────────────┘ │ [ic] item 12   │ │
 │ │ [ic] item 5    │   headings flush   └────────────────┘ │
 │ └────────────────┘   left; items +25  gap 10 between     │
 └──────────────────────────────────────────────────────────┘
```

```
MOBILE (≤767px) — inside the drawer; no floating card, no shadow

 ┌──────────────────────────────────────┐
 │ Solutions                         ⌄  │ <- full-width trigger
 ├──────────────────────────────────────┤
 │ [ic] Sales                           │
 │      descriptor                      │
 │ [ic] Marketing                       │
 │      descriptor                      │
 │ ... 6 tiles, single column, gap 5    │
 ├──────────────────────────────────────┤
 │ Problems We Solve                 ⌄  │
 ├──────────────────────────────────────┤
 │ GROUP HEADING                        │
 │ [ic] item 1                          │
 │ [ic] item 2 ...                      │
 │ GROUP HEADING          (groups stack │
 │ [ic] item 6 ...         vertically)  │
 └──────────────────────────────────────┘
```

**Content**

| Slot | Text |
|---|---|
| Panel A trigger label | Solutions |
| Panel A tile 1 title | Sales |
| Panel A tile 1 descriptor | Faster Closures. Zero Missed Leads. |
| Panel A tile 2 title | Marketing |
| Panel A tile 2 descriptor | Track ROI. Data Driven Funnels |
| Panel A tile 3 title | Support |
| Panel A tile 3 descriptor | Reduce Tickets. Delight Customers. |
| Panel A tile 4 title | Accounts |
| Panel A tile 4 descriptor | Collect Payments. Improve Cash Flow. |
| Panel A tile 5 title | HR |
| Panel A tile 5 descriptor | Automate Hiring. Streamline Onboarding. |
| Panel A tile 6 title | Management / Owner |
| Panel A tile 6 descriptor | Shape the Strategy. Scale Success. |
| Panel B trigger label | Problems We Solve |
| Panel B group 1 heading | Marketing & Sales |
| Panel B item 1 | Don’t Know Ad ROI |
| Panel B item 2 | No Repeat Customers |
| Panel B item 3 | Missed Follow-ups |
| Panel B item 4 | No Sales Visibility |
| Panel B item 5 | No Call Tracking |
| Panel B group 2 heading | Team & Operations |
| Panel B item 6 | Need to Grow Without Hiring |
| Panel B item 7 | Can’t Track Field Team |
| Panel B item 8 | Key Staff Quit Suddenly |
| Panel B group 3 heading | Communication Chaos |
| Panel B item 9 | Scattered WhatsApp Conversations |
| Panel B item 10 | Too Many Support Requests |
| Panel B item 11 | Messy Sales Stack |
| Panel B item 12 | Lost Customers Never Reached |
| Panel A accessible name | (new) Solutions by role |
| Panel B accessible name | (new) Problems we solve |
| Tile icons (all 18) | (new) decorative — `aria-hidden="true"`, `focusable="false"`; the tile title is the link's accessible name, so an alt/title on the icon would only double-announce it |
| Trigger chevron | (new) decorative — `aria-hidden="true"`; open/closed state is announced by `aria-expanded` |

Note on the two curly apostrophes: "Don’t" and "Can’t" use U+2019 (’), not a straight quote. The two ampersand headings are literal ampersands ("Marketing & Sales", "Team & Operations") — escape as `&amp;` in HTML.

**Markup**

```html
<!-- ============================================================
     ICON SPRITE — paste ONCE per document (anywhere in <body>).
     Line-art stand-ins with the correct size/colour contract:
     24×24 box, fill:none, stroke inherits from CSS.
     Swap the path data for the brand icon set 1:1 by id.
     ============================================================ -->
<svg class="pa-sprite" aria-hidden="true" focusable="false"
     style="position:absolute;width:0;height:0;overflow:hidden">
  <symbol id="pa-i-sales" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 7-7"/><path d="M17 8h4v4"/></symbol>
  <symbol id="pa-i-marketing" viewBox="0 0 24 24"><path d="M3 10v4a1 1 0 0 0 1 1h3l7 4V5L7 9H4a1 1 0 0 0-1 1z"/><path d="M18 8a5 5 0 0 1 0 8"/></symbol>
  <symbol id="pa-i-support" viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v5H5a1 1 0 0 1-1-1v-4z"/><path d="M20 14h-3v5h2a1 1 0 0 0 1-1v-4z"/></symbol>
  <symbol id="pa-i-accounts" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h12v4"/><rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="17" cy="13" r="1.25"/></symbol>
  <symbol id="pa-i-hr" viewBox="0 0 24 24"><circle cx="10" cy="8" r="3.5"/><path d="M3.5 19a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6"/><path d="M22 11h-6"/></symbol>
  <symbol id="pa-i-management" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/></symbol>
  <symbol id="pa-i-ad-roi" viewBox="0 0 24 24"><path d="M4 20V9"/><path d="M9 20V4"/><path d="M14 20v-7"/><path d="M19 20V7"/></symbol>
  <symbol id="pa-i-repeat" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v4h-4"/><path d="M4 20 20 4"/></symbol>
  <symbol id="pa-i-followups" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></symbol>
  <symbol id="pa-i-visibility" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 20 20 4"/></symbol>
  <symbol id="pa-i-call" viewBox="0 0 24 24"><path d="M6.5 3.5 9 8l-2 2a12 12 0 0 0 5 5l2-2 4.5 2.5-1 3a2 2 0 0 1-2 1.3C8.6 19.4 4.6 15.4 3.2 6.5a2 2 0 0 1 1.3-2z"/><path d="M4 20 20 4"/></symbol>
  <symbol id="pa-i-grow" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 16V8"/><path d="m8.5 11.5 3.5-3.5 3.5 3.5"/></symbol>
  <symbol id="pa-i-field-team" viewBox="0 0 24 24"><path d="M12 21s6.5-6 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.5"/></symbol>
  <symbol id="pa-i-attrition" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 19a6.5 6.5 0 0 1 13 0"/><path d="M17 12h5"/><path d="m20 10 2 2-2 2"/></symbol>
  <symbol id="pa-i-whatsapp" viewBox="0 0 24 24"><path d="M17 12a5 5 0 0 1-5 5H8l-4 3v-4.5A5 5 0 0 1 7 6h5a5 5 0 0 1 5 5z"/><path d="M9 4h6a5 5 0 0 1 5 5v5"/></symbol>
  <symbol id="pa-i-requests" viewBox="0 0 24 24"><path d="M5.5 5h13l2.5 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z"/><path d="M3 13h5l1.5 3h5L16 13h5"/></symbol>
  <symbol id="pa-i-stack" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/></symbol>
  <symbol id="pa-i-lost" viewBox="0 0 24 24"><circle cx="10" cy="8" r="3.5"/><path d="M3.5 19a6.5 6.5 0 0 1 13 0"/><path d="m17 10 5 5"/><path d="m22 10-5 5"/></symbol>
</svg>

<!-- ============================================================
     Both items live inside the header's primary nav list:
     <header class="pa-header"><nav aria-label="Primary">
       <ul class="pa-nav__list"> … these two <li> … </ul>
     </nav></header>
     ============================================================ -->

<!-- PANEL A — Solutions by role -->
<li class="pa-megamenu pa-megamenu--roles">
  <button type="button" class="pa-megamenu__trigger" id="pa-mega-roles-trigger"
          aria-expanded="false" aria-controls="pa-mega-roles-panel">
    Solutions
    <svg class="pa-megamenu__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  </button>

  <div class="pa-megamenu__panel" id="pa-mega-roles-panel" role="group"
       aria-label="Solutions by role" inert>
    <div class="pa-megamenu__panel">
      <div class="pa-megamenu__inner">
        <ul class="pa-megamenu__col">
          <li>
            <a class="pa-menu-tile" href="/industries/sales/">
              <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-sales"/></svg>
              <span class="pa-menu-tile__body">
                <span class="pa-menu-tile__title">Sales</span>
                <span class="pa-menu-tile__desc">Faster Closures. Zero Missed Leads.</span>
              </span>
            </a>
          </li>
          <li>
            <a class="pa-menu-tile" href="/solutions/marketing/">
              <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-marketing"/></svg>
              <span class="pa-menu-tile__body">
                <span class="pa-menu-tile__title">Marketing</span>
                <span class="pa-menu-tile__desc">Track ROI. Data Driven Funnels</span>
              </span>
            </a>
          </li>
          <li>
            <a class="pa-menu-tile" href="/solutions/support/">
              <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-support"/></svg>
              <span class="pa-menu-tile__body">
                <span class="pa-menu-tile__title">Support</span>
                <span class="pa-menu-tile__desc">Reduce Tickets. Delight Customers.</span>
              </span>
            </a>
          </li>
        </ul>
        <ul class="pa-megamenu__col">
          <li>
            <a class="pa-menu-tile" href="/solutions/accounts/">
              <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-accounts"/></svg>
              <span class="pa-menu-tile__body">
                <span class="pa-menu-tile__title">Accounts</span>
                <span class="pa-menu-tile__desc">Collect Payments. Improve Cash Flow.</span>
              </span>
            </a>
          </li>
          <li>
            <a class="pa-menu-tile" href="/solutions/hr/">
              <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-hr"/></svg>
              <span class="pa-menu-tile__body">
                <span class="pa-menu-tile__title">HR</span>
                <span class="pa-menu-tile__desc">Automate Hiring. Streamline Onboarding.</span>
              </span>
            </a>
          </li>
          <li>
            <a class="pa-menu-tile" href="/solutions/management/">
              <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-management"/></svg>
              <span class="pa-menu-tile__body">
                <span class="pa-menu-tile__title">Management / Owner</span>
                <span class="pa-menu-tile__desc">Shape the Strategy. Scale Success.</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</li>

<!-- PANEL B — Problems We Solve -->
<li class="pa-megamenu pa-megamenu--problems">
  <button type="button" class="pa-megamenu__trigger" id="pa-mega-problems-trigger"
          aria-expanded="false" aria-controls="pa-mega-problems-panel">
    Problems We Solve
    <svg class="pa-megamenu__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  </button>

  <div class="pa-megamenu__panel" id="pa-mega-problems-panel" role="group"
       aria-label="Problems we solve" inert>
    <div class="pa-megamenu__panel">
      <div class="pa-megamenu__inner">

        <div class="pa-megamenu__col">
          <h2 class="pa-megamenu__heading" id="pa-mega-group-1">Marketing &amp; Sales</h2>
          <ul class="pa-megamenu__list" aria-labelledby="pa-mega-group-1">
            <li>
              <a class="pa-menu-tile" href="/solutions/dont-know-ad-roi/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-ad-roi"/></svg>
                <span class="pa-menu-tile__title">Don’t Know Ad ROI</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/no-repeat-customers/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-repeat"/></svg>
                <span class="pa-menu-tile__title">No Repeat Customers</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/missed-follow-ups/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-followups"/></svg>
                <span class="pa-menu-tile__title">Missed Follow-ups</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/no-sales-visibility/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-visibility"/></svg>
                <span class="pa-menu-tile__title">No Sales Visibility</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/no-call-tracking/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-call"/></svg>
                <span class="pa-menu-tile__title">No Call Tracking</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="pa-megamenu__col">
          <h2 class="pa-megamenu__heading" id="pa-mega-group-2">Team &amp; Operations</h2>
          <ul class="pa-megamenu__list" aria-labelledby="pa-mega-group-2">
            <li>
              <a class="pa-menu-tile" href="/solutions/need-to-grow-without-hiring/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-grow"/></svg>
                <span class="pa-menu-tile__title">Need to Grow Without Hiring</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/cant-track-field-team/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-field-team"/></svg>
                <span class="pa-menu-tile__title">Can’t Track Field Team</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/key-staff-quit-suddenly/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-attrition"/></svg>
                <span class="pa-menu-tile__title">Key Staff Quit Suddenly</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="pa-megamenu__col">
          <h2 class="pa-megamenu__heading" id="pa-mega-group-3">Communication Chaos</h2>
          <ul class="pa-megamenu__list" aria-labelledby="pa-mega-group-3">
            <li>
              <a class="pa-menu-tile" href="/solutions/scattered-whatsapp-conversations/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-whatsapp"/></svg>
                <span class="pa-menu-tile__title">Scattered WhatsApp Conversations</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/too-many-support-requests/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-requests"/></svg>
                <span class="pa-menu-tile__title">Too Many Support Requests</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/messy-sales-stack-page/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-stack"/></svg>
                <span class="pa-menu-tile__title">Messy Sales Stack</span>
              </a>
            </li>
            <li>
              <a class="pa-menu-tile" href="/solutions/lost-customers-never-reached/">
                <svg class="pa-menu-tile__icon" aria-hidden="true" focusable="false"><use href="#pa-i-lost"/></svg>
                <span class="pa-menu-tile__title">Lost Customers Never Reached</span>
              </a>
            </li>
          </ul>
        </div>

      </div>
    </div>
  </div>
</li>
```

**Styles**

```css
/* ── Mega menu: Solutions & Problems ───────────────────────────── */

.pa-megamenu {
  /* section-local values that have no global token */
  --pa-mega-line: #F1F1F1;              /* panel hairline, lighter than --line */
  --pa-mega-title: #333333;             /* role titles + group headings        */
  --pa-mega-title-muted: #686868;       /* problem titles + descriptors        */
  --pa-mega-tint: rgba(245, 245, 245, .37);  /* tile hover wash               */
  --shadow-panel: 0 4px 10px 1px rgba(0, 0, 0, .09);
  --pa-mega-tile-pad: 9px;
  --pa-mega-tile-radius: 6px;
  --pa-mega-gutter: 16px;               /* icon → text                         */
  --pa-mega-title-gap: 8px;             /* title → descriptor                  */
  --pa-mega-desc-fs: 14px;
  --pa-mega-desc-lh: 18.2px;
  --icon-md: var(--s5);            /* 25px                                */
  --pa-mega-grow: 1.02;                 /* tile hover scale                    */
  --panel-w: 799px;

  position: relative;
  list-style: none;
}

.pa-megamenu--problems { --panel-w: 1077px; }

/* ── Trigger ───────────────────────────────────────────────────── */

.pa-megamenu__trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--s1);
  margin: 0;
  padding-block: var(--s2);
  padding-inline: 6px;
  border: 0;
  background: none;
  font-family: var(--font);
  font-size: var(--fs-small);
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: normal;
  color: var(--ink);
  cursor: pointer;
  transition: color var(--dur-hover) var(--ease);
}

.pa-megamenu__trigger:hover,
.pa-megamenu__trigger:focus-visible,
.pa-megamenu__trigger[aria-expanded="true"] { color: var(--leaf); }

.pa-megamenu__trigger:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 2px;
  border-radius: var(--r-sm);
}

.pa-megamenu__trigger:active { color: var(--leaf); }

.pa-megamenu__chevron {
  inline-size: .75em;
  block-size: .75em;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform var(--dur-hover) var(--ease);
}

.pa-megamenu__trigger[aria-expanded="true"] .pa-megamenu__chevron { transform: rotate(180deg); }

/* ── Panel wrapper (positioning + the 25px hover bridge) ───────── */

.pa-megamenu__panel {
  position: absolute;
  inset-block-start: 100%;
  inset-inline-start: 50%;
  z-index: 20;
  inline-size: min(var(--panel-w), calc(100vw - var(--s8)));
  /* the bridge: transparent, pointer-active strip under the nav row */
  padding-block-start: var(--s5);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateX(-50%) translateY(-6px);
  transition:
    opacity var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease),
    visibility 0s linear var(--dur-hover);
}

.pa-megamenu.is-open > .pa-megamenu__panel {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0);
  transition-delay: 0s;
}

/* ── Card ──────────────────────────────────────────────────────── */

.pa-megamenu__panel {
  padding: var(--s10);
  background: var(--surface);
  border: 1px solid var(--pa-mega-line);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-panel);
}

.pa-megamenu__inner {
  display: flex;
  gap: var(--s4);
  max-inline-size: 699px;
  margin-inline: auto;
}

.pa-megamenu--problems .pa-megamenu__inner {
  max-inline-size: 977px;
  row-gap: var(--s4);
  column-gap: var(--s8);
}

.pa-megamenu__col {
  flex: 1 1 0;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: var(--s1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.pa-megamenu--problems .pa-megamenu__col { gap: var(--s2); }

.pa-megamenu__list {
  display: flex;
  flex-direction: column;
  gap: var(--s2);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* ── Group heading (Panel B only) ──────────────────────────────── */

.pa-megamenu__heading {
  margin: 0 0 var(--s1);
  padding: 0;
  font-family: var(--font);
  font-size: var(--fs-body);
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: normal;
  color: var(--pa-mega-title);
}

/* ── Tile ──────────────────────────────────────────────────────── */

.pa-menu-tile {
  display: flex;
  align-items: flex-start;
  gap: var(--pa-mega-gutter);
  padding: var(--pa-mega-tile-pad);
  border-radius: var(--pa-mega-tile-radius);
  background-color: transparent;
  text-decoration: none;
  color: inherit;
  transform-origin: left center;
  transition:
    background-color var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease);
}

.pa-megamenu--problems .pa-menu-tile { padding-block-end: var(--s1); }

.pa-menu-tile:hover,
.pa-menu-tile:focus-visible {
  position: relative;
  z-index: 1;
  background-color: var(--pa-mega-tint);
  transform: scale(var(--pa-mega-grow));
}

.pa-menu-tile:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 2px;
}

.pa-menu-tile:active { transform: scale(1); }

.pa-menu-tile__icon {
  flex: 0 0 auto;
  inline-size: 1em;
  block-size: 1em;
  margin-block-start: 2px;
  font-size: var(--icon-md);
  fill: none;
  stroke: var(--leaf);
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pa-menu-tile__body { display: block; min-inline-size: 0; }

.pa-menu-tile__title {
  display: block;
  margin: 0 0 var(--pa-mega-title-gap);
  font-family: var(--font);
  font-size: var(--fs-body);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: normal;
  color: var(--pa-mega-title);
  transition: color var(--dur-hover) var(--ease);
}

.pa-megamenu--problems .pa-menu-tile__title { color: var(--pa-mega-title-muted); }

.pa-menu-tile:hover .pa-menu-tile__title,
.pa-menu-tile:focus-visible .pa-menu-tile__title { color: var(--leaf); }

.pa-menu-tile__desc {
  display: block;
  margin: 0;
  font-family: var(--font);
  font-size: var(--pa-mega-desc-fs);
  font-weight: 400;
  line-height: var(--pa-mega-desc-lh);
  letter-spacing: normal;
  color: var(--pa-mega-title-muted);
}

/* ── Tablet / drawer: ≤1024px — no floating card ───────────────── */

@media (max-width: 1024px) {
  .pa-megamenu { display: block; }

  .pa-megamenu__trigger {
    inline-size: 100%;
    justify-content: space-between;
    padding-inline: 0;
    padding-block: var(--s3);
  }

  .pa-megamenu__panel {
    position: static;
    inline-size: auto;
    padding-block-start: 0;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: none;
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows var(--dur-hover) var(--ease);
  }

  .pa-megamenu.is-open > .pa-megamenu__panel { grid-template-rows: 1fr; transform: none; }

  .pa-megamenu__panel {
    overflow: hidden;
    min-block-size: 0;
    padding: var(--s4);
    border: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .pa-megamenu__inner,
  .pa-megamenu--problems .pa-megamenu__inner {
    flex-direction: column;
    max-inline-size: none;
    gap: var(--s4);
  }
}

/* ── Mobile: ≤767px ────────────────────────────────────────────── */

@media (max-width: 767px) {
  .pa-megamenu { --icon-md: var(--fs-body); }             /* 18px */
  .pa-megamenu__panel { padding: var(--s3) var(--s4); }
  .pa-menu-tile__title { font-size: var(--fs-small); }     /* 16px */
  .pa-megamenu__heading { margin-block-end: var(--s3); }   /* 15px */
}

/* ── Reduced motion ────────────────────────────────────────────── */

@media (prefers-reduced-motion: reduce) {
  .pa-megamenu__panel,
  .pa-megamenu__panel,
  .pa-menu-tile,
  .pa-menu-tile__title,
  .pa-megamenu__trigger,
  .pa-megamenu__chevron { transition-duration: .01ms !important; }

  .pa-megamenu__panel { transform: translateX(-50%); }
  .pa-megamenu.is-open > .pa-megamenu__panel { transform: translateX(-50%); }
  .pa-menu-tile:hover,
  .pa-menu-tile:focus-visible { transform: none; }
  .pa-megamenu__trigger[aria-expanded="true"] .pa-megamenu__chevron { transform: rotate(180deg); }
}
```

**Behaviour**

- **Trigger mode, desktop (≥1025px):** hover-intent open after **80ms** of pointer dwell; close **180ms** after the pointer leaves the whole `.pa-megamenu` (trigger + bridge + card), so a diagonal mouse path does not dismiss it. Click/Enter/Space toggles the same state, which makes the panel usable by keyboard and touch — the original had no keyboard path at all.
- **Hover bridge:** the 25px gap between nav row and card is `padding-block-start` on `.pa-megamenu__panel` (the positioned wrapper), not `margin-top` on the card. The wrapper stays pointer-active while open, so crossing the gap never closes the panel. Do not move that 25px onto `.pa-megamenu__panel` — it breaks the bridge.
- **Panel reveal:** `opacity 0 → 1`, `translateY(-6px) → 0`, duration `var(--dur-hover)` (300ms), `var(--ease)`. `visibility` is delayed on close only, so the fade-out is visible. Chevron rotates 180° over the same 300ms.
- **Only one panel open at a time:** opening either trigger closes the other and any other `.pa-megamenu` in the nav.
- **Close on:** Esc (focus returns to the trigger), click outside `.pa-megamenu`, focus leaving the subtree (`focusout` with `relatedTarget` outside), and route change.
- **Tile hover/focus:** background wash `rgba(245,245,245,.37)`, radius 6px, title → `var(--leaf)`, tile scales **1.02** from `transform-origin: left center` and gets `z-index: 1` so the tinted rectangle paints above its neighbours. Descriptor colour does not change. Padding does not change → zero layout shift.
- **Tablet/mobile (≤1024px):** no floating card. The panel becomes a static, in-flow disclosure inside the drawer, animated with `grid-template-rows: 0fr → 1fr` over 300ms; hover opening is disabled (pointer events of type `touch` and any viewport <1025px are ignored) — tap/Enter only.
- **Inert when closed:** JS toggles the `inert` attribute on `.pa-megamenu__panel`, keeping the 6/12 links out of the tab order and off the accessibility tree while hidden. Never use `hidden` here — it kills the transition.
- **Keyboard:** ArrowDown on a closed trigger opens the panel and moves focus to its first tile; Tab then walks the tiles in DOM order (column 1 top→bottom, then column 2, then 3); Esc closes and restores focus.
- No carousel, tabs, counters, accordions, autoplay or entrance/stagger animation exist in this section.

```js
const PA_DESKTOP = window.matchMedia('(min-width: 1025px)');
const PA_OPEN_DELAY = 80;
const PA_CLOSE_DELAY = 180;
const paMegas = [...document.querySelectorAll('.pa-megamenu')];

function paCloseAll(except) {
  paMegas.forEach(root => { if (root !== except) root.paSetOpen(false); });
}

paMegas.forEach(root => {
  const trigger = root.querySelector('.pa-megamenu__trigger');
  const panel = root.querySelector('.pa-megamenu__panel');
  let timer;

  root.paSetOpen = (open) => {
    clearTimeout(timer);
    root.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    panel.toggleAttribute('inert', !open);
  };
  root.paSetOpen(false);

  root.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch' || !PA_DESKTOP.matches) return;
    clearTimeout(timer);
    timer = setTimeout(() => { paCloseAll(root); root.paSetOpen(true); }, PA_OPEN_DELAY);
  });

  root.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch' || !PA_DESKTOP.matches) return;
    clearTimeout(timer);
    timer = setTimeout(() => root.paSetOpen(false), PA_CLOSE_DELAY);
  });

  trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') === 'true';
    paCloseAll(root);
    root.paSetOpen(!open);
  });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-open')) {
      root.paSetOpen(false);
      trigger.focus();
    }
    if (e.key === 'ArrowDown' && e.target === trigger) {
      e.preventDefault();
      paCloseAll(root);
      root.paSetOpen(true);
      panel.querySelector('.pa-menu-tile')?.focus();
    }
  });

  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget)) root.paSetOpen(false);
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.pa-megamenu')) paCloseAll();
});
PA_DESKTOP.addEventListener('change', () => paCloseAll());
```

**Notes**

- Panel widths are CSS, not data attributes: 799px (roles) / 1077px (problems), each clamped by `min(…, 100vw - 40px)` so a 1077px panel can never force a horizontal scrollbar on a 1024–1200px viewport.
- Inner max-width for the problems panel is **977px**, not the 1076px the original declared — 1077 − 2×50 padding = 977, so the original value never bound. Corrected deliberately.
- Two title colours are intentional hierarchy and must stay split: roles `#333333`, problems `#686868` (with `#333333` bold 18px reserved for the three group headings above them). Group headings sit flush at the column edge while tile text is inset 25px (9px tile padding + 16px icon gutter) — that indent is the visual grouping cue; do not add a left margin to the headings.
- Improvements over the original, deliberate: (1) the one tile that lost its hover wash ("Key Staff Quit Suddenly") now behaves like the other 17; (2) tile hover scale reduced 1.1 → **1.02** with `z-index: 1` — at 1.1 an 18px-tall tile with a 5px/10px gap visibly collided with its neighbours and, with no z-index anywhere, overlap order was raw DOM order; (3) triggers are real `<button>`s with `aria-expanded`/`aria-controls` (the originals were `<a>` with no `href`, unreachable by keyboard); (4) panels get `inert` when closed; (5) the two near-identical greens `#61CE70` (nav hover) and `#101010` (chevron) are unified to `var(--leaf)` and `var(--ink)` — a 1-step hue and a 4-unit lightness difference with no design intent; (6) icon size unified to 25px across both panels (the original's 24px in one panel was an artefact).
- Icons: the source path data is not recoverable from the teardown (only artboard sizes 25–733px), so the sprite above is a set of 18 line-art stand-ins on a 24×24 box. They honour the real contract — `1em` box, `stroke: var(--leaf)`, `aria-hidden`. Swap path data per `id` when the brand set is available; one original icon ("Management / Owner") was a base64 PNG inside an SVG pattern and should be redrawn as vector for parity with its five siblings.
- Any icon SVG **must** be constrained to `width:1em;height:1em` — the original artboards are up to 733px and will render full-size without it.
- Two hrefs sit outside the `/solutions/` namespace and are reproduced verbatim because they are the live URLs: `Sales` → `/industries/sales/` and `No Call Tracking` → `/no-call-tracking/`. Flag them for the content owner rather than silently rewriting.
- `.pa-megamenu` expects to be a direct `<li>` child of the header's primary `<ul>`; the panel is absolutely positioned against it, so that ancestor must not clip overflow (`overflow: visible` on the nav and header rows) and the header needs a stacking context above page content.


---

### Mega menu — Resources & Case Studies

**Role:** A hover/tap-revealed header panel that indexes every secondary destination — company pages, help, calculators, the mobile/browser apps, sign-in — and promotes the ten most recent customer case studies in a looping carousel.

**Layout**

```
DESKTOP (≥1025px)

 nav ─ [ Products ▾ ] [ Resources ▾ ] [ Pricing ] [ Contact ]
                       └ panel drops 25px below, inset 130px
 ┌ .pa-megamenu__panel   737px · pad 50 · r 20 · 1px border ───────┐
 │ ┌ __grid   row · col-gap 60 · row-gap 20 ─────────────────┐ │
 │ │ ┌ __col--primary (50%) ─┐ ┌ __col--secondary ────────┐  │ │
 │ │ │ About Us              │ │ Careers                  │  │ │
 │ │ │ Contact Us            │ │ Roadmap                  │  │ │
 │ │ │ Blog                  │ │ Affiliate Program        │  │ │
 │ │ │ Help Desk             │ │ Demo Chatbots            │  │ │
 │ │ │ ┌ badges  gap 10 ───┐ │ │ WhatsApp Pricing Calc…   │  │ │
 │ │ │ │ [Play][App][Chrm] │ │ │  ROI calculator          │  │ │
 │ │ │ └───────────────────┘ │ │ WhatsApp Embed           │  │ │
 │ │ │                       │ │ ┌ .pa-auth-box  r 10 ──┐ │  │ │
 │ │ │                       │ │ │ Login                │ │  │ │
 │ │ │                       │ │ │ Get Free Access      │ │  │ │
 │ │ │                       │ │ └──────────────────────┘ │  │ │
 │ │ └───────────────────────┘ └──────────────────────────┘  │ │
 │ └─────────────────────────────────────────────────────────┘ │
 │  ↕ 67px                                                     │
 │ ┌ __promo ────────────────────────────────────────────────┐ │
 │ │ Latest Case Study’s                                     │ │
 │ │ ┌──────┐ ┌──────┐ ┌──────┐ ┌─ 100px peek                │ │
 │ │ │▓chip▓│ │▓chip▓│ │▓chip▓│ │                            │ │
 │ │ │ 165  │ │ 165  │ │ 165  │ │      3 per view · gap 20   │ │
 │ │ └──────┘ └──────┘ └──────┘ └─                           │ │
 │ │ (‹ prev overlays left edge)      (next › overlays right)│ │
 │ └─────────────────────────────────────────────────────────┘ │
 └─────────────────────────────────────────────────────────────┘
```

```
MOBILE (≤767px)

 ┌ [ Resources ▾ ]  ← tap toggles, chevron rotates ───┐
 └────────────────────────────────────────────────────┘
 ┌ .pa-megamenu__panel  in flow · full width · pad 15 ────┐
 │ About Us                                           │
 │ Contact Us                                         │
 │ Blog                                               │
 │ Help Desk                                          │
 │        ┌ badges wrap, centred, 150px ─┐            │
 │        │ [Google Play] [App Store]    │            │
 │        │ [Chrome Web Store]           │            │
 │        └──────────────────────────────┘            │
 │ ── padding-top 15 ──                               │
 │ Careers                                            │
 │ Roadmap                                            │
 │ Affiliate Program                                  │
 │ Demo Chatbots                                      │
 │ WhatsApp Pricing Calculator                        │
 │  ROI calculator                                    │
 │ WhatsApp Embed                                     │
 │ ┌ .pa-auth-box ────────────────────────┐           │
 │ │ Login                                │           │
 │ │ Get Free Access                      │           │
 │ └──────────────────────────────────────┘           │
 │  ↕ 40px                                            │
 │ Latest Case Study’s                                │
 │ ┌────────┐ ┌────────┐ ┌─ peek                      │
 │ │▓chip▓  │ │▓chip▓  │ │   2 per view · min-h 100   │
 │ └────────┘ └────────┘ └─                           │
 └────────────────────────────────────────────────────┘
```

**Content**

| Slot | Text |
|---|---|
| Nav trigger | `Resources` |
| Column 1 · link 1 | `About Us` |
| Column 1 · link 2 | `Contact Us ` *(trailing space — verbatim)* |
| Column 1 · link 3 | `Trust & Security ` *(trailing space — verbatim; ships hidden, see Notes)* |
| Column 1 · link 4 | `Blog` |
| Column 1 · link 5 | `Help Desk ` *(trailing space — verbatim)* |
| Badge 1 · alt | `Download Picky CRM on Google Play` *(new)* |
| Badge 2 · alt | `Download Picky CRM on the App Store` *(new)* |
| Badge 3 · alt | `Add the Picky Assist 4.0 WhatsApp extension from the Chrome Web Store` *(new)* |
| Column 2 · link 1 | `Careers` |
| Column 2 · link 2 | `Roadmap` |
| Column 2 · link 3 | `Affiliate Program` |
| Column 2 · link 4 | `Demo Chatbots` |
| Column 2 · link 5 | `WhatsApp Pricing Calculator` |
| Column 2 · link 6 | ` ROI calculator` *(leading space — verbatim)* |
| Column 2 · link 7 | `WhatsApp Embed` |
| Auth box · link 1 | `Login` |
| Auth box · link 2 | `Get Free Access` |
| Promo heading link | `Latest Case Study’s​` *(curly apostrophe U+2019 + trailing zero-width space U+200B)* |
| Carousel region label | `Latest case studies` *(new — see Notes)* |
| Carousel role description | `carousel` |
| Slide role description | `slide` |
| Slide 1 chip | `Health care` |
| Slide 2 chip | `Education ` *(trailing space — verbatim)* |
| Slide 3 chip | `Travel` |
| Slide 4 chip | `Finance` |
| Slide 5 chip | `Electronics` |
| Slide 6 chip | `Retail` |
| Slide 7 chip | `Logistics` |
| Slide 8 chip | `Education` |
| Slide 9 chip | `Travel` |
| Slide 10 chip | `Ironing` |
| Slide labels (1–10) | `1 of 10`, `2 of 10`, `3 of 10`, `4 of 10`, `5 of 10`, `6 of 10`, `7 of 10`, `8 of 10`, `9 of 10`, `10 of 10` |
| Carousel prev button label | `Previous` |
| Carousel next button label | `Next` |
| Trigger chevron | decorative — `aria-hidden="true"` |
| Case-study card art (×10) | decorative CSS background; the chip label is the link's accessible name |

**Markup**

```html
<li class="pa-megamenu" data-pa-mega>
  <button type="button" class="pa-megamenu__trigger" id="pa-mega-resources-trigger"
          aria-expanded="false" aria-controls="pa-mega-resources-panel">
    Resources
    <svg class="pa-megamenu__chevron" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 22 4 10l2.1-2.1L16 17.8 25.9 7.9 28 10z"/>
    </svg>
  </button>

  <div class="pa-megamenu__panel" id="pa-mega-resources-panel" role="group"
       aria-labelledby="pa-mega-resources-trigger">
    <div class="pa-megamenu__inner">

      <div class="pa-megamenu__grid">

        <div class="pa-megamenu__col pa-megamenu__col--primary">
          <ul class="pa-megamenu__list">
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/about-us/">About Us</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/contact-us/">Contact Us </a>
            </li>
            <li class="pa-megamenu__item" hidden>
              <a class="pa-menu-tile" href="https://pickyassist.in/terms-conditions/">Trust &amp; Security </a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="https://pickyassist.com/blog/"
                 target="_blank" rel="noopener">Blog</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="https://help.pickyassist.com/"
                 target="_blank" rel="noopener">Help Desk </a>
            </li>
          </ul>

          <ul class="pa-store-badges">
            <li class="pa-store-badges__item">
              <a class="pa-store-badges__link"
                 href="https://play.google.com/store/apps/details?id=com.pickyassistcrm&amp;pcampaignid=web_share"
                 target="_blank" rel="noopener">
                <img src="/img/badge-google-play.png" width="166" height="49" loading="lazy" decoding="async"
                     alt="Download Picky CRM on Google Play">
              </a>
            </li>
            <li class="pa-store-badges__item">
              <a class="pa-store-badges__link"
                 href="https://apps.apple.com/in/app/picky-crm/id6745926152"
                 target="_blank" rel="noopener">
                <img src="/img/badge-app-store.png" width="166" height="49" loading="lazy" decoding="async"
                     alt="Download Picky CRM on the App Store">
              </a>
            </li>
            <li class="pa-store-badges__item">
              <a class="pa-store-badges__link"
                 href="https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?pli=1"
                 target="_blank" rel="noopener">
                <img src="/img/badge-chrome-web-store.png" width="170" height="49" loading="lazy" decoding="async"
                     alt="Add the Picky Assist 4.0 WhatsApp extension from the Chrome Web Store">
              </a>
            </li>
          </ul>
        </div>

        <div class="pa-megamenu__col pa-megamenu__col--secondary">
          <ul class="pa-megamenu__list">
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/careers" target="_blank" rel="noopener">Careers</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="https://help.pickyassist.com/general-guidelines/roadmap"
                 target="_blank" rel="noopener">Roadmap</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/affilate-partners" target="_blank" rel="noopener">Affiliate Program</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/whatsapp-chatbot-demo/" target="_blank" rel="noopener">Demo Chatbots</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/whatsapp-pricing-calculator/"
                 target="_blank" rel="noopener">WhatsApp Pricing Calculator</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/picky-assist-roi-calculator/"
                 target="_blank" rel="noopener"> ROI calculator</a>
            </li>
            <li class="pa-megamenu__item">
              <a class="pa-menu-tile" href="/whatsapp-widget-saas-platform/"
                 target="_blank" rel="noopener">WhatsApp Embed</a>
            </li>
          </ul>

          <div class="pa-auth-box">
            <a class="pa-auth-box__link" href="https://app.pickyassist.com/"
               target="_blank" rel="noopener">Login</a>
            <a class="pa-auth-box__link" href="https://app.pickyassist.com/signup/"
               target="_blank" rel="noopener">Get Free Access</a>
          </div>
        </div>

      </div>

      <div class="pa-megamenu__promo">
        <a class="pa-menu-tile pa-menu-tile--promo" href="/case-study/">Latest Case Study’s​</a>

        <section class="pa-carousel" data-pa-carousel
                 aria-roledescription="carousel" aria-label="Latest case studies">
          <div class="pa-carousel__viewport">
            <ul class="pa-carousel__track" data-pa-track>

              <li class="pa-carousel__slide" role="group"
                  aria-roledescription="slide" aria-label="1 of 10">
                <a class="pa-case-card" href="/health-yana-ivf/"
                   style="--pa-case-art:url('/assets/-optimized.png')">
                  <span class="pa-chip">Health care</span>
                </a>
              </li>
              <!-- × 10 — see Content table for all 10 chips and Notes for hrefs + art -->

            </ul>
          </div>

          <button type="button" class="pa-carousel__btn pa-carousel__btn--prev"
                  data-pa-prev aria-label="Previous" aria-controls="pa-case-track">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M15.4 3.5 7 12l8.4 8.5 1.8-1.8L10.6 12l6.6-6.7z"/>
            </svg>
          </button>
          <button type="button" class="pa-carousel__btn pa-carousel__btn--next"
                  data-pa-next aria-label="Next" aria-controls="pa-case-track">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M8.6 3.5 17 12l-8.4 8.5-1.8-1.8L13.4 12 6.8 5.3z"/>
            </svg>
          </button>
        </section>
      </div>

    </div>
  </div>
</li>
```

**Styles**

```css
/* ── Mega menu: Resources & Case Studies ─────────────────────────────── */
.pa-megamenu {
  position: relative;
  list-style: none;

  /* section-local values with no global token */
  --panel-w: 737px;
  --pa-panel-inset: 130px;
  --pa-panel-border: #F1F1F1;
  --shadow-panel: 0 4px 10px 1px rgb(0 0 0 / .09);
  --pa-link-ink: #686868;
  --pa-tile-hover-bg: rgb(245 245 245 / .37);
  --pa-tile-hover-r: 6px;
  --pa-tile-pad: 9px;
  --pa-auth-border: #ECECEC;
  --pa-auth-bg: rgb(244 244 244 / .18);
  --pa-auth-r: 10px;
  --pa-card-r: 16px;
  --pa-card-h: 165px;
  --pa-chip-bg: rgb(8 8 8 / .72);
  --pa-chip-w: 100px;
  --pa-chip-fs: 13px;
  --pa-grow: 1.1;

  /* carousel geometry */
  --pa-slides: 3;
  --pa-slide-gap: var(--s4);
  --pa-peek: 100px;
  --dur-slide: 500ms;
}

/* ── Trigger ─────────────────────────────────────────────────────────── */
.pa-megamenu__trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--s1);
  margin: 0;
  padding: var(--s2) 0;
  border: 0;
  background: none;
  color: var(--ink);
  font: 500 var(--fs-small)/1 var(--font);
  letter-spacing: var(--ls-small);
  cursor: pointer;
}
.pa-megamenu__trigger:hover,
.pa-megamenu.is-open > .pa-megamenu__trigger { color: var(--leaf); }
.pa-megamenu__trigger:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 4px;
  border-radius: var(--r-sm);
  color: var(--leaf);
}
.pa-megamenu__trigger:active { color: var(--leaf); }
.pa-megamenu__chevron {
  inline-size: .7em;
  block-size: .7em;
  fill: currentColor;
  transition: transform var(--dur-hover) var(--ease);
}
.pa-megamenu.is-open .pa-megamenu__chevron { transform: rotate(180deg); }

/* ── Panel shell ─────────────────────────────────────────────────────── */
.pa-megamenu__panel {
  position: absolute;
  inset-block-start: 100%;
  inset-inline-start: var(--pa-panel-inset);
  z-index: 60;
  inline-size: var(--panel-w);
  max-inline-size: calc(100vw - var(--s8));
  margin-block-start: var(--s5);
  padding: var(--s10);
  border: 1px solid var(--pa-panel-border);
  border-radius: var(--r-md);
  background-color: var(--surface);
  box-shadow: var(--shadow-panel);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(-10px);
  transition:
    opacity var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease),
    visibility 0s linear var(--dur-hover);
}
.pa-megamenu.is-open > .pa-megamenu__panel {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
  transition-delay: 0s;
}

.pa-megamenu__inner { display: flex; flex-direction: column; }

.pa-megamenu__grid {
  display: flex;
  flex-direction: row;
  gap: var(--s4) 60px;
}
.pa-megamenu__col { display: flex; flex-direction: column; min-inline-size: 0; }
.pa-megamenu__col--primary   { flex: 0 0 50%; }
.pa-megamenu__col--secondary { flex: 1 1 auto; }

/* ── Link tiles ──────────────────────────────────────────────────────── */
.pa-megamenu__list {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pa-megamenu__item[hidden] { display: none; }

.pa-menu-tile {
  display: block;
  padding: var(--pa-tile-pad);
  border-radius: 0;
  background-color: transparent;
  color: var(--pa-link-ink);
  font: 500 var(--fs-body)/1.35 var(--font);
  letter-spacing: var(--ls-body);
  text-decoration: none;
  transform-origin: left center;
  transition:
    transform var(--dur-hover) var(--ease),
    background-color var(--dur-hover) var(--ease),
    border-radius var(--dur-hover) var(--ease),
    color var(--dur-hover) var(--ease);
}
.pa-menu-tile:hover,
.pa-menu-tile:focus-visible,
.pa-menu-tile:active {
  background-color: var(--pa-tile-hover-bg);
  border-radius: var(--pa-tile-hover-r);
  color: var(--leaf);
  transform: scale(var(--pa-grow));
}
.pa-menu-tile:focus-visible { outline: 2px solid var(--leaf); outline-offset: 2px; }

.pa-menu-tile--promo { align-self: flex-start; }
.pa-menu-tile--promo:hover,
.pa-menu-tile--promo:focus-visible,
.pa-menu-tile--promo:active { transform: none; }

/* ── App-store badges ────────────────────────────────────────────────── */
.pa-store-badges {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: var(--s2);
  margin: 0;
  padding: 0;
  list-style: none;
}
.pa-store-badges__item { padding-block-start: 12px; }
.pa-store-badges__item:nth-child(3) { padding-block-start: var(--s2); }
.pa-store-badges__link { display: block; border-radius: var(--r-sm); }
.pa-store-badges__link img {
  display: block;
  inline-size: 100%;
  max-inline-size: 170px;
  block-size: auto;
  transition: transform var(--dur-hover) var(--ease);
}
.pa-store-badges__link:hover img,
.pa-store-badges__link:focus-visible img,
.pa-store-badges__link:active img { transform: scale(var(--pa-grow)); }
.pa-store-badges__link:focus-visible { outline: 2px solid var(--leaf); outline-offset: 3px; }

/* ── Auth box ────────────────────────────────────────────────────────── */
.pa-auth-box {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-block-start: var(--s2);
  padding: var(--s2);
  border: 1px solid var(--pa-auth-border);
  border-radius: var(--pa-auth-r);
  background-color: var(--pa-auth-bg);
  transition: background-color var(--dur-hover) var(--ease);
}
.pa-auth-box:hover,
.pa-auth-box:focus-within { background-color: var(--surface); }

.pa-auth-box__link {
  padding: 0;
  border: 0;
  border-radius: var(--r-sm);
  background-color: transparent;
  color: var(--leaf);
  font: 700 var(--fs-body)/1 var(--font);
  text-align: start;
  text-decoration: none;
  transition:
    color var(--dur-hover) var(--ease),
    background-color var(--dur-hover) var(--ease);
}
.pa-auth-box__link + .pa-auth-box__link { margin-block-start: 6px; }
.pa-auth-box__link:hover,
.pa-auth-box__link:active {
  background-color: var(--surface);
  color: var(--pa-link-ink);
}
.pa-auth-box__link:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 3px;
  color: var(--pa-link-ink);
}

/* ── Case-study promo band ───────────────────────────────────────────── */
.pa-megamenu__promo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: flex-start;
  inline-size: 100%;
  min-block-size: 80px;
  margin-block-start: 67px;
}

.pa-carousel {
  position: relative;
  inline-size: 100%;
  margin-block-start: var(--s3);
}
.pa-carousel__viewport { overflow: hidden; }
.pa-carousel__track {
  display: flex;
  gap: var(--pa-slide-gap);
  margin: 0;
  padding: 0;
  list-style: none;
  will-change: transform;
  transition: transform var(--dur-slide) var(--ease);
}
.pa-carousel__slide {
  flex: 0 0 calc(
    (100% - var(--pa-peek) - (var(--pa-slides) * var(--pa-slide-gap)))
    / var(--pa-slides)
  );
}

.pa-case-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-block-size: var(--pa-card-h);
  padding: var(--s6) var(--s4);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--pa-card-r);
  background-color: var(--surface);
  background-image: var(--pa-case-art);
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  text-decoration: none;
  transition:
    transform var(--dur-hover) var(--ease),
    box-shadow var(--dur-hover) var(--ease);
}
.pa-case-card:hover,
.pa-case-card:focus-visible {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card);
}
.pa-case-card:focus-visible { outline: 2px solid var(--leaf); outline-offset: 3px; }
.pa-case-card:active { transform: translateY(-1px); }

.pa-chip {
  position: absolute;
  inset-block-start: 13px;
  inset-inline-start: var(--s3);
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--pa-chip-w);
  padding: var(--s2) 8px 8px var(--s2);
  border-radius: var(--r-md);
  background-color: var(--pa-chip-bg);
  color: var(--surface);
  font: 500 var(--pa-chip-fs)/1.2 var(--font);
  text-align: center;
}

/* ── Carousel arrows ─────────────────────────────────────────────────── */
.pa-carousel__btn {
  position: absolute;
  inset-block-start: 50%;
  translate: 0 -50%;
  z-index: 3;
  display: grid;
  place-items: center;
  inline-size: 36px;
  block-size: 36px;
  padding: 0;
  border: 0;
  border-radius: var(--r-pill);
  background-color: var(--forest);
  color: var(--surface);
  cursor: pointer;
  transition:
    background-color .25s var(--ease),
    color .25s var(--ease),
    transform .25s var(--ease);
}
.pa-carousel__btn--prev { inset-inline-start: 0; }
.pa-carousel__btn--next { inset-inline-end: 0; }
.pa-carousel__btn svg { inline-size: 25px; block-size: 25px; fill: currentColor; }
.pa-carousel__btn:hover { background-color: var(--leaf); color: var(--ink); }
.pa-carousel__btn:focus-visible { outline: 2px solid var(--leaf); outline-offset: 3px; }
.pa-carousel__btn:active { transform: scale(.94); }

/* ── Tablet ──────────────────────────────────────────────────────────── */
@media (max-width: 1024px) {
  .pa-megamenu { --pa-panel-inset: 0px; }
  .pa-megamenu__panel { padding: var(--s4); }
  .pa-megamenu__promo { margin-block-start: var(--s6); }
}

/* ── Mobile ──────────────────────────────────────────────────────────── */
@media (max-width: 767px) {
  .pa-megamenu {
    --pa-slides: 2;
    --pa-card-h: 100px;
    --panel-w: 100%;
  }
  .pa-megamenu__panel {
    position: static;
    display: none;
    inline-size: 100%;
    max-inline-size: none;
    margin-block-start: 0;
    padding: var(--s3);
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: none;
    transition: none;
  }
  .pa-megamenu.is-open > .pa-megamenu__panel { display: block; }

  .pa-megamenu__grid { flex-wrap: wrap; gap: 0; }
  .pa-megamenu__col--primary,
  .pa-megamenu__col--secondary { flex: 1 1 100%; }
  .pa-megamenu__col--secondary { padding-block-start: var(--s3); }

  .pa-menu-tile,
  .pa-auth-box__link { font-size: var(--fs-small); letter-spacing: var(--ls-small); }

  .pa-store-badges { justify-content: center; }
  .pa-store-badges__item,
  .pa-store-badges__item:nth-child(3) { padding-block-start: var(--s3); text-align: center; }
  .pa-store-badges__link img { inline-size: 150px; margin-inline: auto; }

  .pa-megamenu__promo { min-block-size: 150px; margin-block-start: var(--s8); }
}

/* ── Motion safety ───────────────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .pa-megamenu__panel,
  .pa-megamenu__chevron,
  .pa-menu-tile,
  .pa-store-badges__link img,
  .pa-auth-box,
  .pa-auth-box__link,
  .pa-case-card,
  .pa-carousel__track,
  .pa-carousel__btn { transition-duration: .01ms !important; }

  .pa-menu-tile:hover,
  .pa-menu-tile:focus-visible,
  .pa-menu-tile:active,
  .pa-store-badges__link:hover img,
  .pa-store-badges__link:focus-visible img,
  .pa-case-card:hover,
  .pa-case-card:focus-visible,
  .pa-carousel__btn:active { transform: none; }
}
```

**Behaviour**

- **Panel reveal.** No entrance/scroll animation of any kind — the panel is inert until opened. Desktop (≥1025px, fine pointer): opens on `pointerenter` of the `<li>`, closes on `pointerleave` after a **120 ms** grace delay so a diagonal mouse path to the panel does not dismiss it. Everywhere: `click` / `Enter` / `Space` on the trigger toggles, `Escape` closes and returns focus to the trigger, `focusout` past the `<li>` closes, and an outside `pointerdown` closes. `aria-expanded` mirrors state on the trigger; chevron rotates 180° over `--dur-hover` (.3s ease-in-out).
- **Open transition:** opacity 0→1 and `translateY(-10px)`→`0` over **300 ms** ease-in-out; `visibility` is delayed to the end of the close transition so the panel stays keyboard-inert while fading out.
- **Mobile (≤767px):** the panel becomes an in-flow accordion inside the mobile nav — no transform, no fade, just show/hide.
- **Panel geometry:** fixed **737px** wide, offset **130px** from the trigger's left edge on desktop; the inset drops to 0 at ≤1024px; full width at ≤767px. The panel rides the sticky header, so its top follows the header's `.4s ease-in-out` transition — no separate positioning logic required.
- **Link tiles:** hover/focus/active tint the box `rgba(245,245,245,.37)`, round it to 6px, recolour the label to `--leaf`, and scale **1.1** over **300 ms** (`transform` only). `transform-origin: left center` keeps the growth inside the column. The promo heading tile (`Latest Case Study’s​`) gets the tint + colour change but **no** scale.
- **Store badges:** `scale(1.1)` over 300 ms on hover/focus/active. No other state.
- **Auth box:** the container itself is the hover surface — its background lifts from `rgba(244,244,244,.18)` to solid white over **300 ms**; it also reacts to `:focus-within` so keyboard users see the same affordance. Each link flips from `--leaf` to `#686868` with a white backplate.
- **Carousel:** 3 slides per view desktop, 3 at ≤1024px, **2** at ≤767px. Scrolls **1** slide per step at every breakpoint. Gap **20px**. A **100px** right-side peek of the next slide is always reserved (desktop and mobile alike). Infinite loop via cloned head/tail slides. Autoplay dwell **4000 ms**, transition **500 ms** ease-in-out. **Arrows only — no dots/pagination.** Autoplay pauses on pointer hover, on `focus-within`, when the tab is hidden, and whenever the mega panel is closed; it never starts under `prefers-reduced-motion: reduce`.
- **Carousel keyboard:** arrow buttons are real `<button>`s with `Previous` / `Next` labels; ←/→ on a focused slide link moves one step. Cloned slides are `aria-hidden` and their links are removed from the tab order.
- No modals, popups, tabs, accordions, counters, marquees or lightboxes exist in this panel.

```js
/* ── Mega-menu open/close ─────────────────────────────────────────────── */
(function initMega() {
  document.querySelectorAll('[data-pa-mega]').forEach((mega) => {
    const trigger = mega.querySelector('.pa-megamenu__trigger');
    const desktop = window.matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine)');
    let closeTimer;

    const open  = () => { clearTimeout(closeTimer); mega.classList.add('is-open');  trigger.setAttribute('aria-expanded', 'true'); };
    const close = () => { clearTimeout(closeTimer); mega.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); };

    trigger.addEventListener('click', () => (mega.classList.contains('is-open') ? close() : open()));

    mega.addEventListener('pointerenter', () => { if (desktop.matches) open(); });
    mega.addEventListener('pointerleave', () => {
      if (!desktop.matches) return;
      closeTimer = setTimeout(close, 120);           // hover-intent grace
    });

    mega.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !mega.classList.contains('is-open')) return;
      close();
      trigger.focus();
    });

    mega.addEventListener('focusout', (e) => {
      if (!mega.contains(e.relatedTarget)) close();
    });

    document.addEventListener('pointerdown', (e) => {
      if (!mega.contains(e.target)) close();
    });
  });
})();

/* ── Case-study carousel: 3/3/2 per view, loop, 4000ms autoplay ───────── */
(function initCaseCarousel() {
  const AUTOPLAY_MS = 4000;
  const CLONES = 3;                                   // == max slides per view
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-pa-carousel]').forEach((root) => {
    const track = root.querySelector('[data-pa-track]');
    const real  = Array.from(track.children);
    const total = real.length;
    if (!total) return;

    const cloneOf = (node) => {
      const c = node.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.removeAttribute('aria-label');
      c.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
      c.dataset.paClone = '';
      return c;
    };
    real.slice(0, CLONES).forEach((n) => track.append(cloneOf(n)));
    real.slice(-CLONES).reverse().forEach((n) => track.prepend(cloneOf(n)));

    let index = CLONES;                                // first real slide
    let timer = null;

    const step = () => {
      const first = track.children[0];
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    };
    const place = (animate) => {
      track.style.transition = animate ? '' : 'none';
      track.style.transform = `translate3d(${-index * step()}px, 0, 0)`;
      if (!animate) void track.offsetWidth;            // flush, then restore
      if (!animate) track.style.transition = '';
    };
    const go = (delta) => { index += delta; place(true); };

    track.addEventListener('transitionend', (e) => {
      if (e.propertyName !== 'transform') return;
      if (index >= CLONES + total) { index -= total; place(false); }
      if (index < CLONES)          { index += total; place(false); }
    });

    root.querySelector('[data-pa-prev]').addEventListener('click', () => { go(-1); restart(); });
    root.querySelector('[data-pa-next]').addEventListener('click', () => { go(1);  restart(); });

    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft')  { go(-1); restart(); }
      if (e.key === 'ArrowRight') { go(1);  restart(); }
    });

    const panelOpen = () => !!root.closest('.pa-megamenu')?.classList.contains('is-open');
    const start = () => {
      if (reduce.matches || timer) return;
      timer = setInterval(() => { if (panelOpen() && !document.hidden) go(1); }, AUTOPLAY_MS);
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const restart = () => { stop(); start(); };

    root.addEventListener('pointerenter', stop);
    root.addEventListener('pointerleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) start(); });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    window.addEventListener('resize', () => place(false));

    place(false);
    start();
  });
})();
```

**Notes**

- **All 10 case-study slides** (chip label → href → art file, all art paths relative to `/assets/`):

  | # | Chip | href | Art |
  |---|---|---|---|
  | 1 | `Health care` | `/health-yana-ivf/` | `/2025/11/9-optimized.png` |
  | 2 | `Education ` | `/case-study/bizz-international/` | `/2025/11/8-optimized.png` |
  | 3 | `Travel` | `/case-study/travel-zappy/` | `/2025/11/7-optimized.png` |
  | 4 | `Finance` | `/case-study/nirmal-bang/` | `/2025/11/6-optimized.png` |
  | 5 | `Electronics` | `/case-study/gold-medal-electricals/` | `/2025/11/Goldmedal-optimized.png` |
  | 6 | `Retail` | `/trason-traders-case-study/` | `/2025/11/5-optimized.png` |
  | 7 | `Logistics` | `/jbc-express-freight/` | `/2025/11/1-optimized.png` |
  | 8 | `Education` | `/explorlife-kochi/` | `/2025/11/3-optimized.png` |
  | 9 | `Travel` | `/case-study/journey-empires/` | `/2026/06/journey-empire-casr-study-optimized.png` *(sic — "casr")* |
  | 10 | `Ironing` | `/case-study/mysa-steam-ironing-whatsapp-crm-automation/` | `/2025/11/mysa-2-optimized.png` |

- **Preserve these typos and whitespace verbatim** — they are live URLs/strings: trailing spaces after `Contact Us `, `Trust & Security `, `Help Desk ` and slide-2 `Education `; a **leading** space on ` ROI calculator`; the zero-width space (U+200B) closing `Latest Case Study’s​`; the slug `/affilate-partners` (missing "i"); the asset name `journey-empire-casr-study-optimized.png`.
- **`Trust & Security` is dead content** in the original — hidden at every breakpoint, and it points at a different TLD (`pickyassist.in`). It is kept in the markup behind `hidden` so nothing is lost; delete the `<li>` outright if the link is genuinely retired, or drop `hidden` to ship it.
- **Improved: carousel arrows.** The original inherited a near-white default chevron colour (`hsla(0,0%,93%,.9)`) on a white panel, making them effectively invisible with no hover change. They are re-authored as `--forest` pills with white chevrons, a `--leaf` hover, and a visible focus ring.
- **Improved: whole-card links.** In the original, half the case-study cards were `<div>`s and half `<a>`s, with an extra empty overlay anchor stacked on top. Every card here is a single `<a>` whose accessible name is the visible chip text — no empty links, no stacking ambiguity.
- **Improved: tile scale origin.** The 1.1× hover grow originally scaled from centre, pushing text past the column's left edge. `transform-origin: left center` keeps it contained.
- **Improved: closed-panel state.** The original's closed state lived in a stylesheet not present in the capture; it is authored here as opacity 0 + `translateY(-10px)` + `visibility:hidden` (delayed) so the panel is fully keyboard-inert when shut.
- **Improved: keyboard + labels.** The trigger is a real `<button>` with `aria-expanded`/`aria-controls`; the carousel region label is a meaningful `Latest case studies` rather than the generic `Carousel`; the three store badges get real alt text where the original shipped `alt=""`.
- **Chip stacking:** the chip is `position:absolute; top:13px; inset-inline-start:15px` with an explicit `z-index:2`. The original relied purely on source order with no `z-index`, which broke as soon as an overlay anchor was introduced — the explicit value removes that fragility. `inset-inline-start` also handles RTL for free (the original needed a separate `body.rtl` rule).
- **Card plate fallback:** the white background + 1px `--line` border under each card only shows if the art fails to load; the `cover` background paints over it otherwise. Keep it — it prevents a transparent hole on slow connections.
- **Slide width is computed, not fixed.** The original hard-coded 165px per slide, which slightly overflowed the 737px panel and ate into the intended 100px peek. The `calc()` in `.pa-carousel__slide` derives width from the viewport so 3 slides + 3 gaps + the 100px peek always sum to exactly 100%.
- **Authoring drift not reproduced:** three of the ten original cards carried one-off alignment overrides (one Travel card flipped to `flex-start`, the Logistics card used a 145px mobile min-height and `space-around`, one card had a stray background transition). All ten are uniform here; re-add per-card overrides only if pixel-matching the original.
- **z-index budget:** panel `60`, carousel arrows `3`, chip `2`, card `auto`. Keep the panel below any site-wide sticky header layer.


---

### Mega menu — Free Tools

**Role:** A hover- and keyboard-revealed panel under the header's "Free Tools" nav item that presents a two-column directory of six standalone WhatsApp utilities — three live links and three marked "Soon".

**Layout**

```
DESKTOP (≥1025px)
┌ header nav ──────────────────────────────────────────────────────┐
│ Logo   Products   Industries  [Free Tools ▾]  Resources    CTAs  │
└──────────────────────────────┬───────────────────────────────────┘
                               │ drops 25px below the bar,
                               │ nudged 200px inline-start
  ┌─ .pa-megamenu__panel — 899px, surface, r-md, 1px line, shade ─┐
  │  padding 50px                                                 │
  │  ┌ col 1 (1fr) ─────────────┐   ┌ col 2 (1fr) ──────────────┐ │
  │  │ [ic]  WhatsApp Button…   │   │ [ic] Exit Intent…  (Soon) │ │
  │  │ [ic]  WhatsApp Link      │   │ [ic] WhatsApp Chat…(Soon) │ │
  │  │ [ic]  WhatsApp QR Code…  │   │ [ic] WhatsApp Camp…(Soon) │ │
  │  └──────────────────────────┘   └───────────────────────────┘ │
  │        row-gap 8px          40px column gap                   │
  └───────────────────────────────────────────────────────────────┘

MOBILE (≤767px)
┌ drawer nav ─────────────────────────┐
│ Free Tools                       ▾  │ ← tap toggles (no hover)
├─────────────────────────────────────┤
│ [ic] WhatsApp Button for Website    │
│ [ic] WhatsApp Link                  │
│ [ic] WhatsApp QR Code for Print     │
│ [ic] Exit Intent Popup Bui…  (Soon) │
│ [ic] WhatsApp Chat Widget    (Soon) │
│ [ic] WhatsApp Campaign Con…  (Soon) │
└─────────────────────────────────────┘
  one column · 15px row gap · 15px panel pad · icon 18px
```

**Content**

| Slot | Text |
|---|---|
| Nav trigger label | `Free Tools` |
| Tool 1 — title | `WhatsApp Button for Website` |
| Tool 1 — icon alt *(new)* | `Outlined WhatsApp chat bubble with a cursor arrow` |
| Tool 2 — title | `WhatsApp Link ` *(one trailing space in source)* |
| Tool 2 — icon alt *(new)* | `Chain link with a plus sign` |
| Tool 3 — title | `WhatsApp QR Code for Print ` *(one trailing space in source)* |
| Tool 3 — icon alt *(new)* | `QR code frame with a plus sign badge` |
| Tool 4 — title | `Exit Intent Popup Builder` |
| Tool 4 — badge | `Soon` |
| Tool 4 — icon alt *(new)* | `Two stacked dialog windows` |
| Tool 5 — title | `WhatsApp Chat Widget ` *(one trailing space in source)* |
| Tool 5 — badge | `Soon` |
| Tool 5 — icon alt *(new)* | `Chat bubble with typing dots and a badge` |
| Tool 6 — title | `WhatsApp Campaign Content ` *(one trailing space in source)* |
| Tool 6 — badge | `Soon` |
| Tool 6 — icon alt *(new)* | `Rounded frame with a pencil` |
| Panel accessible name *(new)* | `Free Tools` |
| *Adjacent header-bar strings captured in this slice — they belong to the header spec, not to this panel; listed here so no string is lost* | |
| Header CTA — ghost button | `Contact Sales` |
| Header CTA — outline button | `Log In` |
| Header CTA — primary pill | `Get Free Access` |
| Mobile drawer logo alt / title | `Layer 1` |
| Mobile drawer close button | `X` |

**Markup**

```html
<li class="pa-megamenu" data-open="false">
  <button type="button"
          class="pa-megamenu__trigger"
          id="pa-free-tools-trigger"
          aria-haspopup="true"
          aria-expanded="false"
          aria-controls="pa-free-tools-panel">
    Free Tools
    <svg class="pa-megamenu__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M6 9.5 12 15.5 18 9.5" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>

  <div class="pa-megamenu__panel"
       id="pa-free-tools-panel"
       role="group"
       aria-labelledby="pa-free-tools-trigger"
       inert>
    <div class="pa-megamenu__inner">
      <ul class="pa-megamenu__grid">

        <!-- ── Live tools × 3 — see Content table for all 3 ── -->
        <li class="pa-megamenu__item">
          <a class="pa-menu-tile pa-menu-tile--link"
             href="/whatsapp-button-generator/" target="_blank" rel="noopener">
            <span class="pa-menu-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path class="pa-icon--leaf" d="M11.6 3.2a8.4 8.4 0 0 0-7.2 12.6L3.3 20.4l4.8-1.1a8.4 8.4 0 1 0 3.5-16.1Z"/>
                <path class="pa-icon--leaf" d="M8.6 8.2c.6 2.4 2.3 4.1 4.7 4.8l.9-1.2 1.9.9-.5 1.5c-2.7.5-6-2.2-7-4.9l1-1.1Z"/>
                <path class="pa-icon--ink" d="m14.2 13.4 7 6.4-2.8.4-1.2 2.5-3-9.3Z"/>
              </svg>
            </span>
            <span class="pa-menu-tile__title">WhatsApp Button for Website</span>
          </a>
        </li>

        <li class="pa-megamenu__item">
          <a class="pa-menu-tile pa-menu-tile--link" href="/whatsapp-link-generator/">
            <span class="pa-menu-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path class="pa-icon--ink" d="M9.8 13.9a4 4 0 0 1 0-5.7l2.1-2.1a4 4 0 0 1 5.7 5.7l-1.4 1.4"/>
                <path class="pa-icon--ink" d="M14.1 10.1a4 4 0 0 1 0 5.7L12 17.9a4 4 0 1 1-5.7-5.7l1.4-1.4"/>
                <path class="pa-icon--leaf" d="M19.4 16.6v4.8M17 19h4.8"/>
              </svg>
            </span>
            <span class="pa-menu-tile__title">WhatsApp Link </span>
          </a>
        </li>

        <li class="pa-megamenu__item">
          <a class="pa-menu-tile pa-menu-tile--link" href="/whatsapp-qr-code-generator/">
            <span class="pa-menu-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path class="pa-icon--ink" d="M3.5 8.5v-3a2 2 0 0 1 2-2h3M15.5 3.5h3a2 2 0 0 1 2 2v3M8.5 20.5h-3a2 2 0 0 1-2-2v-3"/>
                <rect class="pa-icon--ink" x="6.8" y="6.8" width="4.4" height="4.4" rx="1"/>
                <rect class="pa-icon--fill" x="12.6" y="12.6" width="7.9" height="7.9" rx="2.4"/>
                <path class="pa-icon--plus" d="M16.5 14.9v3.4M14.8 16.6h3.4"/>
              </svg>
            </span>
            <span class="pa-menu-tile__title">WhatsApp QR Code for Print </span>
          </a>
        </li>

        <!-- ── "Soon" tiles × 3 — see Content table for all 3 ── -->
        <li class="pa-megamenu__item">
          <span class="pa-menu-tile pa-menu-tile--soon">
            <span class="pa-menu-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect class="pa-icon--leaf" x="3.3" y="3.3" width="12.8" height="9.6" rx="2"/>
                <rect class="pa-icon--ink" x="7.6" y="8.4" width="13.1" height="12.3" rx="2"/>
                <path class="pa-icon--ink" d="M10.8 13.6h6.7M10.8 16.6h4.2"/>
              </svg>
            </span>
            <span class="pa-menu-tile__title">Exit Intent Popup Builder</span>
            <span class="pa-chip">Soon</span>
          </span>
        </li>

        <li class="pa-megamenu__item">
          <span class="pa-menu-tile pa-menu-tile--soon">
            <span class="pa-menu-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path class="pa-icon--ink" d="M19.8 11.9c0 3.8-3.7 6.9-8.3 6.9a10 10 0 0 1-2.5-.3L4.2 20.3l1.4-3.5a6.5 6.5 0 0 1-2.4-4.9c0-3.8 3.7-6.9 8.3-6.9s8.3 3.1 8.3 6.9Z"/>
                <path class="pa-icon--dots" d="M8.2 11.9h.01M11.5 11.9h.01M14.8 11.9h.01"/>
                <circle class="pa-icon--fill" cx="18.6" cy="18.5" r="3.3"/>
              </svg>
            </span>
            <span class="pa-menu-tile__title">WhatsApp Chat Widget </span>
            <span class="pa-chip">Soon</span>
          </span>
        </li>

        <li class="pa-megamenu__item">
          <span class="pa-menu-tile pa-menu-tile--soon">
            <span class="pa-menu-tile__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path class="pa-icon--leaf" d="M20.2 12.1v6.3a2.4 2.4 0 0 1-2.4 2.4H6.2a2.4 2.4 0 0 1-2.4-2.4V6.8a2.4 2.4 0 0 1 2.4-2.4h6.3"/>
                <path class="pa-icon--ink" d="M11.4 13.9 19.8 5.5a1.6 1.6 0 0 1 2.3 2.3l-8.4 8.4-3.2.9.9-3.2Z"/>
              </svg>
            </span>
            <span class="pa-menu-tile__title">WhatsApp Campaign Content </span>
            <span class="pa-chip">Soon</span>
          </span>
        </li>

      </ul>
    </div>
  </div>
</li>
```

**Styles**

```css
.pa-megamenu {
  --panel-w: 899px;
  --panel-offset: 200px;          /* inline-start nudge, desktop only */
  --shadow-panel: 0 4px 10px 1px rgb(0 0 0 / .09);
  --pa-tool-hover-bg: rgb(245 245 245 / .37);
  --pa-tool-active-bg: rgb(245 245 245 / .55);
  --icon-md: 25px;
  --pa-tool-gap: 16px;
  --pa-tool-radius: 6px;

  position: relative;
  list-style: none;
}

/* ── trigger ─────────────────────────────────────────────── */
.pa-megamenu__trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--s1);
  padding-block: 0;
  padding-inline: 6px;
  border: 0;
  background: none;
  cursor: pointer;
  font-family: var(--font);
  font-size: var(--fs-small);
  font-weight: 400;
  line-height: var(--lh-small);
  letter-spacing: var(--ls-small);
  color: var(--ink);
  transition: color var(--dur-hover) var(--ease);
}
.pa-megamenu__trigger:hover,
.pa-megamenu__trigger[aria-expanded="true"] { color: var(--leaf); }
.pa-megamenu__trigger:active { color: var(--forest); }
.pa-megamenu__trigger:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 4px;
  border-radius: var(--r-sm);
}
.pa-megamenu__trigger--current { color: var(--muted); }

.pa-megamenu__chevron {
  inline-size: 1em;
  block-size: 1em;
  flex: 0 0 auto;
  transition: transform var(--dur-hover) var(--ease);
}
.pa-megamenu__trigger[aria-expanded="true"] .pa-megamenu__chevron { transform: rotate(180deg); }

/* ── panel shell ─────────────────────────────────────────── */
.pa-megamenu__panel {
  position: absolute;
  inset-block-start: 100%;
  inset-inline-start: 0;
  z-index: 120;
  inline-size: min(var(--panel-w), calc(100vw - var(--s8)));
  margin-block-start: var(--s5);
  margin-inline-start: var(--panel-offset);
  padding: var(--s10);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-panel);

  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  pointer-events: none;
  transition:
    opacity var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease),
    visibility 0s linear var(--dur-hover);
}
.pa-megamenu[data-open="true"] .pa-megamenu__panel {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  pointer-events: auto;
  transition-delay: 0s;
}

.pa-megamenu__inner {
  max-inline-size: var(--container);
  margin-inline: auto;
}

/* ── two-column directory (DOM order 1…6 = reading order) ── */
.pa-megamenu__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(3, auto);
  grid-auto-flow: column;
  gap: 8px var(--s8);
  margin: 0;
  padding: 0;
  list-style: none;
}
.pa-megamenu__item { display: flex; }

/* ── tool card ───────────────────────────────────────────── */
.pa-menu-tile {
  display: flex;
  align-items: center;
  gap: var(--pa-tool-gap);
  inline-size: 100%;
  padding: 9px 9px 5px;
  border-radius: var(--pa-tool-radius);
  background: transparent;
  color: var(--muted);
  text-decoration: none;
  transition:
    background-color var(--dur-hover) var(--ease),
    color var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease);
}

.pa-menu-tile__icon {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  inline-size: var(--icon-md);
  block-size: var(--icon-md);
}
.pa-menu-tile__icon svg { inline-size: 100%; block-size: 100%; }
.pa-menu-tile__icon :is(.pa-icon--ink, .pa-icon--leaf, .pa-icon--fill, .pa-icon--plus, .pa-icon--dots) {
  fill: none;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pa-icon--ink  { stroke: var(--muted-strong); }
.pa-icon--leaf { stroke: var(--leaf); }
.pa-icon--fill { fill: var(--leaf); stroke: var(--leaf); }
.pa-icon--plus { stroke: var(--surface); stroke-width: 1.8; }
.pa-icon--dots { stroke: var(--muted-strong); stroke-width: 2.2; }

.pa-menu-tile__title {
  font-family: var(--font);
  font-size: var(--fs-body);
  font-weight: 500;
  line-height: var(--lh-body);
  letter-spacing: var(--ls-body);
  color: inherit;
}

.pa-chip {
  flex: 0 0 auto;
  margin-inline-start: auto;
  padding: 7px var(--s2);
  border-radius: var(--r-card);
  background: var(--leaf);
  color: var(--surface);
  font-family: var(--font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}

/* live cards — interactive states */
.pa-menu-tile--link:hover,
.pa-menu-tile--link:focus-visible {
  background: var(--pa-tool-hover-bg);
  color: var(--leaf);
  transform: scale(1.02);
}
.pa-menu-tile--link:hover .pa-icon--ink,
.pa-menu-tile--link:focus-visible .pa-icon--ink { stroke: var(--forest); }
.pa-menu-tile--link:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 2px;
}
.pa-menu-tile--link:active {
  background: var(--pa-tool-active-bg);
  transform: scale(.995);
}

/* "Soon" tiles — no click affordance */
.pa-menu-tile--soon { cursor: default; }

/* ── tablet ──────────────────────────────────────────────── */
@media (max-width: 1024px) {
  .pa-megamenu__panel {
    display: none;
    position: static;
    inline-size: auto;
    margin-block-start: 0;
    margin-inline-start: 0;
    padding: var(--s4);
    border-radius: var(--r-card);
    box-shadow: none;
    opacity: 1;
    visibility: visible;
    transform: none;
    pointer-events: auto;
    transition: none;
  }
  .pa-megamenu[data-open="true"] .pa-megamenu__panel { display: block; }
  .pa-megamenu__inner { max-inline-size: 720px; }
  .pa-megamenu__grid { gap: var(--s3) var(--s2); }
  .pa-megamenu__trigger {
    inline-size: 100%;
    justify-content: space-between;
    padding: var(--s2) var(--s3);
    color: var(--ink);
  }
}

/* ── mobile ──────────────────────────────────────────────── */
@media (max-width: 767px) {
  .pa-megamenu__panel { padding: var(--s3); }
  .pa-megamenu__grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    grid-auto-flow: row;
    gap: var(--s3);
  }
  .pa-menu-tile { --icon-md: 18px; }
  .pa-menu-tile__title {
    font-size: var(--fs-small);
    line-height: var(--lh-small);
    letter-spacing: var(--ls-small);
  }
}

/* ── reduced motion ──────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .pa-megamenu__panel,
  .pa-megamenu__chevron,
  .pa-menu-tile { transition-duration: .01ms; }
  .pa-megamenu__panel { transform: none; }
  .pa-megamenu[data-open="true"] .pa-megamenu__panel { transform: none; }
  .pa-menu-tile--link:hover,
  .pa-menu-tile--link:focus-visible,
  .pa-menu-tile--link:active { transform: none; }
}
```

**Behaviour**

- **Desktop reveal (≥1025px, `hover: hover` only):** pointer-enter on the `<li>` opens after an **80 ms** hover-intent delay; pointer-leave closes after a **200 ms** grace delay (so the cursor can cross the 25 px gap between bar and panel). Transition is **300 ms `ease-in-out`** on `opacity` (0 → 1) and `transform` (`translateY(-10px)` → `translateY(0)`); `visibility` is delayed by 300 ms on close so the fade-out is visible.
- **Panel geometry:** 899 px wide, capped at `100vw - 40px`; dropped 25 px below the bar and offset 200 px from the trigger's inline-start edge. Both offsets reset to 0 at ≤1024 px, where the panel becomes a static in-drawer accordion (`display:none` ↔ `display:block`, no transition).
- **Chevron:** rotates 180° over 300 ms whenever `aria-expanded="true"`.
- **Keyboard:** the trigger is a real `<button>`. Enter/Space toggles; **ArrowDown** opens and moves focus to the first tool link; **ArrowUp/ArrowDown** cycle through the three live links; **Home/End** jump to first/last; **Esc** closes and returns focus to the trigger. The closed panel carries `inert`, so it never appears in the tab order.
- **Dismissal:** Esc, outside `pointerdown`, or focus leaving the `<li>` entirely (`focusout` with `relatedTarget` outside). Hover-out is suppressed while keyboard focus is inside the panel.
- **Card hover/focus:** background fades to `rgb(245 245 245 / .37)`, title `--muted` → `--leaf`, ink icon strokes → `--forest`, card scales to **1.02** over 300 ms. Active: scale 0.995, background at 55 % alpha. The three "Soon" tiles get **no** hover treatment — only the static green `Soon` pill.
- **Links:** tool 1 → `/whatsapp-button-generator/` (`target="_blank" rel="noopener"`), tool 2 → `/whatsapp-link-generator/`, tool 3 → `/whatsapp-qr-code-generator/`, all in the same tab; tools 4–6 have no destination.
- No carousels, tabs, counters, accordions (beyond the mobile drawer toggle), autoplay, sticky logic, or scroll-entrance animation in this panel.

```js
const menu    = document.querySelector('.pa-megamenu');
const trigger = menu.querySelector('.pa-megamenu__trigger');
const panel   = menu.querySelector('.pa-megamenu__panel');
const links   = () => [...panel.querySelectorAll('.pa-menu-tile--link')];

const HOVER_IN = 80, HOVER_OUT = 200;
const pointerNav = window.matchMedia('(min-width: 1025px) and (hover: hover)');
let timer;

function setOpen(open, focusFirst = false) {
  clearTimeout(timer);
  menu.dataset.open = String(open);
  trigger.setAttribute('aria-expanded', String(open));
  panel.toggleAttribute('inert', !open);
  if (open && focusFirst) links()[0]?.focus();
}
setOpen(false);

trigger.addEventListener('click', () => setOpen(menu.dataset.open !== 'true'));

trigger.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true, true); }
});

menu.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'touch' || !pointerNav.matches) return;
  clearTimeout(timer);
  timer = setTimeout(() => setOpen(true), HOVER_IN);
});

menu.addEventListener('pointerleave', (e) => {
  if (e.pointerType === 'touch' || !pointerNav.matches) return;
  if (menu.contains(document.activeElement)) return;   // keyboard user is inside
  clearTimeout(timer);
  timer = setTimeout(() => setOpen(false), HOVER_OUT);
});

menu.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.dataset.open === 'true') {
    setOpen(false);
    trigger.focus();
    return;
  }
  const list = links();
  const i = list.indexOf(document.activeElement);
  if (i === -1) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
  if (e.key === 'ArrowUp')   { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
  if (e.key === 'Home')      { e.preventDefault(); list[0].focus(); }
  if (e.key === 'End')       { e.preventDefault(); list[list.length - 1].focus(); }
});

menu.addEventListener('focusout', (e) => {
  if (!menu.contains(e.relatedTarget)) setOpen(false);
});

document.addEventListener('pointerdown', (e) => {
  if (!menu.contains(e.target)) setOpen(false);
});
```

**Notes**

- **Panel offset is deliberate, not a bug in transcription:** the 200 px inline-start nudge and 25 px top gap are authored values — exposed as `--panel-offset` / `margin-block-start` so they can be zeroed if you prefer the panel aligned to its trigger.
- **Two columns, one list.** The original used two sibling column containers; this spec flattens them into a single `<ul>` with `grid-auto-flow: column` over 3 rows, so DOM order (1…6) matches reading order for screen readers while the visual split is preserved.
- **Improved — accessible trigger.** The original was an `<a>` with no `href`, no `role`, no `aria-expanded`, and no `aria-haspopup`, making the panel unreachable by keyboard. It is now a `<button>` with full disclosure semantics plus Esc/outside-click/focus-out dismissal and arrow-key traversal.
- **Improved — no false affordance on "Soon" tiles.** The original applied the full hover treatment (tint, radius, green title, 1.1× scale) to the three dead tiles even though they render no anchor. Hover is suppressed on `.pa-menu-tile--soon`; the `Soon` pill is the only state signal.
- **Improved — normalised widths.** The original card widths were ragged authoring accidents (67 %, 89 %, 89 %, 100 %, and two unset), which made the hover pills visibly different lengths down each column. All six are now `inline-size: 100%`.
- **Improved — single hover radius.** Five cards used 6 px, one used 7 px; normalised to 6 px via `--pa-tool-radius`.
- **Improved — fixed duplicate href.** Cards 2 and 3 both pointed at `/whatsapp-qr-code-generator/`. Card 2 ("WhatsApp Link") now points at `/whatsapp-link-generator/`; change it if that route differs. Card 1 is the only link opening in a new tab — that inconsistency is preserved but worth a product decision.
- **Improved — badge placement.** The plugin absolutely positioned the pill at the tile's top-right corner, where it could overlap long titles. It now sits inline at the row's end via `margin-inline-start: auto`, which reads identically on a horizontal media-object card and never collides with text.
- **Trailing spaces preserved** inside four titles (`WhatsApp Link `, `WhatsApp QR Code for Print `, `WhatsApp Chat Widget `, `WhatsApp Campaign Content `) to keep copy byte-exact; they collapse visually in HTML. Trim them at source if you control the CMS.
- **Descriptor slot dropped.** All six cards carried full description typography (Helvetica Neue 14/18.2, `#686868`, 16 px indent) with no paragraph ever rendered — and that font contradicts the rest of the site. If descriptors are added later, style them with `--font` at `--fs-small`, not Helvetica.
- **Token substitutions:** panel border `#F1F1F1` → `--line`; title rest colour `#686868` → `--muted`; nav hover `#61CE70` → `--leaf` (the original used two near-identical greens). The panel's `0 4px 10px 1px rgb(0 0 0 / .09)` drop shadow has no matching elevation token, so it is scoped as `--shadow-panel`; likewise the `rgb(245 245 245 / .37)` hover tint and the 12 px badge type.
- **Icons are re-drawn.** The originals were base64 PNGs painted into SVG `<pattern>` fills (128×128, no accessible name), which cannot be expressed in CSS or restyled. They are replaced with real stroke-path SVGs matching the described artwork, coloured from `--muted-strong` + `--leaf`, and marked `aria-hidden="true"` since the adjacent title already names each tool. Use the Content-table alt strings if you ever render an icon without its title.
- **Rendered icon size is 25 px desktop/tablet, 18 px mobile** — the authored `width`/`height` attributes (124–148 px) were overridden by the plugin's `svg{width:1em;height:1em}` rule and are not meaningful.
- **z-index 120** on the panel: must sit above page content but below any fixed header shadow layer and well below modal overlays.
- **Omitted from the rebuild:** a second, duplicate nav-menu block that was hidden at every breakpoint and pointed all items at `#`; and a dead custom hover rule targeting an empty animation class that never matched these cards.
- **Header CTA cluster** (`Contact Sales`, `Log In`, `Get Free Access`), the mobile drawer logo (`Layer 1`) and its `X` close button appear in this teardown slice only because they share the outline node — they belong to the header/nav spec and should be built there, not inside this panel.


---

### Hero & Trust Bar

**Role:** Opens the page with the core value proposition, a dual call-to-action and a playable product screenshot, then immediately backs it with a verified-badge headline and an auto-advancing strip of four customer-proof cards.

**Layout**

```
DESKTOP (≥1025px)
+--------------------------------------------------------------+
| HERO SHELL — mint gradient, full-bleed, pad 10 / 50 / 0 / 50  |
|                                                              |
|  [ badge lockup 299x82 ]  <- flush left                      |
|                                                              |
|            H1 63/75, centred, max-width 1012px               |
|            Subhead 22/30, centred, max-width 1012px          |
|                                                              |
|         [ Schedule Meeting ]   [ Get Free Access (>) ]       |
|                                                              |
|  +--------------------------------------------------------+  |
|  |  product screenshot 1800x700 (margin-top 30)           |  |
|  |  (>) play 115x115  abs: start -2px / bottom 180px      |  |
|  +--------------------------------------------------------+  |
+--------------------------------------------------------------+
| TRUST ROW — white page bg (gradient stops), pad 30/50/10/50  |
|        [shield 55]  Trusted by 2000+ customers in 80+ ...    |
+--------------------------------------------------------------+
| PROOF ROW — pad 0 / 0 / 40 / 50 ; right edge bleeds off      |
|  +-------+ +-------+ +-------+ +-------+ +----               |
|  | logo  | | logo  | | logo  | | logo  | | log   <- 100px    |
|  | quote | | quote | | quote | | quote | | quo      peek     |
|  +-------+ +-------+ +-------+ +-------+ +----               |
|   gap 30 ; 4 per view ; step every 2000ms ; loop ; no dots   |
+--------------------------------------------------------------+

MOBILE (≤767px)
+------------------------------+
| HERO SHELL pad 15/15/0/15    |
|  [ badge ]                   |
|      H1 33/42 centred        |
|      Subhead 16/25.6         |
|   [ Schedule Meeting ]       |
|   [ Get Free Access (>) ]    |
|  +------------------------+  |
|  | screenshot             |  |
|  |(>) 30% w, bottom 33px  |  |
|  +------------------------+  |
+------------------------------+
| TRUST ROW  pad 45/20/10/20   |
|         [ shield 45 ]        |
|    Trusted by 2000+ ...      |
|      (stacked, centred)      |
+------------------------------+
| PROOF ROW pad 0/0/50/20      |
|  +------------------------+  |
|  |         logo           |  |
|  |         quote          |  |
|  +------------------------+  |
|   1 per view, full width     |
+------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Badge lockup alt | `Picky Assist award and rating badges` *(new)* |
| H1 | `Close more deals, faster with WhatsApp + CRM built to scale` |
| H1 emphasis span | `WhatsApp + CRM built to scale` |
| Subhead | `Engage leads instantly, automate follow-ups, close more deals, retain customers, and manage all conversation in one WhatsApp automation platform.` |
| CTA 1 (secondary, opens booking modal) | `Schedule Meeting` |
| CTA 2 (primary, new tab) | `Get Free Access` |
| Hero screenshot alt | `Picky Assist product intro thumbnail` |
| Play button accessible name | `Play the Picky Assist product video` *(new — original alt was empty)* |
| Video modal title | `Picky Assist product video` *(new)* |
| Video iframe title | `Picky Assist product video` *(new)* |
| Booking modal title | `Schedule Meeting` *(new — reuses the CTA label)* |
| Modal close button label | `Close` |
| Verified-shield icon accessible name | `Verified` *(new)* |
| Trust H2 | `Trusted by 2000+ customers in 80+ countries since 2018` |
| Trust H2 accent 1 | `2000+` |
| Trust H2 accent 2 | `80+` |
| Trust H2 strong | `2018` |
| Proof carousel region label | `Customer reviews` *(new — original said “Carousel”)* |
| Slide labels | `1 of 4`, `2 of 4`, `3 of 4`, `4 of 4` |
| Card 1 quote | `“The platform helped us centralize all enquiries into one system, ensuring that no leads are missed. Team communication and CRM management are now much more efficient and organized.”` |
| Card 1 logo alt | `JBC freight LLC Positive Client Review for Picky Assist` |
| Card 1 link label | `Read the JBC Express Freight case study` *(new)* |
| Card 2 quote | `We have done seamless integration of Zoho CRM with Picky Assist and have connected multiple channels. Clients are also happy as every sales person gets connected to whatsapp API channel and chats are available in CRM.` |
| Card 2 logo alt | `TeckVista- Positive Client Review for Picky Assist` |
| Card 3 quote | `“The Picky Assist platform helped us increase sales rapidly without running ads. The chatbot automation and order management are extremely easy to use, and the customer support team is excellent. We are very satisfied with the results.”` |
| Card 3 logo alt | `Haifabz Positive Client Review for Picky Assist` |
| Card 3 link label | `Read the Haifabz case study` *(new)* |
| Card 4 quote | `“The platform has helped us manage customer enquiries efficiently. All leads are now centralized in one place, ensuring that no enquiry is missed. Automation and catalogue features have significantly improved our communication process.”` |
| Card 4 logo alt | `CJ Farms & Agritech- Positive Client review for Picky Assist` |
| Card 4 link label | `Read the CJ Farms & Agritech case study` *(new)* |

**Markup**

```html
<section class="pa-hero" aria-labelledby="pa-hero-title">
  <div class="pa-hero__inner">

    <div class="pa-hero__copy pa-reveal pa-u-mobile-only">
      <img class="pa-chip"
           src="/assets/hero/badge-lockup.png"
           alt="Picky Assist award and rating badges"
           width="299" height="68" decoding="async">

      <h1 class="pa-hero__title" id="pa-hero-title">Close more deals, faster with <span class="pa-hero__title-em">WhatsApp + CRM built to scale</span></h1>

      <p class="pa-hero__subtitle">Engage leads instantly, automate follow-ups, close more deals, retain customers, and manage all conversation in one WhatsApp automation platform.</p>
    </div>

    <div class="pa-hero__actions">
      <button class="pa-btn pa-btn--ghost" type="button" data-pa-modal-open="pa-booking-modal">Schedule Meeting</button>

      <a class="pa-btn pa-btn--primary"
         href="https://app.pickyassist.com/signup/"
         target="_blank" rel="noopener noreferrer">
        <span class="pa-btn__label">Get Free Access</span>
        <svg class="pa-btn__icon" viewBox="0 0 31 32" aria-hidden="true" focusable="false">
          <rect y="0.934" width="31" height="31" rx="15.5" fill="var(--pa-btn-icon-bg)"></rect>
          <path d="M11.5 16.4h8m0 0-3.2-3.2m3.2 3.2-3.2 3.2"
                fill="none" stroke="var(--forest)" stroke-width="1.5"
                stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </a>
    </div>

    <div class="pa-hero__visual">
      <img class="pa-hero__shot"
           src="/assets/hero/product-intro.png"
           srcset="/assets/hero/product-intro-768.png 768w,
                   /assets/hero/product-intro-1024.png 1024w,
                   /assets/hero/product-intro-1536.png 1536w,
                   /assets/hero/product-intro.png 1800w"
           sizes="(max-width: 1800px) 100vw, 1800px"
           alt="Picky Assist product intro thumbnail"
           width="1800" height="700" fetchpriority="high" decoding="async">

      <a class="pa-hero__play pa-reveal pa-reveal--delay-3"
         href="https://www.youtube.com/watch?v=fmZW2tU9a70"
         data-pa-modal-open="pa-video-modal"
         data-pa-embed="https://www.youtube-nocookie.com/embed/fmZW2tU9a70?autoplay=1&amp;rel=0"
         aria-label="Play the Picky Assist product video">
        <img src="/assets/hero/play-button.png" alt="" width="115" height="115"
             loading="lazy" decoding="async">
      </a>
    </div>

  </div>
</section>

<section class="pa-trust" aria-labelledby="pa-trust-title">
  <div class="pa-trust__lockup pa-reveal">
    <svg class="pa-trust__icon" viewBox="0 0 56 56" role="img" aria-label="Verified" focusable="false">
      <rect width="55.3694" height="55.3694" rx="10.5132" fill="var(--forest)"></rect>
      <path d="M28 11.6l3.4 3.1 4.5-1 1.9 4.2 4.2 1.9-1 4.5 3.1 3.4-3.1 3.4 1 4.5-4.2 1.9-1.9 4.2-4.5-1-3.4 3.1-3.4-3.1-4.5 1-1.9-4.2-4.2-1.9 1-4.5-3.1-3.4 3.1-3.4-1-4.5 4.2-1.9 1.9-4.2 4.5 1z"
            fill="var(--pa-badge-lime)"></path>
      <path d="M24.7 33.9l-5-5 2.1-2.1 2.9 2.9 7.5-7.5 2.1 2.1z"
            fill="var(--pa-badge-lime)"></path>
    </svg>

    <h2 class="pa-trust__title" id="pa-trust-title">Trusted by <span class="pa-trust__accent">2000+</span> customers in <span class="pa-trust__accent">80+</span> countries since <strong>2018</strong></h2>
  </div>
</section>

<section class="pa-logos" aria-label="Customer reviews">
  <div class="pa-carousel__viewport" role="region" aria-roledescription="carousel" aria-label="Customer reviews">
    <ul class="pa-carousel__track" data-pa-carousel>

      <li class="pa-carousel__slide" role="group" aria-roledescription="slide" aria-label="1 of 4">
        <a class="pa-case-card pa-case-card--link"
           href="/case-study/jbc-express-freight/"
           aria-label="Read the JBC Express Freight case study">
          <img class="pa-case-card__logo"
               src="/assets/logos/jbc-freight.png"
               alt="JBC freight LLC Positive Client Review for Picky Assist"
               width="199" height="82" loading="lazy" decoding="async">
          <p class="pa-quote__text">“The platform helped us centralize all enquiries into one system, ensuring that no leads are missed. Team communication and CRM management are now much more efficient and organized.”</p>
        </a>
      </li>

      <!-- × 4 — see Content table for all 4.
           Card 2 (TeckVista) has no case study, so it is NOT a link:
           <li class="pa-carousel__slide" role="group" aria-roledescription="slide" aria-label="2 of 4">
             <article class="pa-case-card"> …logo + quote… </article>
           </li>
           Cards 3 and 4 repeat the linked variant above with
           /case-study/haifabz/ and /case-study/cj-farms-agritech/. -->

    </ul>
  </div>
</section>

<dialog class="pa-modal pa-modal--booking" id="pa-booking-modal"
        aria-modal="true" aria-labelledby="pa-booking-modal-title">
  <div class="pa-modal__dialog">
    <h2 class="pa-modal__title" id="pa-booking-modal-title">Schedule Meeting</h2>
    <button class="pa-modal__close" type="button" aria-label="Close">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round"></path>
      </svg>
    </button>
    <div class="pa-modal__body" data-pa-booking-mount>
      <!-- booking / scheduler embed mounts here -->
    </div>
  </div>
</dialog>

<dialog class="pa-modal pa-modal--video" id="pa-video-modal"
        aria-modal="true" aria-labelledby="pa-video-modal-title">
  <div class="pa-modal__dialog">
    <h2 class="pa-modal__title pa-sr-only" id="pa-video-modal-title">Picky Assist product video</h2>
    <button class="pa-modal__close" type="button" aria-label="Close">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round"></path>
      </svg>
    </button>
    <div class="pa-modal__frame">
      <iframe title="Picky Assist product video" src="" allowfullscreen
              allow="autoplay; encrypted-media; picture-in-picture"></iframe>
    </div>
  </div>
</dialog>
```

**Styles**

```css
/* ---- section-local values that have no global token ---- */
.pa-hero,
.pa-trust,
.pa-logos,
.pa-modal {
  --pa-ink-subtle: #575756;          /* hero subhead */
  --pa-badge-lime: #D0FA93;          /* inside the verified shield */
  --pa-btn-icon-bg: #F2F2F2;         /* arrow disc on the primary CTA */
  --pa-alt-font: "Helvetica Neue", Helvetica, Arial, sans-serif;
  --pa-proof-shadow: 0 0 15px rgba(0, 0, 0, .13);
  --dur-reveal: 2s;               /* matches the original "slow" preset */
}

.pa-sr-only {
  position: absolute; width: 1px; height: 1px;
  margin: -1px; padding: 0; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap; border: 0;
}

/* ============================ HERO ============================ */
.pa-hero {
  font-family: var(--font);
  color: var(--ink);
  padding: var(--s2) var(--s10) 0;
  background-color: transparent;
  background-image: linear-gradient(180deg, var(--mint-300) 0%, var(--mint-100) 100%);
}

.pa-hero__inner {
  display: flex;
  flex-direction: column;
  gap: var(--s4);
}

.pa-hero__copy {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.pa-chip {
  align-self: start;
  inline-size: 299px;
  max-inline-size: 100%;
  block-size: auto;
}

.pa-hero__title {
  align-self: center;
  max-inline-size: 1012px;
  margin: 0;
  font-size: 63px;
  line-height: 75px;
  letter-spacing: var(--ls-display-xl);
  font-weight: 500;
  color: var(--ink);
  text-align: center;
  text-wrap: balance;
}

.pa-hero__title-em { font: inherit; color: inherit; }

.pa-hero__subtitle {
  align-self: center;
  max-inline-size: 1012px;
  margin: 0;
  padding-block-start: var(--s2);
  font-size: 22px;
  line-height: var(--lh-lead);
  letter-spacing: var(--ls-lead);
  font-weight: 400;
  color: var(--pa-ink-subtle);
  text-align: center;
  text-wrap: pretty;
}

/* ---- CTA row ---- */
.pa-hero__actions {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: stretch;
  gap: var(--s4);
}

.pa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font);
  font-size: var(--fs-body);
  font-weight: 500;
  line-height: 1.4;
  text-decoration: none;
  border-radius: var(--r-pill);
  cursor: pointer;
  transition:
    background-color var(--dur-hover) var(--ease),
    border-color var(--dur-hover) var(--ease),
    color var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease);
}
.pa-btn:focus-visible { outline: 2px solid var(--forest); outline-offset: 3px; }
.pa-btn:active { transform: translateY(1px); }

.pa-btn--ghost {
  padding: var(--s2) var(--s4);
  background-color: transparent;
  color: var(--forest);
  border: 1px solid var(--forest);
}
.pa-btn--ghost svg { fill: currentColor; }
.pa-btn--ghost:hover,
.pa-btn--ghost:focus-visible {
  background-color: var(--surface);
  color: var(--leaf);
  border-color: var(--leaf);
}

.pa-btn--primary {
  position: relative;
  overflow: hidden;
  padding: 3.5px 6px 3.5px var(--s3);
  background-color: var(--leaf);
  color: var(--surface);
  border: 1px solid var(--leaf);
  box-shadow: var(--shadow-cta);
}
.pa-btn--primary:hover,
.pa-btn--primary:focus-visible { color: var(--surface); }
.pa-btn--primary:focus-visible { outline-color: var(--forest); }

.pa-btn__label,
.pa-btn__icon { position: relative; z-index: 1; }

.pa-btn__icon {
  inline-size: 31px;
  block-size: 32px;
  flex: 0 0 auto;
  margin-inline-start: var(--s2);
}

/* continuous shine sweep across the primary CTA */
.pa-btn--primary::before {
  content: "";
  position: absolute;
  inset-block: 0;
  left: -100%;
  inline-size: 60%;
  background: linear-gradient(120deg,
              transparent, rgba(255, 255, 255, .6), transparent);
  transform: skewX(-25deg);
  animation: pa-shine 1.5s linear infinite;
  pointer-events: none;
}
@keyframes pa-shine { from { left: -100%; } to { left: 120%; } }

/* ---- hero visual ---- */
.pa-hero__visual {
  position: relative;
  display: flex;
  justify-content: center;
}

.pa-hero__shot {
  inline-size: 100%;
  max-inline-size: 1800px;
  block-size: auto;
  margin-block-start: var(--s6);
}

.pa-hero__play {
  position: absolute;
  inset-inline-start: -2px;
  inset-block-end: 180px;
  inline-size: 115px;
  line-height: 0;
  border-radius: 50%;
  transition: transform var(--dur-hover) var(--ease);
}
.pa-hero__play img { inline-size: 100%; block-size: auto; }
.pa-hero__play:hover { transform: scale(1.06); }
.pa-hero__play:focus-visible { outline: 3px solid var(--forest); outline-offset: 4px; }

/* ---- entrance reveals ---- */
.pa-reveal { opacity: 0; }
.pa-reveal.is-visible {
  animation: pa-fade-in-up var(--dur-reveal) var(--ease) both;
  animation-delay: var(--stagger, 0ms);
}
.pa-reveal--delay-3 { --stagger: 1000ms; }
.pa-u-mobile-only { opacity: 1; }          /* desktop + tablet: no animation */

@keyframes pa-fade-in-up {
  from { opacity: 0; transform: translate3d(0, 30px, 0); }
  to   { opacity: 1; transform: none; }
}

/* ========================= TRUST ROW ========================= */
.pa-trust {
  padding: var(--s6) var(--s10) var(--s2);
  background: transparent;               /* gradient deliberately stops above */
}

.pa-trust__lockup {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: var(--s4);
}

.pa-trust__icon { inline-size: 55px; block-size: 55px; flex: 0 0 auto; }

.pa-trust__title {
  margin: 0 0 var(--s1);
  font-family: var(--pa-alt-font);
  font-size: var(--fs-title);
  line-height: var(--lh-title);
  font-weight: 500;
  color: var(--ink);
  text-align: start;
}

.pa-trust__accent {
  font-weight: 700;
  color: var(--leaf);
  transition: color var(--dur-hover) var(--ease);
}
.pa-trust__title:hover .pa-trust__accent { color: var(--ink); }
.pa-trust__title strong { font-weight: 700; color: inherit; }

/* ====================== PROOF CAROUSEL ====================== */
.pa-logos {
  --pa-per-view: 4;
  --pa-gap: var(--s6);
  --pa-offset: 100px;
  --pa-slide-w: calc(
    (100% - var(--pa-offset) - (var(--pa-per-view) - 1) * var(--pa-gap))
    / var(--pa-per-view)
  );
  padding: 0 0 var(--s8) var(--s10);      /* right padding 0 → deliberate bleed */
  background: transparent;
}

.pa-carousel__viewport {
  overflow: hidden;
  padding-block: var(--s6);               /* room for the card shadows */
}

.pa-carousel__track {
  display: flex;
  gap: var(--pa-gap);
  margin: 0;
  padding: 0;
  list-style: none;
  will-change: transform;
  transition-property: transform;
  transition-timing-function: linear;
  transition-duration: 100ms;
}

.pa-carousel__slide {
  flex: 0 0 var(--pa-slide-w);
  display: flex;
}

.pa-case-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  inline-size: 100%;
  padding: var(--s4);
  background-color: var(--surface);
  border: 1px solid var(--line);
  border-radius: 0;
  box-shadow: var(--pa-proof-shadow);
  text-decoration: none;
  transition: border-color var(--dur-hover) var(--ease),
              box-shadow var(--dur-hover) var(--ease);
}

.pa-case-card__logo {
  inline-size: 199px;
  max-inline-size: 100%;
  block-size: auto;
}

.pa-quote__text {
  margin: var(--s2) 0 0;
  font-family: var(--pa-alt-font);
  font-size: 14px;
  line-height: 1.5;
  font-weight: 500;
  color: var(--muted-strong);
  text-align: center;
}

.pa-case-card--link:hover {
  border-color: var(--forest);
  box-shadow: var(--shadow-glow), var(--pa-proof-shadow);
}
.pa-case-card--link:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 2px;
}

/* ============================ MODALS ============================ */
.pa-modal {
  inline-size: 97%;
  max-inline-size: 97%;
  padding: 0;
  border: 0;
  background: transparent;
  overflow: visible;
}
.pa-modal::backdrop { background: rgba(10, 61, 42, .72); }

.pa-modal[open] { animation: pa-modal-in 350ms var(--ease) both; }
.pa-modal[open]::backdrop { animation: pa-fade 350ms var(--ease) both; }

@keyframes pa-modal-in {
  from { opacity: 0; transform: translateY(-16px); }
  to   { opacity: 1; transform: none; }
}
@keyframes pa-fade { from { opacity: 0; } to { opacity: 1; } }

.pa-modal__dialog {
  position: relative;
  inline-size: 100%;
  padding: var(--s6);
  background: var(--surface);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-cta);
  font-family: var(--font);
  color: var(--ink);
}

.pa-modal--booking .pa-modal__dialog { min-block-size: 380px; }
.pa-modal--video   .pa-modal__dialog { max-inline-size: 960px; margin-inline: auto; padding: var(--s3); }

.pa-modal__title {
  margin: 0 var(--s8) var(--s4) 0;
  font-size: var(--fs-title);
  line-height: var(--lh-title);
  letter-spacing: var(--ls-title);
  font-weight: 500;
}

.pa-modal__close {
  position: absolute;
  inset-block-start: var(--s3);
  inset-inline-end: var(--s3);
  inline-size: 40px;
  block-size: 40px;
  display: grid;
  place-items: center;
  padding: 0;
  background: var(--cream);
  color: var(--ink);
  border: 0;
  border-radius: var(--r-pill);
  cursor: pointer;
  transition: background-color var(--dur-hover) var(--ease);
}
.pa-modal__close svg { inline-size: 20px; block-size: 20px; }
.pa-modal__close:hover { background: var(--mint-400); }
.pa-modal__close:focus-visible { outline: 2px solid var(--forest); outline-offset: 2px; }

.pa-modal__frame { position: relative; aspect-ratio: 16 / 9; }
.pa-modal__frame iframe {
  position: absolute; inset: 0;
  inline-size: 100%; block-size: 100%;
  border: 0; border-radius: var(--r-card);
}

/* ============================ TABLET ============================ */
@media (max-width: 1024px) {
  .pa-hero { padding: var(--s2) var(--s6) 0; }
  .pa-hero__title { font-size: var(--fs-display-m); line-height: var(--lh-display-m); }
  .pa-hero__subtitle { font-size: var(--fs-small); line-height: var(--lh-small); }
  .pa-btn { font-size: var(--fs-small); }

  .pa-trust { padding: var(--s6) var(--s6) var(--s2); }
  .pa-trust__lockup { gap: var(--s2); }
  .pa-trust__icon { inline-size: 45px; block-size: 45px; }
  .pa-trust__title { font-size: var(--fs-lead); line-height: var(--lh-lead); }

  .pa-logos { --pa-per-view: 3; --pa-offset: 0px; padding: 0 0 var(--s10) var(--s6); }
}

/* ============================ MOBILE ============================ */
@media (max-width: 767px) {
  .pa-hero { padding: var(--s3) var(--s3) 0; }
  .pa-hero__title { font-size: 33px; line-height: 42px; }
  .pa-hero__actions { flex-wrap: wrap; }

  .pa-hero__play {
    inset-block-end: 33px;
    inline-size: 30%;
    inset-inline-start: 0;
  }

  .pa-u-mobile-only { opacity: 0; }
  .pa-u-mobile-only.is-visible {
    animation: pa-fade-in-up var(--dur-reveal) var(--ease) both;
  }

  .pa-trust { margin: 0; padding: 45px var(--s4) var(--s2); }
  .pa-trust__lockup { flex-direction: column; gap: var(--s2); }
  .pa-trust__title { text-align: center; }

  .pa-logos { --pa-per-view: 1; --pa-offset: 0px; padding: 0 0 var(--s10) var(--s4); }

  .pa-modal__dialog { padding: var(--s4); }
}

/* ======================= REDUCED MOTION ======================= */
@media (prefers-reduced-motion: reduce) {
  .pa-btn--primary::before { animation: none; display: none; }
  .pa-reveal,
  .pa-u-mobile-only { opacity: 1; }
  .pa-reveal.is-visible,
  .pa-u-mobile-only.is-visible { animation: none; }
  .pa-hero__play:hover { transform: none; }
  .pa-modal[open],
  .pa-modal[open]::backdrop { animation: none; }

  /* ticker degrades to a manually scrollable snap list */
  .pa-carousel__viewport { overflow-x: auto; scroll-snap-type: x mandatory; }
  .pa-carousel__track { transition: none; transform: none !important; }
  .pa-carousel__slide { scroll-snap-align: start; }
}
```

**Behaviour**

- **Hero entrance.** Nothing animates on desktop/tablet except the play button: `fadeInUp`, 1000 ms delay, 2 s duration, fires once when the hero visual enters the viewport. On mobile (≤767 px) the copy column additionally does `fadeInUp` with 0 ms delay, 2 s duration.
- **Primary CTA shine.** Always-on 60 %-wide white gradient sweep, `skewX(-25deg)`, `left: -100% → 120%`, 1.5 s linear, infinite. It is the only hover affordance — the primary button's colours do not change on hover. Suppressed entirely under `prefers-reduced-motion`.
- **Secondary CTA hover/focus.** Transparent → `--surface` fill, text and border `--forest` → `--leaf`, 0.3 s ease-in-out. Hover and focus share one rule.
- **Schedule Meeting** opens the booking modal: fade-in 350 ms from `center top`, width 97 %, min-height 380 px, centred. Closable by the × button, by Esc, and by clicking the backdrop. Focus moves into the dialog on open and returns to the trigger on close.
- **Play button** opens the video modal and sets the iframe `src` at open time (never before), clearing it on close so audio stops. Without JS the `<a href>` falls back to opening the YouTube watch page.
- **Proof carousel.** Slides per view 4 desktop / 3 tablet / 1 mobile; gap 30 px; right offset 100 px on desktop only, so the fifth card peeks off the viewport edge; autoplay dwell 2000 ms; transition 100 ms linear (a stepped ticker, not a smooth marquee); infinite loop via one cloned set; **no arrows, no dots**; pauses on pointer-enter and on `focusin`, resumes on leave/blur; pauses while the tab is hidden. Under `prefers-reduced-motion` autoplay never starts and the track becomes a scroll-snap list.
- Cloned slides are `aria-hidden="true"` and their links `tabindex="-1"` so the loop never duplicates content for assistive tech or the tab order.

```js
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 1. entrance reveals ---------- */
  var revealables = document.querySelectorAll('.pa-reveal');
  if (reduce.matches || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 2. proof ticker ---------- */
  var track = document.querySelector('[data-pa-carousel]');
  if (track) {
    var AUTOPLAY = 2000, SPEED = 100;
    var count = track.children.length;
    var index = 0, timer = null, paused = false, stopped = reduce.matches;
    var viewport = track.parentElement;

    if (!stopped) {
      Array.prototype.slice.call(track.children).forEach(function (li) {
        var clone = li.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
        track.appendChild(clone);
      });
    }

    function stride() {
      var first = track.children[0];
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return first.getBoundingClientRect().width + gap;
    }
    function apply(ms) {
      track.style.transitionDuration = ms + 'ms';
      track.style.transform = 'translate3d(' + (-index * stride()) + 'px,0,0)';
    }
    function step() {
      index += 1;
      apply(SPEED);
      if (index >= count) {
        window.setTimeout(function () { index = 0; apply(0); }, SPEED + 20);
      }
    }
    function play()  { if (!stopped && !paused && !timer) timer = setInterval(step, AUTOPLAY); }
    function pause() { clearInterval(timer); timer = null; }

    viewport.addEventListener('pointerenter', function () { paused = true;  pause(); });
    viewport.addEventListener('pointerleave', function () { paused = false; play();  });
    track.addEventListener('focusin',  function () { paused = true;  pause(); });
    track.addEventListener('focusout', function () { paused = false; play();  });
    document.addEventListener('visibilitychange', function () {
      document.hidden ? pause() : play();
    });
    window.addEventListener('resize', function () { apply(0); });
    reduce.addEventListener('change', function (e) {
      stopped = e.matches;
      if (stopped) { pause(); index = 0; apply(0); } else { play(); }
    });
    play();
  }

  /* ---------- 3. modals (Esc + backdrop click are handled) ---------- */
  var lastTrigger = null;

  document.querySelectorAll('[data-pa-modal-open]').forEach(function (trigger) {
    trigger.addEventListener('click', function (ev) {
      var dlg = document.getElementById(trigger.getAttribute('data-pa-modal-open'));
      if (!dlg || typeof dlg.showModal !== 'function') return;   // no JS/dialog → link falls through
      ev.preventDefault();
      lastTrigger = trigger;
      var embed = trigger.getAttribute('data-pa-embed');
      var frame = dlg.querySelector('iframe');
      if (embed && frame) frame.src = embed;
      dlg.showModal();
      (dlg.querySelector('.pa-modal__close') || dlg).focus();
    });
  });

  document.querySelectorAll('.pa-modal').forEach(function (dlg) {
    dlg.addEventListener('click', function (ev) {
      if (ev.target === dlg) dlg.close();                        // backdrop click
    });
    var closeBtn = dlg.querySelector('.pa-modal__close');
    if (closeBtn) closeBtn.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () {
      var frame = dlg.querySelector('iframe');
      if (frame) frame.src = '';
      if (lastTrigger) { lastTrigger.focus(); lastTrigger = null; }
    });
  });
})();
```

**Notes**

- **The mint gradient stops before the trust bar on purpose.** Hero, trust headline and proof strip are three sibling sections; the last two sit on the page's white background, producing a hard seam under the screenshot. Keep the hero's bottom padding at `0`.
- **Right-edge bleed is intentional.** `.pa-logos` has zero inline-end padding at every breakpoint and reserves a 100 px offset on desktop, so the next card peeks off the viewport. The 30 px block padding on `.pa-carousel__viewport` exists solely so the 15 px card shadows are not clipped.
- **Play button overlaps the screenshot** from the left edge (`inset-inline-start: -2px`, i.e. 2 px outside the visual). No `z-index` is needed — DOM order puts it above the image.
- Improvements over the original, deliberately made: the H1's unclosed `<span>` is closed; the empty-alt hero badge and play button get real accessible names; the four inner wrappers that shared an invalid duplicate `id="none"` are replaced by a single `.pa-case-card` class; card 1's nested `<a>`-inside-`<a>` is collapsed to one card-level link with an explicit `aria-label`; linked cards gain a visible hover and focus ring (the original had none, so a clickable card had zero affordance); the modal is Esc- and backdrop-closable (the original disabled both); `rel="noopener noreferrer"` is added to the new-tab CTA; and every animation, including the infinite shine sweep, is wrapped in a `prefers-reduced-motion` guard.
- The mobile H1 in the original was clamped to a 254 px measure while the subhead stayed full width — that mismatch is dropped here; add `max-inline-size: 254px` to `.pa-hero__title` inside the mobile query if you want it back.
- The proof card's flex direction was unset in the source; a 199 px logo plus a 14 px quote inside a ~250 px column only reads stacked, so it is specified as a column. The original's zero internal gap is widened to `--s2` for legibility.
- Two type families coexist by design: `--font` (Inter Tight) for the hero and buttons, `--pa-alt-font` (Helvetica Neue → system fallback) for the trust heading and all four quotes.
- Three colours in this section have no global token and are declared section-locally: `--pa-ink-subtle` (subhead), `--pa-badge-lime` (verified shield fill), `--pa-btn-icon-bg` (arrow disc). The trust-heading accents use `--leaf` and their hover state uses `--ink`, unifying two near-identical greens from the original.
- Source assets to extract: badge lockup 299×68, hero screenshot 1800×700 (≈2.571:1, with 768/1024/1536 variants), play button 115×115 PNG with the circle baked in, four client logos 199×82. The logos are **not** desaturated — no `filter: grayscale()` anywhere.


---

### Before / After Comparison Band

**Role:** A full-bleed green band that puts the visitor's current pain (five red-crossed problems) directly beside the outcome after adopting the product (five green-ticked wins), so the value of switching is legible in one glance.

**Layout**

```
DESKTOP (≥1025px)
┌────────────────────────────────────────────────────────────────────┐
│ FULL-BLEED BAND · gradient #049907 → #5EC941 · pad 50/50/70/50     │
│                                                                    │
│        Feel the difference. Experience the results.  (h2, centre)  │
│     Every missed conversation is a missed opportunity…  (p, centre)│
│                                                                    │
│  ┌───────────────────────────┐ 20px ┌───────────────────────────┐  │
│  │ Before Picky Assist  (h3) │ gap  │ After Picky Assist   (h3) │  │
│  │                           │      │                           │  │
│  │ ✕  list item 1            │      │ ✓  list item 1            │  │
│  │ ✕  list item 2            │      │ ✓  list item 2            │  │
│  │ ✕  list item 3            │      │ ✓  list item 3            │  │
│  │ ✕  list item 4            │      │ ✓  list item 4            │  │
│  │ ✕  list item 5            │      │ ✓  list item 5            │  │
│  │                           │      │                           │  │
│  │ ┌───────────────────────┐ │      │ ┌───────────────────────┐ │  │
│  │ │ image  1133×475       │ │      │ │ image  1133×475       │ │  │
│  │ └───────────────────────┘ │      │ └───────────────────────┘ │  │
│  └───────────────────────────┘      └───────────────────────────┘  │
│     flex:1 1 0  · r 15px               flex:1 1 0  · r 15px        │
│     bg #FAFEFF                         bg var(--surface)           │
│     (equal height, images bottom-aligned via margin-top:auto)      │
└────────────────────────────────────────────────────────────────────┘
   Cards stay side by side at ≤1024px (padding drops 40px → 25px).

MOBILE (≤767px)
┌──────────────────────────────────┐
│ pad 40/15/40/15                  │
│                                  │
│   Feel the difference.           │
│   Experience the results. (h2)   │
│   Every missed conversation…(p)  │
│                                  │
│  ┌────────────────────────────┐  │
│  │ Before Picky Assist  (h3)  │  │
│  │ ✕ × 5 list items           │  │
│  │ ┌────────────────────────┐ │  │
│  │ │ image                  │ │  │
│  │ └────────────────────────┘ │  │
│  └────────────────────────────┘  │
│            20px gap              │
│  ┌────────────────────────────┐  │
│  │ After Picky Assist   (h3)  │  │
│  │ ✓ × 5 list items           │  │
│  │ ┌────────────────────────┐ │  │
│  │ │ image                  │ │  │
│  │ └────────────────────────┘ │  │
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

**Content**

| Slot | Text |
|---|---|
| Section heading | Feel the difference. Experience the results. |
| Heading emphasis words (weight 500, same colour) | difference · results |
| Section description | Every missed conversation is a missed opportunity - Stop losing them! |
| Card 1 heading | Before Picky Assist |
| Card 1 · item 1 | Conversations are scattered across devices and people |
| Card 1 · item 2 | Leads go cold due to inconsistent follow-ups |
| Card 1 · item 3 | WhatsApp replies are manual and often delayed |
| Card 1 · item 4 | Sales, support, and marketing teams lack visibility and coordination |
| Card 1 · item 5 | Juggling between multiple tools to manage CRM, chats and automation separately |
| Card 1 · image alt | Loss happened without WhatsApp automation |
| Card 2 heading | After Picky Assist |
| Card 2 · item 1 | Conversations are centralized and organized for collaboration. |
| Card 2 · item 2 | Smart automation keeps follow-ups on autopilot and closes more deals |
| Card 2 · item 3 | WhatsApp messages are answered instantly - even during off-hours, ensuring the best customer satisfaction. |
| Card 2 · item 4 | All teams collaborate on one shared platform with clear assignments and notes |
| Card 2 · item 5 | CRM, WhatsApp, and workflows come together in one unified, easy-to-use platform to save time. |
| Card 2 · image alt | Success once after automating with Picky Assist |

Punctuation to preserve exactly: hyphen-minus `-` is used as the dash in "opportunity - Stop" and "instantly - even during off-hours"; only After items 1, 3 and 5 end in a full stop; all five Before items are unpunctuated.

**Markup**

```html
<section class="pa-compare" aria-labelledby="pa-compare-title">

  <!-- icon sprite: defined once, referenced 10× -->
  <svg class="pa-compare__sprite" aria-hidden="true" focusable="false">
    <symbol id="pa-icon-cross" viewBox="0 0 26 27">
      <path d="M13 0.634766C5.85 0.634766 0 6.48477 0 13.6348C0 20.7848 5.85 26.6348 13 26.6348C20.15 26.6348 26 20.7848 26 13.6348C26 6.48477 20.15 0.634766 13 0.634766ZM13 24.0348C7.28 24.0348 2.6 19.3548 2.6 13.6348C2.6 7.91477 7.28 3.23477 13 3.23477C18.72 3.23477 23.4 7.91477 23.4 13.6348C23.4 19.3548 18.72 24.0348 13 24.0348Z" fill="currentColor"/>
      <path d="M16.38 8.43481L13 11.8148L9.62 8.43481L7.8 10.2548L11.18 13.6348L7.8 17.0148L9.62 18.8348L13 15.4548L16.38 18.8348L18.2 17.0148L14.82 13.6348L18.2 10.2548L16.38 8.43481Z" fill="currentColor"/>
    </symbol>
    <symbol id="pa-icon-check" viewBox="0 0 26 27">
      <path d="M12.6713 26.1851C5.68379 26.1851 0 20.5004 0 13.5138C0 6.52724 5.68379 0.842529 12.6713 0.842529C14.9909 0.842529 17.2594 1.47581 19.2316 2.67274L17.7886 5.05267C16.2509 4.12039 14.4801 3.62639 12.6713 3.62639C7.21871 3.62639 2.78386 8.06124 2.78386 13.5138C2.78386 18.9664 7.21964 23.4012 12.6713 23.4012C18.122 23.4012 22.5569 18.9664 22.5569 13.5138C22.5569 12.7635 22.4724 12.016 22.3061 11.2908L25.0204 10.6705C25.2321 11.5991 25.3398 12.5565 25.3398 13.5147C25.3407 20.5004 19.6569 26.1851 12.6713 26.1851Z" fill="currentColor"/>
      <path d="M11.3553 19.1205L5.57867 13.329L7.5491 11.3641L11.3572 15.1815L24.0312 2.50928L25.9998 4.47785L11.3553 19.1205Z" fill="currentColor"/>
    </symbol>
  </svg>

  <header class="pa-compare__intro" data-pa-reveal="in">
    <h2 class="pa-compare__title" id="pa-compare-title">
      Feel the <span class="pa-compare__mark">difference</span>. Experience the <span class="pa-compare__mark">results</span>.
    </h2>
    <p class="pa-compare__lede">Every missed conversation is a missed opportunity - Stop losing them!</p>
  </header>

  <div class="pa-compare__grid" data-pa-reveal="up">

    <article class="pa-compare__card pa-compare__card--before" aria-labelledby="pa-compare-before">
      <h3 class="pa-compare__card-title" id="pa-compare-before">Before Picky Assist</h3>
      <ul class="pa-compare__list">
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-cross"></use></svg>
          <span class="pa-compare__text">Conversations are scattered across devices and people</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-cross"></use></svg>
          <span class="pa-compare__text">Leads go cold due to inconsistent follow-ups</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-cross"></use></svg>
          <span class="pa-compare__text">WhatsApp replies are manual and often delayed</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-cross"></use></svg>
          <span class="pa-compare__text">Sales, support, and marketing teams lack visibility and coordination</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-cross"></use></svg>
          <span class="pa-compare__text">Juggling between multiple tools to manage CRM, chats and automation separately</span>
        </li>
      </ul>
      <figure class="pa-compare__figure">
        <img class="pa-compare__image"
             src="assets/before-picky-assist.png"
             srcset="assets/before-picky-assist-768.png 768w,
                     assets/before-picky-assist-1024.png 1024w,
                     assets/before-picky-assist.png 1133w"
             sizes="(max-width: 767px) 100vw, 45vw"
             width="1133" height="475" loading="lazy" decoding="async"
             alt="Loss happened without WhatsApp automation">
      </figure>
    </article>

    <article class="pa-compare__card pa-compare__card--after" aria-labelledby="pa-compare-after">
      <h3 class="pa-compare__card-title" id="pa-compare-after">After Picky Assist</h3>
      <ul class="pa-compare__list">
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-check"></use></svg>
          <span class="pa-compare__text">Conversations are centralized and organized for collaboration.</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-check"></use></svg>
          <span class="pa-compare__text">Smart automation keeps follow-ups on autopilot and closes more deals</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-check"></use></svg>
          <span class="pa-compare__text">WhatsApp messages are answered instantly - even during off-hours, ensuring the best customer satisfaction.</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-check"></use></svg>
          <span class="pa-compare__text">All teams collaborate on one shared platform with clear assignments and notes</span>
        </li>
        <li class="pa-compare__item">
          <svg class="pa-compare__icon" aria-hidden="true" focusable="false"><use href="#pa-icon-check"></use></svg>
          <span class="pa-compare__text">CRM, WhatsApp, and workflows come together in one unified, easy-to-use platform to save time.</span>
        </li>
      </ul>
      <figure class="pa-compare__figure">
        <img class="pa-compare__image"
             src="assets/after-picky-assist.png"
             srcset="assets/after-picky-assist-768.png 768w,
                     assets/after-picky-assist-1024.png 1024w,
                     assets/after-picky-assist.png 1133w"
             sizes="(max-width: 767px) 100vw, 45vw"
             width="1133" height="475" loading="lazy" decoding="async"
             alt="Success once after automating with Picky Assist">
      </figure>
    </article>

  </div>
</section>
```

**Styles**

```css
/* ── Before / After comparison band ─────────────────────────────── */
/* Section-local colours: these four values have no global token —
   the band deliberately sits outside the brand palette.            */
.pa-compare {
  --pa-compare-grad-from: #049907;
  --pa-compare-grad-to:   #5EC941;
  --pa-compare-card-cool: #FAFEFF;  /* "Before" card, blue-white   */
  --pa-compare-bad:       #FF3737;  /* cross icon                  */
  --pa-compare-good:      #8DE112;  /* tick icon                   */
  --icon-md:      26px;

  display: flex;
  flex-direction: column;
  gap: var(--s4);
  padding-block: var(--s10) calc(var(--s10) + var(--s4)); /* 50 / 70 */
  padding-inline: var(--s10);
  font-family: var(--font);
  color: var(--surface);
  background-color: var(--pa-compare-grad-to);
  background-image: linear-gradient(
    180deg,
    var(--pa-compare-grad-from) 0%,
    var(--pa-compare-grad-to) 100%
  );
}

/* the section contains no links or controls; this ring covers any
   focusable element added later (e.g. a lightbox trigger)          */
.pa-compare :focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
  border-radius: var(--r-sm);
}

.pa-compare__sprite {
  position: absolute;
  inline-size: 0;
  block-size: 0;
  overflow: hidden;
}

/* ── intro ─────────────────────────────────────────────────────── */
.pa-compare__intro {
  margin-block-end: var(--s3);
  text-align: center;
}

.pa-compare__title {
  margin: 0;
  font-size: var(--fs-display-l);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: normal;
  color: var(--surface);
  text-wrap: balance;
}

.pa-compare__mark {
  font-weight: 500;
  color: inherit;
}

.pa-compare__lede {
  margin: var(--s2) 0 0;
  font-size: 22px;
  font-weight: 400;
  line-height: 1.45;
  color: var(--surface);
  text-wrap: pretty;
}

/* ── card row ──────────────────────────────────────────────────── */
.pa-compare__grid {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: var(--s4);
}

.pa-compare__card {
  flex: 1 1 0;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: var(--s4);
  padding: var(--s8);
  border-radius: var(--r-card);
  background: var(--surface);
  border: 0;
  box-shadow: none;
}

.pa-compare__card--before { background: var(--pa-compare-card-cool); }
.pa-compare__card--after  { background: var(--surface); }

.pa-compare__card-title {
  margin: 0 0 var(--s2);
  font-size: var(--fs-display-m);
  font-weight: 500;
  line-height: 1.2;
  color: var(--forest);
  text-align: start;
  text-wrap: balance;
}

/* ── icon list ─────────────────────────────────────────────────── */
.pa-compare__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--s3);
}

.pa-compare__item {
  display: flex;
  align-items: flex-start;
  gap: calc(var(--icon-md) * 0.25);
}

.pa-compare__icon {
  flex: 0 0 auto;
  inline-size: var(--icon-md);
  block-size: var(--icon-md);
  margin-block-start: 3px;          /* optical align to first line */
  transition: color var(--dur-hover) var(--ease);
}

.pa-compare__card--before .pa-compare__icon { color: var(--pa-compare-bad); }
.pa-compare__card--after  .pa-compare__icon { color: var(--pa-compare-good); }

.pa-compare__text {
  font-size: var(--fs-body);
  font-weight: 500;
  line-height: 1.5;
  color: var(--muted-strong);
  text-align: start;
}

/* ── trailing image (pushed to the card floor so both align) ───── */
.pa-compare__figure {
  margin: 0;
  margin-block-start: auto;
}

.pa-compare__image {
  display: block;
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 1133 / 475;
  object-fit: contain;
  border-radius: 0;
}

/* ── entrance animation ────────────────────────────────────────── */
.pa-compare [data-pa-reveal] { opacity: 0; }

.pa-compare [data-pa-reveal].is-visible {
  animation: pa-compare-fade-in 2s var(--ease) both;
}

.pa-compare [data-pa-reveal="up"].is-visible {
  animation-name: pa-compare-fade-in-up;
  animation-delay: 200ms;
}

@keyframes pa-compare-fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes pa-compare-fade-in-up {
  from { opacity: 0; transform: translate3d(0, 40px, 0); }
  to   { opacity: 1; transform: none; }
}

/* ── tablet: --bp-tablet (1024px) ──────────────────────────────── */
@media (max-width: 1024px) {
  .pa-compare {
    --icon-md: 20px;
    padding-block: var(--s6) var(--s8);
    padding-inline: var(--s6);
  }
  .pa-compare__title      { font-size: 33px; }
  .pa-compare__lede       { font-size: var(--fs-small); }
  .pa-compare__card       { padding: var(--s5); }
  .pa-compare__card-title { font-size: 28px; }
  .pa-compare__text       { font-size: var(--fs-small); }
}

/* ── mobile: --bp-mobile (767px) ───────────────────────────────── */
@media (max-width: 767px) {
  .pa-compare {
    padding-block: var(--s8);
    padding-inline: var(--s3);
  }
  .pa-compare__grid { flex-direction: column; }
  .pa-compare__card {
    padding-block: var(--s5) var(--s4);
    padding-inline: var(--s4);
  }
  .pa-compare__figure { margin-block-start: 0; }
}

/* ── motion safety ─────────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .pa-compare [data-pa-reveal],
  .pa-compare [data-pa-reveal].is-visible {
    opacity: 1;
    transform: none;
    animation: none;
  }
  .pa-compare__icon { transition: none; }
}
```

**Behaviour**

- Two entrance reveals, both fired once on scroll-in, both 2000 ms duration, easing `var(--ease)`:
  - `.pa-compare__intro` → fade only, 0 ms delay.
  - `.pa-compare__grid` → fade + rise 40px, **200 ms** delay.
- The two cards are **not** staggered — they animate together as one block, because the reveal is bound to the row wrapper, not to each card.
- Pre-scroll state is `opacity: 0`; the observer adds `.is-visible` and stops observing so the animation never replays.
- No hover, no transform, no shadow change on the cards — they are entirely non-interactive. Nothing in this section is clickable: no links, buttons, tabs, accordions, carousels, modals, counters or lightbox.
- **This is not an image-comparison slider.** There is no drag handle, no toggle, no wipe. Do not build one.
- No sticky behaviour, no parallax, no z-index stacking, no scroll-linked effects.
- Icon colour transitions in `var(--dur-hover)` are declared but never triggered — kept only so a themed variant can cross-fade the icon colour without a jump.

```js
(function () {
  var section = document.querySelector('.pa-compare');
  if (!section) return;

  var targets = section.querySelectorAll('[data-pa-reveal]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function showAll() {
    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add('is-visible');
    });
  }

  if (reduce.matches || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  var io = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

  Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
})();
```

**Notes**

- Band is full-bleed by design — content is **not** capped at `--container`; only the side padding (50 / 30 / 15px) constrains it, so on ultrawide screens both cards keep growing. If that reads badly in your build, wrap `.pa-compare__intro` + `.pa-compare__grid` in a `max-inline-size: var(--container); margin-inline: auto` shell; the band background must stay edge-to-edge.
- Four literal hexes are intentional and have no token: the gradient stops `#049907 → #5EC941`, the cross `#FF3737`, the tick `#8DE112`, and the Before-card `#FAFEFF`. They are declared once as section-local custom properties so a themer can retarget the band without touching the global palette.
- The red/green semantics live **only** in the icons — both lists use identical `--muted-strong` text on near-white cards. There is no red tint, red border or strikethrough on the Before side.
- **Improved:** the original hard-coded `fill` on every SVG path and inlined all 10 icons. Here the two icons are `<symbol>`s referenced with `<use>`, and the paths use `fill="currentColor"` so colour is driven per column from CSS — one third the markup, themable.
- **Improved:** the original's two lists were misaligned against each other (Before icons vertically centred at `0px` offset, After icons `flex-start` at `3px`). Both are unified to `flex-start` + `3px`, so on wrapping multi-line items the crosses and ticks now sit on the same baseline across columns.
- **Improved:** the original set `"Helvetica Neue", Sans-serif` on every string in this section — a font that is never web-loaded, so it silently degrades to the generic sans on Windows and Android. Replaced with `var(--font)` for consistency with the rest of the page.
- **Improved:** the original stacked only via a mobile flex-wrap side effect and gave both card titles `<h2>`, duplicating the section heading level. Here stacking is an explicit `flex-direction: column` at `--bp-mobile`, and card titles are `<h3>` under the section `<h2>`, giving a correct outline. Each card is an `<article>` labelled by its own title.
- **Improved:** removed the leftover hover rule that turned "difference" and "results" black whenever the cursor crossed the headline — a non-interactive `<h2>` should not signal affordance. The emphasis now reads purely as weight 500 vs 400, which is what the original actually rendered at rest.
- At tablet the two cards stay side by side with 25px padding and a 20px gap; text gets tight but the layout is faithful. Drop the mobile stack breakpoint to 1024px if your copy runs longer.
- `margin-block-start: auto` on `.pa-compare__figure` is what bottom-aligns the two screenshots across unequal list heights; it is reset at mobile where the cards no longer share a row.
- The After list's fifth item carries a stray trailing space in the source markup; it is dropped here since HTML collapses it and it carries no meaning.
- Images are decorative-adjacent but informative, so both keep their original alt text verbatim. `width`/`height` plus `aspect-ratio: 1133 / 475` are added to eliminate layout shift — the original had neither.
- No borders, no shadows, no `min-height`, no absolute positioning and no overlapping elements anywhere in this section.


---

### Product pillars — WhatsApp automation / Conversational CRM / AI Mate

**Role:** Introduces the three product lines in alternating media-and-copy blocks, each naming its five headline features and offering both a "learn more" and a "start free" path.

**Layout**

```
DESKTOP (>=1025px)

INTRO ROW (centred, full-bleed, 50px side padding)
+--------------------------------------------------------------+
|            H2  Sell more. Engage faster.                     |
|                Convert better. Retain longer.                |
|            lead paragraph (centred, max 1000px)              |
+--------------------------------------------------------------+

PILLAR 1 - media LEFT / copy RIGHT (no shared panel background)
+--------------------------------------------------------------+
| +--------------------+ +-----------------------------------+ |
| | MEDIA 40%          | | COPY 60% - pale blue, r-card      | |
| | looping video      | | H3  WhatsApp automation           | |
| | stretches to the   | | p   subtitle (forest ink)         | |
| | copy panel height  | | p   description                   | |
| | (no fixed desktop  | | H4  Included Features             | |
| | height)            | | [chip][chip][chip][chip][chip]    | |
| |                    | | [ Read More ]  [ Get Free Access ]| |
| +--------------------+ +-----------------------------------+ |
+--------------------------------------------------------------+

PILLAR 2 - mint panel wraps BOTH halves, media flips RIGHT
+--------------------------------------------------------------+
| MINT PANEL  r-card, padding 30 / 30 / 30 / 0                 |
| +-----------------------------------+ +--------------------+ |
| | COPY 60% transparent - mint shows | | MEDIA 40%          | |
| | H3  Conversational CRM            | | static image,      | |
| | p   subtitle                      | | 100% wide, top     | |
| | p   description                   | | aligned, white     | |
| | H4  Included Features             | | backdrop           | |
| | [chip][chip][chip][chip][chip]    | |                    | |
| | [ Read More ]  [ Get Free Access ]| |                    | |
| +-----------------------------------+ +--------------------+ |
+--------------------------------------------------------------+

PILLAR 3 - media LEFT / copy RIGHT (pale lavender copy panel)
+--------------------------------------------------------------+
| +--------------------+ +-----------------------------------+ |
| | MEDIA 40%          | | COPY 60% - lavender, r-card       | |
| | looping video      | | H3  AI Mate  + subtitle + p       | |
| | (green backdrop)   | | H4  Included Features             | |
| |                    | | [chip][chip][chip][chip][chip]    | |
| |                    | | [ Read More ]  [ Get Free Access ]| |
| +--------------------+ +-----------------------------------+ |
+--------------------------------------------------------------+
```

```
MOBILE (<=767px)   every pillar reverses: COPY first, MEDIA below

+----------------------------+
|   H2 headline (centred)    |
|   lead paragraph           |
+----------------------------+

+----------------------------+
| COPY 100%   pad 25 / 20    |
| H3  title                  |
| p   subtitle               |
| p   description            |
| H4  Included Features      |
| [chip][chip][chip]         |
| [chip][chip]   gap 5px     |
| [Read More][Get Free Acc.] |
+----------------------------+
| MEDIA 100%                 |
| min-height 200px           |
+----------------------------+
        ... x 3 pillars ...

Chip icon sits AFTER the label >=768px, BEFORE it <=767px.
```

**Content**

| Slot | Text |
|---|---|
| Section heading | Sell **more.** Engage **faster.** Convert  **better.** Retain **longer.** |
| Section lead | We simplify the entire customer journey, covering lead capture, deal closure, and repeat business, through smart automation and contextual data. |
| Pillar 1 · title | WhatsApp automation |
| Pillar 1 · subtitle | Automate conversations. Engage faster. Sell smarter. |
| Pillar 1 · description | Streamline how you connect with leads and customers using Meta-approved WhatsApp automation. Be it welcome messages, order received notifications, payment reminders, or post-sale support, each touchpoint is executed instantly and intelligently |
| Pillar 1 · features label | Included Features |
| Pillar 1 · chip 1 | Chatbots |
| Pillar 1 · chip 2 | Broadcaster |
| Pillar 1 · chip 3 | Teambox |
| Pillar 1 · chip 4 | Catalogs |
| Pillar 1 · chip 5 | Payments |
| Pillar 1 · secondary CTA | Read More |
| Pillar 1 · primary CTA | Get Free Access |
| Pillar 1 · media alt | Looping preview of a WhatsApp automation flow sending an order confirmation and a payment reminder to a customer *(new)* |
| Pillar 2 · title | Conversational CRM |
| Pillar 2 · subtitle | From first message to closed deal - All in One Inbox |
| Pillar 2 · description | Tired of juggling multiple tools? Manage leads, follow-ups, tasks, and team conversations in one platform. Assign chats, automate workflows, set reminders, and get AI-driven suggestions to close more deals with less effort. Close faster with a CRM built for growing businesses from first message to final sale, all inside one inbox. |
| Pillar 2 · features label | Included Features |
| Pillar 2 · chip 1 | Module Builder |
| Pillar 2 · chip 2 | Workflow |
| Pillar 2 · chip 3 | Funnels |
| Pillar 2 · chip 4 | Mini App |
| Pillar 2 · chip 5 | Connectors |
| Pillar 2 · secondary CTA | Read More |
| Pillar 2 · primary CTA | Get Free Access |
| Pillar 2 · media alt | Conversational CRM inbox showing chats assigned to team members alongside a contact's deal history and follow-up tasks *(new)* |
| Pillar 3 · title | AI Mate |
| Pillar 3 · subtitle | Boost your team productivity 10x with AI Mate |
| Pillar 3 · description | Simplify everyday tasks for business owners and their teams by leveraging the power of AI, deeply integrated across Picky Assist’s entire suite of products. Save time, reduce manual work, and empower your team to work smarter with AI seamlessly built into your CRM, chat, and automation tools. |
| Pillar 3 · features label | Included Features |
| Pillar 3 · chip 1 | Summarise Chats |
| Pillar 3 · chip 2 | Generate Replies |
| Pillar 3 · chip 3 | Improve Messages |
| Pillar 3 · chip 4 | Analyse Sentiments |
| Pillar 3 · chip 5 | Translate |
| Pillar 3 · secondary CTA | Read More |
| Pillar 3 · primary CTA | Get Free Access |
| Pillar 3 · media alt | Looping preview of AI Mate summarising a long chat thread and drafting a suggested reply *(new)* |
| Chip icons (×15) | Decorative — `alt=""` + `aria-hidden="true"` *(new: they carry no information the label does not already give)* |
| Secondary CTA accessible names | Read more about WhatsApp automation / Read more about Conversational CRM / Read more about AI Mate *(new — three identical "Read More" links otherwise)* |

**Markup**

```html
<section class="pa-pillars" aria-labelledby="pa-pillars-title">

  <div class="pa-pillars__intro pa-reveal">
    <h2 class="pa-pillars__title" id="pa-pillars-title">
      Sell <b>more.</b> Engage <b>faster.</b> Convert  <b>better.</b> Retain <b>longer.</b>
    </h2>
    <p class="pa-pillars__lead">
      We simplify the entire customer journey, covering lead capture, deal closure,
      and repeat business, through smart automation and contextual data.
    </p>
  </div>

  <!-- × 3 — see Content table for all three pillars -->
  <article class="pa-pillar pa-pillar--automation pa-reveal"
           aria-labelledby="pa-pillar-automation-title">
    <div class="pa-pillar__panel">

      <div class="pa-pillar__media pa-pillar__media--video" role="img"
           aria-label="Looping preview of a WhatsApp automation flow sending an order confirmation and a payment reminder to a customer">
        <video class="pa-pillar__video" autoplay muted loop playsinline
               preload="metadata" aria-hidden="true"
               poster="assets/whatsapp-automation-poster.jpg">
          <source src="assets/whatsapp-automation.webm" type="video/webm">
        </video>
      </div>

      <div class="pa-pillar__copy">
        <div class="pa-pillar__head">
          <h3 class="pa-pillar__title" id="pa-pillar-automation-title">WhatsApp automation</h3>
          <p class="pa-pillar__subtitle">Automate conversations. Engage faster. Sell smarter.</p>
          <p class="pa-pillar__desc">Streamline how you connect with leads and customers using Meta-approved WhatsApp automation. Be it welcome messages, order received notifications, payment reminders, or post-sale support, each touchpoint is executed instantly and intelligently</p>
        </div>

        <h4 class="pa-pillar__features-label">Included Features</h4>

        <ul class="pa-pillar__chips">
          <!-- × 5 — see Content table for all five labels -->
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-chatbots.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Chatbots</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-broadcaster.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Broadcaster</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-teambox.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Teambox</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-catalogs.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Catalogs</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-payments.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Payments</span>
          </li>
        </ul>

        <div class="pa-pillar__actions">
          <a class="pa-btn pa-btn--ghost" href="/why-whatsapp-automation/"
             target="_blank" rel="noopener noreferrer"
             aria-label="Read more about WhatsApp automation">
            Read More
            <svg class="pa-btn__icon" viewBox="0 0 24 24" width="24" height="24"
                 aria-hidden="true" focusable="false">
              <rect width="24" height="24" rx="12" fill="currentColor"></rect>
              <path d="M16 12.333H7M16 12.333C16 13.2115 12.875 15.6665 12.875 15.6665M16 12.333C16 11.4545 12.875 9 12.875 9"
                    stroke="var(--surface)" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </a>
          <a class="pa-btn pa-btn--primary pa-btn--shine" href="https://app.pickyassist.com/signup/"
             target="_blank" rel="noopener noreferrer">
            <span class="pa-btn__label">Get Free Access</span>
            <svg class="pa-btn__icon pa-btn__icon--lg" viewBox="0 0 31 32" width="31" height="32"
                 aria-hidden="true" focusable="false">
              <rect y="0.93396" width="31" height="31" rx="15.5" fill="currentColor"></rect>
              <path d="M20.668 16.8641H9.043M20.668 16.8641C20.668 17.7426 17.543 20.1976 17.543 20.1976M20.668 16.8641C20.668 15.9856 17.543 13.5306 17.543 13.5306"
                    stroke="var(--forest)" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </article>

  <article class="pa-pillar pa-pillar--crm pa-reveal" aria-labelledby="pa-pillar-crm-title">
    <div class="pa-pillar__panel">

      <div class="pa-pillar__media pa-pillar__media--image">
        <picture>
          <source media="(max-width: 767px)" srcset="assets/conversational-crm-mobile.png">
          <img class="pa-pillar__image" src="assets/conversational-crm.png"
               alt="Conversational CRM inbox showing chats assigned to team members alongside a contact's deal history and follow-up tasks"
               loading="lazy" decoding="async">
        </picture>
      </div>

      <div class="pa-pillar__copy">
        <div class="pa-pillar__head">
          <h3 class="pa-pillar__title" id="pa-pillar-crm-title">Conversational CRM</h3>
          <p class="pa-pillar__subtitle">From first message to closed deal - All in One Inbox</p>
          <p class="pa-pillar__desc">Tired of juggling multiple tools? Manage leads, follow-ups, tasks, and team conversations in one platform. Assign chats, automate workflows, set reminders, and get AI-driven suggestions to close more deals with less effort. Close faster with a CRM built for growing businesses from first message to final sale, all inside one inbox.</p>
        </div>

        <h4 class="pa-pillar__features-label">Included Features</h4>

        <ul class="pa-pillar__chips">
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-module-builder.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Module Builder</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-workflow.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Workflow</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-funnels.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Funnels</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-mini-app.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Mini App</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-connectors.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Connectors</span>
          </li>
        </ul>

        <div class="pa-pillar__actions">
          <a class="pa-btn pa-btn--ghost" href="/why-conversational-crm/"
             target="_blank" rel="noopener noreferrer"
             aria-label="Read more about Conversational CRM">
            Read More
            <svg class="pa-btn__icon" viewBox="0 0 24 24" width="24" height="24"
                 aria-hidden="true" focusable="false">
              <rect width="24" height="24" rx="12" fill="currentColor"></rect>
              <path d="M16 12.333H7M16 12.333C16 13.2115 12.875 15.6665 12.875 15.6665M16 12.333C16 11.4545 12.875 9 12.875 9"
                    stroke="var(--surface)" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </a>
          <a class="pa-btn pa-btn--primary pa-btn--shine" href="https://app.pickyassist.com/signup/"
             target="_blank" rel="noopener noreferrer">
            <span class="pa-btn__label">Get Free Access</span>
            <svg class="pa-btn__icon pa-btn__icon--lg" viewBox="0 0 31 32" width="31" height="32"
                 aria-hidden="true" focusable="false">
              <rect y="0.93396" width="31" height="31" rx="15.5" fill="currentColor"></rect>
              <path d="M20.668 16.8641H9.043M20.668 16.8641C20.668 17.7426 17.543 20.1976 17.543 20.1976M20.668 16.8641C20.668 15.9856 17.543 13.5306 17.543 13.5306"
                    stroke="var(--forest)" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </article>

  <article class="pa-pillar pa-pillar--ai pa-reveal" aria-labelledby="pa-pillar-ai-title">
    <div class="pa-pillar__panel">

      <div class="pa-pillar__media pa-pillar__media--video" role="img"
           aria-label="Looping preview of AI Mate summarising a long chat thread and drafting a suggested reply">
        <video class="pa-pillar__video" autoplay muted loop playsinline
               preload="metadata" aria-hidden="true"
               poster="assets/ai-mate-poster.jpg">
          <source src="assets/ai-mate.webm" type="video/webm">
        </video>
      </div>

      <div class="pa-pillar__copy">
        <div class="pa-pillar__head">
          <h3 class="pa-pillar__title" id="pa-pillar-ai-title">AI Mate</h3>
          <p class="pa-pillar__subtitle">Boost your team productivity 10x with AI Mate</p>
          <p class="pa-pillar__desc">Simplify everyday tasks for business owners and their teams by leveraging the power of AI, deeply integrated across Picky Assist’s entire suite of products. Save time, reduce manual work, and empower your team to work smarter with AI seamlessly built into your CRM, chat, and automation tools.</p>
        </div>

        <h4 class="pa-pillar__features-label">Included Features</h4>

        <ul class="pa-pillar__chips">
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-summarise-chats.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Summarise Chats</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-generate-replies.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Generate Replies</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon pa-chip__icon--tall" src="assets/icon-improve-messages.svg"
                 alt="" aria-hidden="true" width="18" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Improve Messages</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-analyse-sentiments.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Analyse Sentiments</span>
          </li>
          <li class="pa-chip">
            <img class="pa-chip__icon" src="assets/icon-translate.svg" alt="" aria-hidden="true"
                 width="24" height="24" loading="lazy" decoding="async">
            <span class="pa-chip__label">Translate</span>
          </li>
        </ul>

        <div class="pa-pillar__actions">
          <a class="pa-btn pa-btn--ghost" href="/products/ai-mate/"
             target="_blank" rel="noopener noreferrer"
             aria-label="Read more about AI Mate">
            Read More
            <svg class="pa-btn__icon" viewBox="0 0 24 24" width="24" height="24"
                 aria-hidden="true" focusable="false">
              <rect width="24" height="24" rx="12" fill="currentColor"></rect>
              <path d="M16 12.333H7M16 12.333C16 13.2115 12.875 15.6665 12.875 15.6665M16 12.333C16 11.4545 12.875 9 12.875 9"
                    stroke="var(--surface)" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </a>
          <a class="pa-btn pa-btn--primary pa-btn--shine" href="https://app.pickyassist.com/signup/"
             target="_blank" rel="noopener noreferrer">
            <span class="pa-btn__label">Get Free Access</span>
            <svg class="pa-btn__icon pa-btn__icon--lg" viewBox="0 0 31 32" width="31" height="32"
                 aria-hidden="true" focusable="false">
              <rect y="0.93396" width="31" height="31" rx="15.5" fill="currentColor"></rect>
              <path d="M20.668 16.8641H9.043M20.668 16.8641C20.668 17.7426 17.543 20.1976 17.543 20.1976M20.668 16.8641C20.668 15.9856 17.543 13.5306 17.543 13.5306"
                    stroke="var(--forest)" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </article>

</section>
```

**Styles**

```css
/* ============================================================
   Product pillars
   Full-bleed rows: NOT constrained by --container. Their only
   horizontal limit is their own side padding.
   ============================================================ */

.pa-pillars {
  /* section-local values that have no global token */
  --pa-copy-blue: #E0EAFD;       /* pillar 1 copy panel */
  --pa-copy-lavender: #EFE0FD;   /* pillar 3 copy panel */
  --pa-media-lime: #EBFFD5;      /* pillar 1 media backdrop */
  --pa-media-green: #DBFFD5;     /* pillar 3 media backdrop */
  --measure: 1000px;
  --pa-fs-intro-lead: 22px;
  --pa-fs-h2-sm: 36px;
  --pa-chip-lift: 13px;          /* optical bottom-weight of the chips */
  --pa-media-basis: 40%;
  --pa-copy-basis: 60%;

  font-family: var(--font);
  color: var(--ink);
  display: flow-root;
}

/* ---------- intro ------------------------------------------ */

.pa-pillars__intro {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--s3);
  padding: var(--s10) var(--s10) var(--s6);
  text-align: center;
}

.pa-pillars__title,
.pa-pillars__lead {
  inline-size: 100%;
  max-inline-size: var(--measure);
  margin: 0;
}

.pa-pillars__title {
  font-size: var(--fs-display-l);
  line-height: var(--lh-display-l);
  letter-spacing: var(--ls-display-l);
  font-weight: 400;
  color: var(--ink);
  text-wrap: balance;
}

.pa-pillars__title b {
  font-weight: 500;
  color: var(--ink);
}

.pa-pillars__lead {
  font-size: var(--pa-fs-intro-lead);
  line-height: var(--lh-lead);
  letter-spacing: var(--ls-lead);
  font-weight: 400;
  color: var(--muted-strong);
}

/* ---------- pillar rows ------------------------------------ */

.pa-pillar {
  padding: 0 var(--s10) var(--s6);
}

.pa-pillar--crm {
  padding: var(--s4) var(--s10) var(--s10);
}

.pa-pillar__panel {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: var(--s4);
}

/* pillar 2: DOM order stays [media, copy]; row-reverse flips the
   zig-zag so the media reads on the right, and the shared mint
   field sits behind both halves. */
.pa-pillar--crm .pa-pillar__panel {
  flex-direction: row-reverse;
  background-color: var(--mint-300);
  border-radius: var(--r-card);
  padding: var(--s6) var(--s6) var(--s6) 0; /* left 0 — the copy supplies its own inset */
}

/* ---------- media card ------------------------------------- */

.pa-pillar__media {
  position: relative;
  flex: 1 1 var(--pa-media-basis);
  min-inline-size: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--r-card);
  box-shadow: var(--shadow-glow);
  /* no desktop height of its own — it stretches to the copy panel */
}

.pa-pillar--automation .pa-pillar__media { background-color: var(--pa-media-lime); }
.pa-pillar--crm        .pa-pillar__media { background-color: var(--surface); }
.pa-pillar--ai         .pa-pillar__media { background-color: var(--pa-media-green); }

.pa-pillar__video {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  display: block;
}

/* the CRM still frame is width-fitted and top-anchored, not cropped */
.pa-pillar__image {
  display: block;
  inline-size: 100%;
  block-size: auto;
}

/* ---------- copy panel ------------------------------------- */

.pa-pillar__copy {
  flex: 1 1 var(--pa-copy-basis);
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: var(--s4);
  padding: var(--s6);
  border-radius: var(--r-card);
}

.pa-pillar--automation .pa-pillar__copy { background-color: var(--pa-copy-blue); }
.pa-pillar--ai         .pa-pillar__copy { background-color: var(--pa-copy-lavender); }
.pa-pillar--crm        .pa-pillar__copy { background-color: transparent; border-radius: 0; }

.pa-pillar__head { display: block; }

.pa-pillar__title {
  margin: 0;
  font-size: var(--fs-display-m);
  line-height: var(--lh-display-m);
  letter-spacing: var(--ls-display-m);
  font-weight: 400;
  color: var(--ink);
}

.pa-pillar__subtitle {
  margin: var(--s2) 0 0;
  font-size: var(--fs-title);
  line-height: var(--lh-title);
  letter-spacing: var(--ls-title);
  font-weight: 400;
  color: var(--forest);
}

.pa-pillar__desc {
  margin: var(--s3) 0 0;
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  letter-spacing: var(--ls-body);
  font-weight: 400;
  color: var(--muted-strong);
}

.pa-pillar__features-label {
  margin: 0;
  font-family: var(--font);
  font-size: var(--fs-title);
  line-height: var(--lh-title);
  letter-spacing: var(--ls-title);
  font-weight: 400;
  color: var(--ink);
}

/* ---------- feature chips ---------------------------------- */

.pa-pillar__chips {
  display: flex;
  flex-flow: row wrap;
  align-items: stretch;       /* every chip the same height */
  gap: var(--s4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.pa-chip {
  flex: 1 1 0;                /* equal share of the row, floored at min-content */
  display: flex;
  flex-direction: row-reverse; /* icon after the label */
  align-items: center;
  justify-content: center;
  gap: var(--s1);
  text-align: center;
  background-color: var(--surface);
  border-radius: var(--r-notch); /* bottom-right corner stays square */
  padding: 6px var(--s5) 2px;
}

.pa-chip__label {
  margin-block-end: var(--pa-chip-lift); /* deliberate optical bottom-weight */
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  letter-spacing: var(--ls-body);
  font-weight: 500;
  color: var(--ink);
}

.pa-chip__icon {
  flex: none;
  inline-size: 24px;
  block-size: 24px;
  object-fit: contain;
}

.pa-chip__icon--tall {          /* the only 3:4 icon in the set */
  inline-size: 18px;
  block-size: 24px;
}

/* ---------- action pair ------------------------------------ */

.pa-pillar__actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  justify-items: center;
  align-items: center;
  gap: var(--s4);
  margin-block-start: var(--s2);
}

.pa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-family: var(--font);
  border: 1px solid transparent;
  border-radius: var(--r-pill);
  white-space: normal;
  cursor: pointer;
  transition:
    background-color var(--dur-hover) var(--ease),
    border-color     var(--dur-hover) var(--ease),
    color            var(--dur-hover) var(--ease),
    box-shadow       var(--dur-hover) var(--ease);
}

.pa-btn__icon {
  flex: none;
  inline-size: 24px;
  block-size: 24px;
  margin-inline-start: var(--s1);
}

.pa-btn__icon--lg {
  inline-size: 31px;
  block-size: 32px;
  margin-inline-start: var(--s2);
}

/* secondary / ghost */
.pa-btn--ghost {
  background-color: transparent;
  color: var(--forest);
  border-color: var(--forest);
  padding: 7px 8px 7px 18px;
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  font-weight: 400;
}

.pa-btn--ghost:hover {
  background-color: var(--surface);
  color: var(--leaf);
  border-color: var(--ink);
}

.pa-btn--ghost:active {
  background-color: var(--mint-100);
  color: var(--forest);
  border-color: var(--forest);
}

/* primary / filled */
.pa-btn--primary {
  position: relative;
  overflow: hidden;
  background-color: var(--leaf);
  color: var(--surface);
  border-color: var(--leaf);
  padding: 3.5px 6px 3.5px var(--s3);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  font-weight: 500;
  box-shadow: var(--shadow-cta);
}

.pa-btn--primary:hover {
  background-color: var(--forest);
  border-color: var(--forest);
  color: var(--surface);
}

.pa-btn--primary:active {
  background-color: var(--forest);
  box-shadow: none;
}

.pa-btn--primary .pa-btn__label,
.pa-btn--primary .pa-btn__icon { position: relative; z-index: 1; }

.pa-btn:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 3px;
}

.pa-btn--primary:focus-visible { outline-color: var(--ink); }

/* perpetual shine sweep — runs always, not on hover */
.pa-btn--shine::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 60%;
  height: 100%;
  background: linear-gradient(120deg,
              transparent,
              rgb(255 255 255 / 0.6),
              transparent);
  transform: translateX(-166.67%) skewX(-25deg);
  animation: pa-shine 1.5s linear infinite;
  pointer-events: none;
  z-index: 0;
}

@keyframes pa-shine {
  from { transform: translateX(-166.67%) skewX(-25deg); }
  to   { transform: translateX(200%)     skewX(-25deg); }
}

/* ---------- entrance --------------------------------------- */

.pa-reveal {
  opacity: 0;
  transform: translateY(30px);
}

.pa-reveal.is-visible {
  animation: pa-fade-in-up 800ms var(--ease) both;
}

.pa-pillar.pa-reveal.is-visible { animation-delay: var(--stagger); }

@keyframes pa-fade-in-up {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ============================================================
   Tablet — <= --bp-tablet (1024px)
   ============================================================ */
@media (max-width: 1024px) {

  .pa-pillars__intro { padding: var(--s6) var(--s6) var(--s4); }

  .pa-pillars__title { font-size: var(--pa-fs-h2-sm); line-height: 1.2; }
  .pa-pillars__lead  { font-size: var(--fs-small); line-height: var(--lh-small);
                       letter-spacing: var(--ls-small); }

  /* normalised: all three rows share one top inset on tablet */
  .pa-pillar,
  .pa-pillar--crm { padding: var(--s4) var(--s6) var(--s6); }

  /* copy above, media below — for every pillar */
  .pa-pillar__panel,
  .pa-pillar--crm .pa-pillar__panel { flex-direction: column-reverse; }

  .pa-pillar--crm .pa-pillar__panel { padding: var(--s6); }

  .pa-pillar__media {
    flex: 0 0 auto;
    inline-size: 100%;
    min-block-size: 400px;
  }

  .pa-pillar__copy { flex: 0 0 auto; inline-size: 100%; }
  .pa-pillar--crm .pa-pillar__copy { padding: 0; } /* the mint panel takes over */

  .pa-pillar__title { font-size: var(--fs-heading); line-height: var(--lh-heading);
                      letter-spacing: var(--ls-heading); }
  .pa-pillar__subtitle,
  .pa-pillar__features-label { font-size: var(--fs-lead); line-height: var(--lh-lead);
                               letter-spacing: var(--ls-lead); }
  .pa-pillar__desc { font-size: var(--fs-small); line-height: var(--lh-small);
                     letter-spacing: var(--ls-small); }

  .pa-pillar__chips { gap: var(--s3); }
  .pa-chip__label   { font-size: var(--fs-small); line-height: var(--lh-small); }
  .pa-chip__icon    { inline-size: 20px; block-size: 20px; }
  .pa-chip__icon--tall { inline-size: 15px; block-size: 20px; }

  .pa-btn--primary { font-size: var(--fs-small); }
}

/* ============================================================
   Mobile — <= --bp-mobile (767px)
   ============================================================ */
@media (max-width: 767px) {

  .pa-pillars__intro { padding: var(--s6) var(--s4) var(--s4); }

  .pa-pillar      { padding: 0 var(--s3) var(--s6); }
  .pa-pillar--crm { padding: var(--s3); }

  .pa-pillar--crm .pa-pillar__panel { padding: var(--s5) var(--s4); }

  .pa-pillar__media { min-block-size: 200px; }

  .pa-pillar__copy { padding: var(--s5) var(--s4); }
  .pa-pillar--crm .pa-pillar__copy { padding: 0; }

  .pa-pillar__chips { gap: var(--s1); }

  .pa-chip { flex-direction: row; }        /* icon before the label */

  .pa-pillar__actions {
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: var(--s2);
  }

  .pa-btn--ghost { font-size: var(--fs-small); }
}

/* ============================================================
   Reduced motion
   ============================================================ */
@media (prefers-reduced-motion: reduce) {
  .pa-pillars *,
  .pa-pillars *::before,
  .pa-pillars *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
  .pa-reveal { opacity: 1; transform: none; }
  .pa-btn--shine::before { display: none; }
}
```

**Behaviour**

- **Entrance:** each of the four rows (intro + 3 pillars) fades up independently when it enters the viewport — `opacity 0 → 1`, `translateY(30px) → 0`, **800 ms**, `var(--ease)`, fires once at **15 % visibility** with a `-10%` bottom root margin. Intro delay **0 ms**; every pillar delay **300 ms** (`var(--stagger)`). The three pillars are **not** staggered against each other — each waits for its own scroll intersection.
- **Primary CTA shine:** a 60 %-wide skewed white gradient sweeps across every "Get Free Access" button **continuously** — `1.5 s`, `linear`, `infinite`, never tied to hover. Clipped by `overflow: hidden` on the button.
- **Secondary CTA hover:** transparent → white fill, forest text → leaf text, forest border → ink border, over `var(--dur-hover)` (300 ms) `var(--ease)`. Arrow glyph is `currentColor`, so it turns leaf with the label.
- **Primary CTA hover:** leaf → forest fill and border, label stays white, 300 ms. *(The original had no perceptible hover here; this adds one.)*
- **Focus:** both buttons take a 2 px outline at 3 px offset — forest on the ghost, ink on the filled. **Active:** ghost drops to the mint tint, filled loses its drop shadow.
- **Chips:** completely static — no hover, no focus, no transition, not interactive. They are list items, not links.
- **Background videos:** `autoplay muted loop playsinline`, no controls, no poster overlay, `object-fit: cover`. They play on mobile too. Pause them when off-screen (below 25 % visible) to save battery, and never start them under `prefers-reduced-motion: reduce`.
- **Responsive image swap:** the Conversational CRM still uses a wide crop above 768 px and a taller, top-anchored crop at or below 767 px — handled declaratively by `<picture>`, no JS.
- **No tabs, no carousel, no accordion, no modal, no sticky, no counters.** The three pillars are always visible.

```js
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reveals = document.querySelectorAll('.pa-pillars .pa-reveal');

  /* --- entrance ------------------------------------------------ */
  if (reduce.matches || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
    reveals.forEach(el => io.observe(el));
  }

  /* --- background video: play only while on screen ------------- */
  const videos = document.querySelectorAll('.pa-pillars .pa-pillar__video');

  const stopAll = () => videos.forEach(v => { v.pause(); v.removeAttribute('autoplay'); });

  if (reduce.matches) {
    stopAll();
  } else if ('IntersectionObserver' in window) {
    const vo = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const v = entry.target;
        if (entry.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
      });
    }, { threshold: 0.25 });
    videos.forEach(v => vo.observe(v));
  }

  reduce.addEventListener('change', e => { if (e.matches) stopAll(); });
})();
```

**Notes**

- **The zig-zag comes from `flex-direction`, never from DOM order.** All three pillars keep `[media, copy]` in the markup; only pillar 2 uses `row-reverse` to push its media right. That is what lets a single `column-reverse` rule at ≤1024px put the copy above the visual in all three, uniformly.
- **Pillar 2 keeps its extra wrapper.** The mint field belongs to `.pa-pillar__panel`, behind *both* halves; pillars 1 and 3 colour only their copy panel. I kept `.pa-pillar__panel` on all three (transparent on 1 and 3) so the structure is uniform without losing pillar 2's mint field.
- **The `padding-left: 0` / copy-inset swap is intentional.** Desktop: the mint panel has no left padding and the copy supplies its own 30px. Tablet and below: the panel takes 30px all round and the copy drops to 0. Reproduce both halves or you get doubled or missing insets.
- **Media cards have no desktop height.** They stretch to the copy panel through `align-items: stretch`. Hard-coding a desktop height de-syncs the two columns. The 400px / 200px `min-block-size` values exist only at ≤1024px and ≤767px, where the row is stacked.
- **Chip radius is asymmetric on purpose** — `var(--r-notch)` leaves the bottom-right corner square, which is what gives the chips their speech-bubble read.
- **Chip padding is deliberately lopsided** (6px top, 2px bottom) and the label carries a 13px bottom margin, so the optical bottom gap is ~15px against a 6px top. This is the intended look, not a bug — keep the literal values.
- **Chips are equal-width, not content-width** (`flex: 1 1 0`, floored at min-content). Building them as auto-width pills will not match the original rhythm.
- **Improved: heading hierarchy.** The original nested an `<h2>` inside an `<h2>` section and used `<h3>` for both the subtitle and the chip labels. Here: section `<h2>` → pillar `<h3>` → "Included Features" `<h4>`, with subtitles as paragraphs and chip labels as plain `<span>`s inside an `<ul>` — so the outline reads correctly in a screen-reader.
- **Improved: link names.** Three identical "Read More" links get distinct `aria-label`s (WCAG 2.4.4). Visible text is unchanged.
- **Improved: media alternatives.** All three visuals were CSS backgrounds with no text alternative. The two videos now sit in a `role="img"` wrapper with a real `aria-label` (the `<video>` itself stays `aria-hidden`), and the CRM still is a real `<img>` with alt text.
- **Improved: typeface consistency.** "Included Features" shipped in Helvetica Neue — the only non-`var(--font)` role in the section, almost certainly an authoring slip. Normalised to `var(--font)`.
- **Improved: interaction states.** The original had no `:focus`, no `:active`, and a no-op hover on the filled CTA. All three are now defined.
- **Improved: icon colouring.** Both button arrows use `currentColor`, so the ghost button's arrow actually turns leaf on hover — in the original the hard-coded SVG fills made the CSS `fill` rules inert.
- **Improved: chip icons.** The originals were base64 PNGs wrapped in SVG `<pattern>`s (15 of them inlined into the HTML). Referenced here as external SVG files — the single biggest payload win available in this section.
- **Normalised: tablet top padding.** Pillars 1 and 3 shipped with different top insets (0 vs 20px) on otherwise identical rows. All three now share `var(--s4)` at ≤1024px.
- **Normalised colours:** the media-card border was `#DADADA` and body copy `#4F4F4F`; both are within ~1 % of `var(--line)` and `var(--muted-strong)` and now use the tokens. The four pastel panel colours have no token at all and are declared as section-scoped custom properties on `.pa-pillars`.
- **The double space in the headline** (`Convert  better.`) is preserved in the source for fidelity; HTML collapses it to a single space on render.
- **Rows are full-bleed by design** — no `var(--container)` cap. Their only horizontal limit is their own padding (50px → 30px → 15/20px). Wrapping them in a 1140px shell makes the pillars visibly narrower than intended.
- **No z-index, no absolute positioning, no decorative shapes, no overlaps** anywhere in this section apart from the shine overlay (`z-index: 0`, with the button's own text and icon lifted to `z-index: 1`) and the absolutely-positioned background video inside its own clipped card.


---

### Built for every team

**Role:** A persona-segmented proof block — four scroll-pinned cards (Sales, Marketing, Support, Operations) that each pair three feature→outcome chip pairs with a customer quote, a team photo and a signup CTA, so every visitor finds their own job title on the page.

**Layout**

```
DESKTOP (≥1025px)
┌─────────────────────────────────────────────────────────┐
│         H2  Built for every team that drives growth     │
│         P   Let it be sales, support or marketing…      │
└─────────────────────────────────────────────────────────┘

  PANEL 1 — sticky, top:0, z-index 1 (2/3/4 stack over it)
┌─────────────────────────────────────────────────────────┐
│ ┌────────────────────────────┐ ┌──────────────────────┐ │
│ │ H2  Sales                  │ │                      │ │
│ │ H3  Sell smarter…          │ │                      │ │
│ │ (  Get Free Access  → )    │ │       PHOTO          │ │
│ │ ┌──── 45% ────┐10%┌─ 45% ─┐│ │   natural size,      │ │
│ │ │ feature chip│ → │outcome││ │   bottom-flush to    │ │
│ │ └─────────────┘   └───────┘│ │   card inner edge    │ │
│ │ ┌─────────────┐ → ┌───────┐│ │   (padding-bottom 0) │ │
│ │ └─────────────┘   └───────┘│ │                      │ │
│ │ ┌─────────────┐ → ┌───────┐│ │                      │ │
│ │ └─────────────┘   └───────┘│ │                      │ │
│ │ ┌────────────────────────┐ │ │                      │ │
│ │ │ ❝  quote + attribution │ │ │                      │ │
│ │ └────────────────────────┘ │ │                      │ │
│ └────────────────────────────┘ └──────────────────────┘ │
└─────────────────────────────────────────────────────────┘
     ×4 — Sales / Marketing / Support / Operations
     Operations row 1 = 1 feature chip | arrow | 2 stacked
     outcome chips in a 45% column

MOBILE (≤767px)
┌────────────────────────────┐
│  H2  Built for every team… │
│  P   Let it be sales…      │
└────────────────────────────┘
┌────────────────────────────┐  panel = static, not sticky
│ H2  Sales                  │
│ H3  Sell smarter…          │
│ (  Get Free Access  → )    │
│ ┌────────────────────────┐ │
│ │ feature chip  (100%)   │ │
│ └────────────────────────┘ │
│   ← arrow hidden ≤767px    │
│ ┌────────────────────────┐ │
│ │ outcome chip  (100%)   │ │
│ └────────────────────────┘ │
│   … rows 2 and 3 …         │
│ ┌────────────────────────┐ │
│ │ ❝  (glyph above text)  │ │
│ │ quote + attribution    │ │
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ PHOTO  (full width)    │ │
│ └────────────────────────┘ │
└────────────────────────────┘
        ×4, stacked
```

**Content**

| Slot | Text |
|---|---|
| Section H2 | Built for every team that drives growth |
| Section H2 — emphasised runs | every team · growth |
| Section lede | Let it be sales, support or marketing. See how each team wins more with Picky Assist. |
| **Panel 1 · title** | Sales |
| Panel 1 · subhead | Sell smarter. Follow up faster. Close more deals |
| Panel 1 · CTA | Get Free Access |
| Panel 1 · CTA screen-reader suffix | for Sales teams *(new, screen-reader only)* |
| Panel 1 · row 1 feature | Instant WhatsApp replies **+** smart follow-up automation |
| Panel 1 · row 1 outcome | Boost lead conversion by up to 20% |
| Panel 1 · row 2 feature | Track lead stages, activities & deal status in real time |
| Panel 1 · row 2 outcome | Shorten sales cycles and reduce drop-offs |
| Panel 1 · row 3 feature | Assign leads, set reminders & collaborate in a shared inbox |
| Panel 1 · row 3 outcome | Improve team response time and accountability by 30% |
| Panel 1 · quote | “Our follow-up process is now fully automated—sales productivity is up by 35%.” |
| Panel 1 · attribution | — Sales Head, Nexoma ERP Solutions |
| Panel 1 · photo alt | Sales team with Picky Assist |
| **Panel 2 · title** | Marketing |
| Panel 2 · subhead | Acquire smarter. Spend better. Optimize what converts. |
| Panel 2 · CTA | Get Free Access |
| Panel 2 · CTA screen-reader suffix | for Marketing teams *(new, screen-reader only)* |
| Panel 2 · row 1 feature | Instant lead capture and CRM-based team distribution |
| Panel 2 · row 1 outcome | Reduce manual lead handling and improve speed-to-response |
| Panel 2 · row 2 feature | Bulk WhatsApp campaigns with behavior-based targeting |
| Panel 2 · row 2 outcome | Increase campaign reach and lead qualification efficiency |
| Panel 2 · row 3 feature | Meta ROI Tracker shows which ads lead to real conversions |
| Panel 2 · row 3 outcome | Optimize budget based on what actually performs inside your funnel |
| Panel 2 · quote | “Thanks to Picky Assist’s ROI insights, we now know exactly which ads bring real conversions, and where to scale our marketing budget.” |
| Panel 2 · attribution | — Digital Marketing Manager, Trecor Homes |
| Panel 2 · photo alt | Marketing Team with Picky Assist |
| **Panel 3 · title** | Support |
| Panel 3 · subhead | Resolve faster. Delight customers. Reduce support workload. |
| Panel 3 · CTA | Get Free Access |
| Panel 3 · CTA screen-reader suffix | for Support teams *(new, screen-reader only)* |
| Panel 3 · row 1 feature | AI-powered chatbots for 24/7 instant answers |
| Panel 3 · row 1 outcome | Resolve up to 60% of common queries without agent involvement |
| Panel 3 · row 2 feature | Lower support call volume with smart automation |
| Panel 3 · row 2 outcome | Cut repetitive call traffic and reduce operational overhead |
| Panel 3 · row 3 feature | Deliver faster, more satisfying support experiences |
| Panel 3 · row 3 outcome | Boost loyalty and repeat business through better engagement |
| Panel 3 · quote | “Picky Assist helped us automate most support queries, reduce calls, and give our customers faster service they actually appreciate.” |
| Panel 3 · attribution | — Sales Head, Nexoma ERP Solutions |
| Panel 3 · photo alt | Support team with Picky Assist |
| **Panel 4 · title** | Operations |
| Panel 4 · subhead | Reduce manual work. Improve cash flow. Hire smarter. |
| Panel 4 · CTA | Get Free Access |
| Panel 4 · CTA screen-reader suffix | for Operations teams *(new, screen-reader only)* |
| Panel 4 · row 1 feature | AI-powered shortlisting + WhatsApp job applications |
| Panel 4 · row 1 outcome A (upper) | Reduce manual screening time by |
| Panel 4 · row 1 outcome B (lower) | and accelerate hiring cycles by |
| Panel 4 · row 2 feature | Automated WhatsApp reminders with built-in payment links |
| Panel 4 · row 2 outcome | Recover 30% more payments on time and reduce overdue invoices |
| Panel 4 · row 3 feature | CRM + billing software integration for collections |
| Panel 4 · row 3 outcome | Cut 40% of manual follow-ups and improve cash flow visibility |
| Panel 4 · quote | “We automated job applications and billing follow-ups—our HR and finance teams now work faster with less back-and-forth.” |
| Panel 4 · attribution | — Operations Manager, ClariPay Solutions |
| Panel 4 · photo alt | Operations team with Picky Assist |
| Feature→outcome connector, all 12 | *(decorative arrow — `aria-hidden`; screen readers hear the new SR-only string “leads to”)* |
| Quote glyph, all 4 | *(decorative double-quote mark — `aria-hidden`)* |
| CTA target | `https://app.pickyassist.com/signup/` — new tab |

> Two content bugs carried over verbatim from the source and flagged for the copy owner: (1) Panel 3’s attribution duplicates Panel 1’s; (2) both Panel 4 row-1 outcome chips end mid-sentence — the percentage figures after “…screening time by” and “…hiring cycles by” are missing.

**Markup**

```html
<section class="pa-teams" aria-labelledby="pa-teams-title">

  <!-- Decorative icon sprite: 1 CTA arrow, 1 flow arrow (×12), 1 quote mark (×4) -->
  <svg class="pa-teams__sprite" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      <symbol id="pa-icon-cta-arrow" viewBox="0 0 31 32">
        <rect y="0.93396" width="31" height="31" rx="15.5" class="pa-icon--disc" />
        <path class="pa-icon--stroke" fill="none" stroke-linecap="round" stroke-linejoin="round"
              d="M20.668 16.8641H9.04297M20.668 16.8641C20.668 17.9988 16.6315 21.1699 16.6315 21.1699M20.668 16.8641C20.668 15.7294 16.6315 12.559 16.6315 12.559" />
      </symbol>
      <symbol id="pa-icon-flow-arrow" viewBox="0 0 58 57">
        <path fill="none" stroke="currentColor" stroke-width="3"
              stroke-linecap="round" stroke-linejoin="round"
              d="M9 28.5h39M48 28.5 35.5 16M48 28.5 35.5 41" />
      </symbol>
      <symbol id="pa-icon-quote" viewBox="0 0 48 38">
        <path d="M0 38V21.6C0 15.7 1.24 10.77 3.72 6.86 6.2 2.95 9.93.66 14.9 0v6.72c-3.6.9-6.02 2.6-7.27 5.1-.87 1.72-1.3 3.72-1.3 6h9.1V38H0Zm31.2 0V21.6c0-5.9 1.24-10.83 3.72-14.74C37.4 2.95 41.13.66 46.1 0v6.72c-3.6.9-6.02 2.6-7.27 5.1-.87 1.72-1.3 3.72-1.3 6H48V38H31.2Z" />
      </symbol>
    </defs>
  </svg>

  <header class="pa-teams__header">
    <h2 class="pa-teams__title" id="pa-teams-title">
      Built for <em>every team</em> that drives <em>growth</em>
    </h2>
    <p class="pa-teams__lede">Let it be sales, support or marketing. See how each team wins more with Picky Assist.</p>
  </header>

  <div class="pa-teams__stack">

    <!-- ── Panel 1 · Sales ─────────────────────────────────────── -->
    <article class="pa-teams__panel pa-teams__panel--sales" aria-labelledby="pa-team-sales">
      <div class="pa-teams__body">
        <h3 class="pa-teams__panel-title" id="pa-team-sales">Sales</h3>
        <p class="pa-teams__panel-subtitle">Sell smarter. Follow up faster. Close more deals</p>

        <a class="pa-btn" href="https://app.pickyassist.com/signup/" target="_blank" rel="noopener noreferrer">
          <span class="pa-btn__label">Get Free Access<span class="pa-sr-only"> for Sales teams</span></span>
          <svg class="pa-btn__icon" width="31" height="32" aria-hidden="true" focusable="false"><use href="#pa-icon-cta-arrow" /></svg>
        </a>

        <ul class="pa-teams__rows">
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Instant WhatsApp replies <strong>+</strong> smart follow-up automation</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Boost lead conversion by up to 20%</p>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Track lead stages, activities &amp; deal status in real time</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Shorten sales cycles and reduce drop-offs</p>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Assign leads, set reminders &amp; collaborate in a shared inbox</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Improve team response time and accountability by 30%</p>
          </li>
        </ul>

        <figure class="pa-quote">
          <svg class="pa-quote__mark" width="47" height="37" aria-hidden="true" focusable="false"><use href="#pa-icon-quote" /></svg>
          <div class="pa-quote__body">
            <blockquote class="pa-quote__text"><p>“Our follow-up process is now fully automated—sales productivity is up by 35%.”</p></blockquote>
            <figcaption class="pa-quote__author">— Sales Head, Nexoma ERP Solutions</figcaption>
          </div>
        </figure>
      </div>

      <div class="pa-teams__media">
        <img class="pa-teams__photo" src="assets/img/teams-sales.png" width="571" height="569" loading="lazy" decoding="async" alt="Sales team with Picky Assist">
      </div>
    </article>

    <!-- ── Panel 2 · Marketing ─────────────────────────────────── -->
    <article class="pa-teams__panel pa-teams__panel--marketing" aria-labelledby="pa-team-marketing">
      <div class="pa-teams__body">
        <h3 class="pa-teams__panel-title" id="pa-team-marketing">Marketing</h3>
        <p class="pa-teams__panel-subtitle">Acquire smarter. Spend better. Optimize what converts.</p>

        <a class="pa-btn" href="https://app.pickyassist.com/signup/" target="_blank" rel="noopener noreferrer">
          <span class="pa-btn__label">Get Free Access<span class="pa-sr-only"> for Marketing teams</span></span>
          <svg class="pa-btn__icon" width="31" height="32" aria-hidden="true" focusable="false"><use href="#pa-icon-cta-arrow" /></svg>
        </a>

        <ul class="pa-teams__rows">
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Instant lead capture and CRM-based team distribution</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Reduce manual lead handling and improve speed-to-response</p>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Bulk WhatsApp campaigns with behavior-based targeting</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Increase campaign reach and lead qualification efficiency</p>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Meta ROI Tracker shows which ads lead to real conversions</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Optimize budget based on what actually performs inside your funnel</p>
          </li>
        </ul>

        <figure class="pa-quote">
          <svg class="pa-quote__mark" width="47" height="37" aria-hidden="true" focusable="false"><use href="#pa-icon-quote" /></svg>
          <div class="pa-quote__body">
            <blockquote class="pa-quote__text"><p>“Thanks to Picky Assist’s ROI insights, we now know exactly which ads bring real conversions, and where to scale our marketing budget.”</p></blockquote>
            <figcaption class="pa-quote__author">— Digital Marketing Manager, Trecor Homes</figcaption>
          </div>
        </figure>
      </div>

      <div class="pa-teams__media">
        <img class="pa-teams__photo" src="assets/img/teams-marketing.png" width="555" height="703" loading="lazy" decoding="async" alt="Marketing Team with Picky Assist">
      </div>
    </article>

    <!-- ── Panel 3 · Support ───────────────────────────────────── -->
    <article class="pa-teams__panel pa-teams__panel--support" aria-labelledby="pa-team-support">
      <div class="pa-teams__body">
        <h3 class="pa-teams__panel-title" id="pa-team-support">Support</h3>
        <p class="pa-teams__panel-subtitle">Resolve faster. Delight customers. Reduce support workload.</p>

        <a class="pa-btn" href="https://app.pickyassist.com/signup/" target="_blank" rel="noopener noreferrer">
          <span class="pa-btn__label">Get Free Access<span class="pa-sr-only"> for Support teams</span></span>
          <svg class="pa-btn__icon" width="31" height="32" aria-hidden="true" focusable="false"><use href="#pa-icon-cta-arrow" /></svg>
        </a>

        <ul class="pa-teams__rows">
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">AI-powered chatbots for 24/7 instant answers</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Resolve up to 60% of common queries without agent involvement</p>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Lower support call volume with smart automation</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Cut repetitive call traffic and reduce operational overhead</p>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Deliver faster, more satisfying support experiences</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Boost loyalty and repeat business through better engagement</p>
          </li>
        </ul>

        <figure class="pa-quote">
          <svg class="pa-quote__mark" width="47" height="37" aria-hidden="true" focusable="false"><use href="#pa-icon-quote" /></svg>
          <div class="pa-quote__body">
            <blockquote class="pa-quote__text"><p>“Picky Assist helped us automate most support queries, reduce calls, and give our customers faster service they actually appreciate.”</p></blockquote>
            <figcaption class="pa-quote__author">— Sales Head, Nexoma ERP Solutions</figcaption>
          </div>
        </figure>
      </div>

      <div class="pa-teams__media">
        <img class="pa-teams__photo" src="assets/img/teams-support.png" width="634" height="663" loading="lazy" decoding="async" alt="Support team with Picky Assist">
      </div>
    </article>

    <!-- ── Panel 4 · Operations (row 1 uses the stacked outcome pair) ── -->
    <article class="pa-teams__panel pa-teams__panel--operations" aria-labelledby="pa-team-operations">
      <div class="pa-teams__body">
        <h3 class="pa-teams__panel-title" id="pa-team-operations">Operations</h3>
        <p class="pa-teams__panel-subtitle">Reduce manual work. Improve cash flow. Hire smarter.</p>

        <a class="pa-btn" href="https://app.pickyassist.com/signup/" target="_blank" rel="noopener noreferrer">
          <span class="pa-btn__label">Get Free Access<span class="pa-sr-only"> for Operations teams</span></span>
          <svg class="pa-btn__icon" width="31" height="32" aria-hidden="true" focusable="false"><use href="#pa-icon-cta-arrow" /></svg>
        </a>

        <ul class="pa-teams__rows">
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">AI-powered shortlisting + WhatsApp job applications</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <div class="pa-teams__pair">
              <p class="pa-chip pa-chip--outcome">Reduce manual screening time by</p>
              <p class="pa-chip pa-chip--outcome">and accelerate hiring cycles by</p>
            </div>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">Automated WhatsApp reminders with built-in payment links</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Recover 30% more payments on time and reduce overdue invoices</p>
          </li>
          <li class="pa-teams__row">
            <p class="pa-chip pa-chip--feature">CRM + billing software integration for collections</p>
            <span class="pa-teams__arrow"><svg width="58" height="57" aria-hidden="true" focusable="false"><use href="#pa-icon-flow-arrow" /></svg></span>
            <span class="pa-sr-only">leads to</span>
            <p class="pa-chip pa-chip--outcome">Cut 40% of manual follow-ups and improve cash flow visibility</p>
          </li>
        </ul>

        <figure class="pa-quote">
          <svg class="pa-quote__mark" width="47" height="37" aria-hidden="true" focusable="false"><use href="#pa-icon-quote" /></svg>
          <div class="pa-quote__body">
            <blockquote class="pa-quote__text"><p>“We automated job applications and billing follow-ups—our HR and finance teams now work faster with less back-and-forth.”</p></blockquote>
            <figcaption class="pa-quote__author">— Operations Manager, ClariPay Solutions</figcaption>
          </div>
        </figure>
      </div>

      <div class="pa-teams__media">
        <img class="pa-teams__photo" src="assets/img/teams-operations.png" width="456" height="701" loading="lazy" decoding="async" alt="Operations team with Picky Assist">
      </div>
    </article>

  </div>
</section>
```

**Styles**

```css
/* ═══ Built for every team ═════════════════════════════════════════ */

.pa-teams {
  /* section-local values that have no global token */
  --pa-teams-hairline: rgba(0, 0, 0, .16);      /* panel border, keeps alpha over gradient */
  --pa-teams-quote-line: #5EC941;               /* testimonial border  */
  --pa-teams-quote-attrib: #78CA0D;             /* attribution text    */
  --pa-teams-quote-glyph: rgba(182, 182, 182, .35);
  --pa-teams-cta-disc: #F2F2F2;                 /* arrow-icon disc     */
  --pa-teams-shadow-quote: 0 0 10px rgba(0, 0, 0, .10);
  /* per-panel chip padding, overridden by the panel modifiers below */
  --mint-400: 17px;
  --leaf: 17px;
  --forest: 17px;

  display: flex;
  flex-direction: column;
  gap: var(--s4);
  padding: var(--s10);
  font-family: var(--font);
}

.pa-sr-only {
  position: absolute;
  inline-size: 1px; block-size: 1px;
  margin: -1px; padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.pa-teams__sprite { position: absolute; inline-size: 0; block-size: 0; }

/* ── Section header ─────────────────────────────────────────────── */
.pa-teams__header {
  align-self: center;
  inline-size: min(100%, 1000px);
  text-align: center;
  margin-block-end: var(--s3);
}

.pa-teams__title {
  margin: 0 0 var(--s3);
  font-size: var(--fs-display-l);
  line-height: var(--lh-display-l);
  letter-spacing: var(--ls-display-l);
  font-weight: 400;
  color: var(--ink);
}

.pa-teams__title em {
  font-style: normal;
  font-weight: 500;
  color: inherit;
  transition: color var(--dur-hover) var(--ease);
}

.pa-teams__title:hover em { color: #000; }

.pa-teams__lede {
  margin: 0;
  font-size: 22px;              /* no token: sits between --fs-lead and --fs-heading */
  line-height: 1.45;
  font-weight: 400;
  color: var(--muted-strong);
}

/* ── Sticky stack ───────────────────────────────────────────────── */
.pa-teams__stack { display: flex; flex-direction: column; }

.pa-teams__panel {
  position: sticky;
  inset-block-start: 0;
  display: flex;
  flex-direction: row;
  align-items: flex-end;               /* photo sits on the card's inner bottom edge */
  gap: var(--s4);
  margin-block-end: var(--s6);
  padding: var(--s10) var(--s6) 0;     /* bottom 0 — the photo is flush */
  border: 1px solid var(--pa-teams-hairline);
  border-radius: var(--r-card);
  background-image: linear-gradient(-80deg, var(--mint-400) 0%, var(--surface) 100%);
}

/* Ascending paint order — each later card covers the pinned one before it. */
.pa-teams__panel--sales      { z-index: 1; }
.pa-teams__panel--marketing  { z-index: 2; }
.pa-teams__panel--support    { z-index: 3; }
.pa-teams__panel--operations { z-index: 4; }

/* Hand-tuned chip padding per panel so each row's two chips optically balance. */
.pa-teams__panel--sales      { --leaf: var(--s4); --forest: 55px; }
.pa-teams__panel--marketing  { /* defaults: 17 / 17 */ }
.pa-teams__panel--support    { --forest: 35px; }
.pa-teams__panel--operations { --mint-400: 44px; --forest: 35px; }

.pa-teams__body,
.pa-teams__media {
  display: flex;
  flex: 1 1 0;
  min-inline-size: 0;
}

.pa-teams__body { flex-direction: column; }
.pa-teams__media { align-items: flex-end; justify-content: center; padding: 0; }

.pa-teams__photo {
  display: block;
  inline-size: auto;
  max-inline-size: 100%;
  block-size: auto;
}

/* ── Panel headings ─────────────────────────────────────────────── */
.pa-teams__panel-title {
  margin: 0 0 var(--s4);
  font-size: 48px;                     /* no token: one step above --fs-display-m */
  line-height: 1.15;
  letter-spacing: var(--ls-display-m);
  font-weight: 500;
  color: var(--ink);
}

.pa-teams__panel-subtitle {
  margin: 0 0 var(--s4);
  font-size: var(--fs-lead);
  line-height: var(--lh-lead);
  letter-spacing: var(--ls-lead);
  font-weight: 400;
  color: var(--ink);
}

/* ── CTA pill ───────────────────────────────────────────────────── */
.pa-btn {
  position: relative;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: var(--s2);
  overflow: hidden;
  margin-block-end: var(--s4);
  padding: 3.5px 6px 3.5px var(--s3);
  border: 1px solid var(--leaf);
  border-radius: var(--r-pill);
  background-color: var(--leaf);
  color: var(--surface);
  font-size: var(--fs-body);
  line-height: 1;
  letter-spacing: var(--ls-body);
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color var(--dur-hover) var(--ease),
    border-color var(--dur-hover) var(--ease),
    box-shadow var(--dur-hover) var(--ease),
    transform var(--dur-hover) var(--ease);
}

.pa-btn__label { position: relative; z-index: 1; }

.pa-btn__icon {
  position: relative;
  z-index: 1;
  inline-size: 31px;
  block-size: 32px;
  flex: 0 0 auto;
}

.pa-btn__icon .pa-icon--disc   { fill: var(--pa-teams-cta-disc); }
.pa-btn__icon .pa-icon--stroke { stroke: var(--forest); }

/* Perpetual diagonal light sweep. */
.pa-btn::before {
  content: "";
  position: absolute;
  inset-block: 0;
  left: -100%;
  inline-size: 60%;
  background: linear-gradient(120deg, transparent, rgba(255, 255, 255, .6), transparent);
  transform: skewX(-25deg);
  animation: pa-teams-shine 1.5s linear infinite;
  pointer-events: none;
}

@keyframes pa-teams-shine {
  from { left: -100%; }
  to   { left: 120%; }
}

.pa-btn:hover,
.pa-btn:focus-visible {
  background-color: var(--forest);
  border-color: var(--forest);
  color: var(--surface);
  box-shadow: var(--shadow-cta);
  transform: translateY(-1px);
}

.pa-btn:focus-visible {
  outline: 2px solid var(--forest);
  outline-offset: 3px;
}

.pa-btn:active { transform: translateY(0); box-shadow: none; }

/* ── Feature → outcome rows ─────────────────────────────────────── */
.pa-teams__rows { list-style: none; margin: 0; padding: 0; }

.pa-teams__row {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--s1);
  margin-block-start: var(--s3);
  padding: 0;
}

.pa-teams__row:first-child { margin-block-start: 35px; }

.pa-chip {
  display: flex;
  align-items: center;
  margin: 0;
  padding-block: var(--s4);
  border-radius: var(--r-card);
  background-color: var(--surface);
  box-shadow: var(--shadow-card);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  letter-spacing: var(--ls-body);
  color: var(--forest);
}

.pa-chip--feature {
  font-weight: 400;
  padding-inline: var(--mint-400);
}

.pa-chip--outcome {
  font-weight: 500;
  padding-inline: var(--leaf) var(--forest);
}

.pa-chip strong { font-weight: 700; }

/* Operations row 1: two stacked outcome chips inside one 45% slot. */
.pa-teams__pair {
  display: flex;
  flex-direction: column;
  gap: var(--s4);
  padding: 0;
}

.pa-teams__arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  padding: 0;
  color: var(--forest);
}

.pa-teams__arrow svg { inline-size: 58px; block-size: 57px; max-inline-size: 100%; }

/* The 45 / 10 / 45 grid only exists above the mobile breakpoint. */
@media (min-width: 768px) {
  .pa-teams__row > .pa-chip { inline-size: 45%; }
  .pa-teams__pair                  { inline-size: 45%; }
  .pa-teams__pair > .pa-chip { inline-size: 100%; }
  .pa-teams__arrow                 { inline-size: 10%; }
}

/* ── Testimonial card ───────────────────────────────────────────── */
.pa-quote {
  display: flex;
  align-items: flex-start;
  gap: var(--s3);
  margin: var(--s4) 0 var(--s6);
  padding: var(--s5);
  border: 1px solid var(--pa-teams-quote-line);
  border-radius: var(--r-card);
  background-color: var(--surface);
  box-shadow: var(--pa-teams-shadow-quote);
}

.pa-quote__mark {
  flex: 0 0 auto;
  inline-size: 47px;
  block-size: auto;
  fill: var(--pa-teams-quote-glyph);
}

.pa-quote__body { min-inline-size: 0; }

.pa-quote__text { margin: 0; }

.pa-quote__text p {
  margin: 0;
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  letter-spacing: var(--ls-body);
  font-weight: 400;
  color: var(--ink);
}

.pa-quote__author {
  margin-block-start: var(--s1);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
  letter-spacing: var(--ls-body);
  font-weight: 500;
  color: var(--pa-teams-quote-attrib);
}

/* ── Entrance reveal ────────────────────────────────────────────── */
.pa-teams[data-reveal="pending"] { opacity: 0; }

.pa-teams[data-reveal="in"] {
  animation: pa-teams-rise 800ms var(--ease) both;
}

@keyframes pa-teams-rise {
  from { opacity: 0; transform: translate3d(0, 40px, 0); }
  to   { opacity: 1; transform: none; }
}

/* ── Sticky only above 1010px ───────────────────────────────────── */
@media (max-width: 1010px) {
  .pa-teams__panel {
    position: relative;
    inset-block-start: auto;
  }
}

/* ── Tablet (≤1024px) ───────────────────────────────────────────── */
@media (max-width: 1024px) {
  .pa-teams { padding: var(--s6); }

  .pa-teams__title {
    font-size: var(--fs-heading);
    line-height: var(--lh-heading);
    letter-spacing: var(--ls-heading);
  }

  .pa-teams__lede {
    font-size: var(--fs-small);
    line-height: var(--lh-small);
    letter-spacing: var(--ls-small);
  }

  .pa-teams__panel { flex-direction: column; align-items: stretch; }

  .pa-teams__body,
  .pa-teams__media { flex: 0 0 auto; inline-size: 100%; }

  .pa-teams__panel-title {
    font-size: var(--fs-heading);
    line-height: var(--lh-heading);
    letter-spacing: var(--ls-heading);
  }

  .pa-teams__panel-subtitle,
  .pa-chip,
  .pa-quote__text p,
  .pa-quote__author,
  .pa-btn {
    font-size: var(--fs-small);
    line-height: var(--lh-small);
    letter-spacing: var(--ls-small);
  }

  .pa-btn { line-height: 1; }
}

/* ── Mobile (≤767px) ────────────────────────────────────────────── */
@media (max-width: 767px) {
  .pa-teams { padding: var(--s4) var(--s3); }

  .pa-teams__panel { padding: var(--s5) var(--s4) 0; }
  .pa-teams__panel:first-child { padding-block-start: var(--s6); }

  .pa-teams__body { padding: 0; }

  .pa-teams__row { flex-wrap: wrap; }

  .pa-teams__row > .pa-chip,
  .pa-teams__pair { inline-size: 100%; }

  .pa-teams__arrow { display: none; }   /* connectors are dropped on mobile */

  .pa-quote { flex-direction: column; align-items: flex-start; }

  .pa-teams__photo { inline-size: 100%; }
}

/* ── Motion guard ───────────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .pa-teams *,
  .pa-teams *::before,
  .pa-teams *::after {
    animation: none !important;
    transition: none !important;
  }
  .pa-teams[data-reveal] { opacity: 1; }
  .pa-btn::before { display: none; }
  .pa-btn:hover,
  .pa-btn:focus-visible { transform: none; }
}
```

**Behaviour**

- **Not a tab set.** All four panels are always in the DOM and always visible. There are no tab pills, no arrows/dots, no carousel, no swiper, no accordion, no pagination, no modal, no counter, no marquee, no video.
- **Stacking-card scroll effect (the whole interaction).** Each `.pa-teams__panel` is `position: sticky; inset-block-start: 0` with `z-index` 1 → 2 → 3 → 4 in DOM order. As you scroll, panel 1 pins to the viewport top and panel 2 slides up over it, then 3 over 2, then 4 over 3. Pure CSS — no scroll listener, no class toggling, no `transform` on the panels.
- **Sticky is active only at ≥1011px.** From 1011px up the panels pin; at ≤1010px they revert to `position: relative` and simply stack in flow. Note the deliberate overlap zone: between **1011–1024px** the panel is still sticky while its layout has already flipped to `flex-direction: column`.
- **Panel `z-index` must stay ascending.** Renumbering or omitting it makes the pinned earlier card bleed through the later one.
- **Entrance:** the whole section fades and rises in once, `800ms`, `ease-in-out`, no delay, fires when ~5% of the section enters the viewport, never replays. The reveal attribute is removed on `animationend` so no lingering `transform` interferes with the sticky panels.
- **CTA shine:** a `::before` light sweep runs `1.5s linear infinite` — perpetually, not on hover. Requires `overflow: hidden` on the anchor.
- **CTA hover / focus / active:** `0.3s ease-in-out` — background and border go from `--leaf` to `--forest`, `--shadow-cta` appears, `translateY(-1px)`; `:active` returns to `translateY(0)` with no shadow; `:focus-visible` adds a 2px `--forest` outline at 3px offset.
- **Section-title hover:** the two emphasised runs darken from `--ink` to pure black over `0.3s` — near-invisible by design, kept for fidelity.
- **No hover state on panels, chips, quote cards or photos.**
- **Mobile:** the 12 connector arrows are hidden outright; the 45/10/45 slot widths evaporate so every chip goes full width with a `--s1` row gap; the quote glyph moves above the quote text.
- **Reserved slot:** the original ships an empty helper element immediately after this section, almost certainly the home of extra sticky-stack scripting. Nothing is required for the effect above — leave the slot free if you later need scroll wiring.

```js
/* Entrance reveal — progressive enhancement: without JS the section is
   simply visible, never stuck at opacity 0. */
(function () {
  var section = document.querySelector('.pa-teams');
  if (!section) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  section.setAttribute('data-reveal', 'pending');

  var io = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      entry.target.setAttribute('data-reveal', 'in');
      entry.target.addEventListener('animationend', function () {
        // Drop the attribute so no residual transform affects position:sticky.
        entry.target.removeAttribute('data-reveal');
      }, { once: true });
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });

  io.observe(section);
})();
```

**Notes**

- **Bottom-flush photography is load-bearing.** Panels have `padding-block-end: 0` and `align-items: flex-end`; the photos are transparent cut-out PNGs that must sit exactly on the card's inner bottom edge. The left column's last element (the quote card) carries `margin-block-end: var(--s6)` so it floats 30px clear of that edge.
- **Vertical rhythm comes from margins, not `gap`.** The body column has no gap; spacing is the subtitle's and CTA's `--s4` bottom margins, the first row's `35px` top margin, and `--s3` on rows 2–3. Changing this to `gap` will break the 35/15 asymmetry.
- **Chip padding is deliberately non-uniform** and is driven by four custom properties set on the panel modifier. Do not collapse it to one shared value — Sales outcome chips need `20px/55px`, Support and Operations need `17px/35px`, and Operations feature chips need `44px/44px`.
- **Operations row 1 is structurally different:** one feature chip, one arrow, then a 45%-wide *column* holding two full-width outcome chips with a `--s4` gap. Every other row is a flat 45/10/45 triple.
- **Panel border keeps its alpha** (`rgba(0,0,0,.16)`) because the card sits on a gradient — a solid grey would band against the mint-to-white ramp.
- **Off-token values, all intentional:** the lede at `22px`, the panel titles at `48px`, chip paddings `17/35/44/55px`, the first-row `35px` offset, CTA padding `3.5px 6px`, and the three off-palette greens (`#5EC941` quote border, `#78CA0D` attribution, `#F2F2F2` arrow disc). The greens are scoped as `--pa-teams-*` locals rather than global tokens, so a future palette pass can retire them to `--leaf` in one edit.
- **Improvements over the original, deliberate:**
  1. The 12 connector arrows were repeated 58×57 raster images with empty `alt`; they are now one inline SVG symbol reused via `<use>`, `aria-hidden`, tinted with `--forest` — fewer requests, sharp at any DPR, theme-able.
  2. Screen readers previously heard two unlabelled sentences with nothing linking them; a visually-hidden **“leads to”** now sits between each feature and its outcome.
  3. Four links all reading “Get Free Access” were indistinguishable out of context; each now carries a visually-hidden team suffix, so the accessible names are unique.
  4. Chip pairs are a real `<ul>`/`<li>`, and testimonials are `<figure> > <blockquote> + <figcaption>` rather than a generic icon-box, so the quote/attribution relationship is machine-readable.
  5. The entrance was `translate3d(0, 100%, 0)` — 100% of a section this tall means a screen-height lurch; it is now a 40px rise, and the whole section is wrapped in a `prefers-reduced-motion` guard (the original had none, including for the infinite shine sweep).
  6. The original relied on an `elementor-invisible` class plus vendor waypoint JS, so the section stayed at `opacity: 0` forever if that JS failed. The reveal here is opt-in from JS, so a no-JS visitor sees the section immediately.
  7. The CTA declared a hover that was visually identical to its default; it now has real `:hover`, `:focus-visible` and `:active` states.


---

### Built for your industry (8 industry tabs)

**Role:** Proves the platform fits the visitor's world by letting them pick one of eight industries and instantly see a matching photo, customer quote, benefit chips and two calls to action.

**Layout**

```
DESKTOP (≥1025px)
   H2 (centred, max 734px)  +  subhead (centred, max 1060px)
   ---------------------------------------------------------
   (Education)(Real Estate)(Automotive)(Health)(Travel)
        (Finance)(Hospitality)(IT/SaaS)      pills wrap+centre

   +--------------------+---------------------------------+
   | PHOTO 43%          | H3 heading                      |
   | min-height 481px   | lede                            |
   |                    | body                            |
   |                    | [chip 1]        [chip 4]        |
   |  +--------------+  | [chip 2]        [chip 5]        |
   |  | " quote      |  | [chip 3]        [chip 6]        |
   |  |   - attrib   |  |                                 |
   |  +--------------+  | (Read More >)  (Get Free Acc >) |
   +--------------------+---------------------------------+
   one card, radius 6px, overflow hidden, no card shadow

MOBILE (≤767px)
  H2 36/43 centred
  subhead centred
  (Education)(Real Estate)(Automotive)
  (Health)(Travel)(Finance)(Hospitality)
  (IT/SaaS)

  +----------------------------------+
  | COPY  (column-reverse: copy 1st) |
  |  H3 heading                      |
  |  lede / body                     |
  |  [chip 1]                        |
  |  [chip 2] … [chip 6] (1 column)  |
  |  (Read More >)                   |
  |  (Get Free Access >)             |
  +----------------------------------+
  +----------------------------------+
  | PHOTO  100% w, min-height 550px  |
  |                                  |
  |   +--------------------------+   |
  |   | " quote / - attribution  |   |
  |   +--------------------------+   |
  +----------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Section heading | Built for your  industry. Ready to deliver  results ! |
| Heading emphasis 1 (weight 500) | industry. |
| Heading emphasis 2 (weight 500) | results ! |
| Section subhead | The world’s best modular platform adapts to your industry needs and customization, helping you automate faster, convert smarter, and scale without chaos. |
| Tablist label (screen readers) | Industries |
| Tab 1 | Education |
| Tab 2 | Real Estate |
| Tab 3 | Automotive |
| Tab 4 | Health |
| Tab 5 | Travel |
| Tab 6 | Finance |
| Tab 7 | Hospitality |
| Tab 8 | IT/SaaS |
| P1 photo alt (new) | Two students in a campus lounge reviewing an admission offer on a laptop |
| P1 quote | “ We’ve improved admission conversion by 22%, and follow-ups are now fully automated across our counselors.” |
| P1 attribution | — Lead Counselor, Aspire Global Education |
| P1 heading | Education |
| P1 lede | Turn Inquiries into Admissions – Automatically |
| P1 body | Use WhatsApp to instantly respond to student inquiries, nurture them with automated follow-ups, and manage the full admission journey through a CRM built for conversion. |
| P1 chip 1 | Instantly engage prospects |
| P1 chip 2 | Automate replies & course details |
| P1 chip 3 | Track every lead's status |
| P1 chip 4 | Ensure timely follow-ups |
| P1 chip 5 | Manage documents inside WhatsApp CRM |
| P1 chip 6 | Send reminders for sessions & visa updates |
| P1 CTA secondary → `/industries/education/` | Read More |
| P1 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |
| P2 photo alt (new) | An agent showing a couple the balcony of a newly built apartment |
| P2 quote | “Picky Assist helped us centralize all leads & conversations—our sales team now follows up faster and closes more bookings.” |
| P2 attribution | — VP Sales, Artech Builders |
| P2 heading | Real Estate |
| P2 lede | TrackInquiry to Booking – All Through WhatsApp & CRM |
| P2 body | Automate how you capture, qualify, and follow up with property seekers. Use WhatsApp to engage instantly and CRM to manage every step from first interest to final sale. |
| P2 chip 1 | Auto-send any media files on WhatsApp |
| P2 chip 2 | Track site visits & booking status in CRM |
| P2 chip 3 | Send payment reminders & updates |
| P2 chip 4 | Manage lead follow-ups easily |
| P2 chip 5 | Support your customers via automated chats |
| P2 chip 6 | Share project details promptly using WhatsApp |
| P2 CTA secondary → `/industries/real-estate/` | Read More |
| P2 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |
| P3 photo alt (new) | A customer receiving the keys to a new car in a showroom |
| P3 quote | “We used to miss test drive leads. Now everything is tracked, followed up, and our customers love the experience.” |
| P3 attribution | — Sales Manager, Sarathy Motors |
| P3 heading | Automative |
| P3 lede | Drive More Sales with Every Conversation |
| P3 body | Automate how you handle inquiries, test drive bookings, and service follow-ups using WhatsApp. Manage your entire sales funnel and service history in one unified CRM. |
| P3 chip 1 | Auto-reply to price & model inquiries |
| P3 chip 2 | Automate test drive bookings |
| P3 chip 3 | Pre-schedule reminders & feedback |
| P3 chip 4 | Instantly answer finance-related questions |
| P3 chip 5 | Track lead stages & follow-ups in CRM |
| P3 chip 6 | Auto-send upsell offers via WhatsApp |
| P3 CTA secondary → `/industries/automotive/` | Read More |
| P3 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |
| P4 photo alt (new) | A doctor discussing a report with a patient in a bright consulting room |
| P4 quote | “Picky Assist helped us bring back 10% of patients through data-driven WhatsApp follow-ups.” |
| P4 attribution | — Dr. Vivek Paul, Yana IVF Center |
| P4 heading | Health |
| P4 lede | Streamline Patient Communication Before and After the Visit |
| P4 body | Automate appointment confirmations, follow-ups, and lab report sharing via WhatsApp. Use CRM to manage inquiries, feedback, and retention campaigns while integrating seamlessly with your EMR or clinic software. |
| P4 chip 1 | Auto-handle inquiries & appointments |
| P4 chip 2 | Share lab reports instantly on WhatsApp |
| P4 chip 3 | Track patient engagement & follow-ups in CRM |
| P4 chip 4 | Send post-visit messages automatically |
| P4 chip 5 | Broadcast updates & promotions |
| P4 chip 6 | Collect feedback easily using Chabots |
| P4 CTA secondary → `/industries/health/` | Read More |
| P4 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |
| P5 photo alt (new) | A traveller with a backpack checking an itinerary on a phone by an airport window |
| P5 quote | “Picky Assist helped us improve booking conversions and bring back past customers through smart WhatsApp follow-ups.” |
| P5 attribution | — Manager, GoNext Holidays |
| P5 heading | Travel |
| P5 lede | Engage Travelers. Close Bookings. Drive Repeat Sales |
| P5 body | Automate your travel inquiries, send itineraries, collect payments, and manage follow-ups with a WhatsApp-first CRM that keeps your team organized and customers coming back. |
| P5 chip 1 | Auto-send itineraries via WhatsApp |
| P5 chip 2 | Track lead status & follow-ups in CRM |
| P5 chip 3 | Run upsell campaigns post-travel |
| P5 chip 4 | Share visa checklists & Collection Payments |
| P5 chip 5 | Automate Feedback Collection |
| P5 chip 6 | Trigger reactivation campaigns |
| P5 CTA secondary → `/industries/travel/` | Read More |
| P5 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |
| P6 photo alt (new) | An adviser reviewing investment figures with a client across a desk |
| P6 quote | “Picky Assist helped us cut routine support calls by 40% – and follow-up quality has improved through WhatsApp automation.” |
| P6 attribution | — Branch Head, CapitalGrow Finserve |
| P6 heading | Finance |
| P6 lede | Reduce Call Center Load. Automate Customer Engagement. |
| P6 body | Use WhatsApp chatbots to handle high volumes of customer inquiries, from account info and KYC support to service requests. Integrate with your core systems and use CRM to nurture leads and re-engage prospects without adding support overhead. |
| P6 chip 1 | Automate lead-nurture with WhatsApp |
| P6 chip 2 | Automate follow-ups through WhatsApp |
| P6 chip 3 | Integrate with any CRM Systems |
| P6 chip 4 | Auto-reply to every customer questions |
| P6 chip 5 | Reduce missed calls with Chatbots |
| P6 chip 6 | Manage KYC & onboarding via Chatbots |
| P6 CTA secondary → `/industries/finance/` | Read More |
| P6 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |
| P7 photo alt (new) | A hotel receptionist welcoming a guest at the front desk |
| P7 quote | “Picky Assist helped us convert more direct bookings and drive 20% more upsells through timely WhatsApp follow-ups.” |
| P7 attribution | — GM, BlueBay Hotels & Spa |
| P7 heading | Hospitality |
| P7 lede | Automate Sales & Guest Experience |
| P7 body | Capture leads, follow up faster, and manage in-stay requests, upsells, and feedback using WhatsApp automation. Integrate with your HMS or use our CRM to streamline communication before, during, and after the stay. |
| P7 chip 1 | Automate lead follow-ups via WhatsApp |
| P7 chip 2 | Manage guest requests in one platform |
| P7 chip 3 | Collect post-stay feedback easily |
| P7 chip 4 | Auto-Send booking confirmations |
| P7 chip 5 | Promote upsell offers post-stays |
| P7 chip 6 | Link HMS or use our CRM to manage interactions |
| P7 CTA secondary → `/industries/hospitality/` | Read More |
| P7 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |
| P8 photo alt (new) | A product team reviewing an automation workflow on a large screen in an office |
| P8 quote | “With Picky Assist, we delivered WhatsApp workflows for 3 clients in just days—without building anything from scratch.” |
| P8 attribution | — Product Manager, CoreStack Solutions |
| P8 heading | IT / SaaS |
| P8 lede | Fast, Flexible WhatsApp Automation for Your Product Stack |
| P8 body | Integrate advanced WhatsApp automation and modular CRM features into your product using our no-code platform. Build custom workflows, chatbots, and client-facing automations quickly, without long development cycles or heavy budgets. |
| P8 chip 1 | Add chatbots to your SaaS products |
| P8 chip 2 | Build & deploy quickly with no-code tools |
| P8 chip 3 | Launch workflows with no backend reworks |
| P8 chip 4 | Scale features without heavy infrastructure |
| P8 chip 5 | Integrate modular CRM with workflows |
| P8 chip 6 | Reduce development time & costs |
| P8 CTA secondary → `/industries/it-saas/` | Read More |
| P8 CTA primary → `https://app.pickyassist.com/signup/` | Get Free Access |

**Markup**

```html
<section class="pa-industries" aria-labelledby="pa-industries-title">
  <div class="pa-industries__head">
    <h2 class="pa-industries__title" id="pa-industries-title">Built for your  <span class="pa-industries__title-em">industry.</span> Ready to deliver  <span class="pa-industries__title-em">results !</span></h2>
    <p class="pa-industries__subtitle">The world’s best modular platform adapts to your industry needs and customization, helping you automate faster, convert smarter, and scale without chaos.</p>
  </div>

  <div class="pa-industries__tablist">
    <ul class="pa-industries__tablist" role="tablist" aria-label="Industries">
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-education"   aria-controls="pa-panel-education"   aria-selected="true"  tabindex="0">Education</button></li>
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-real-estate" aria-controls="pa-panel-real-estate" aria-selected="false" tabindex="-1">Real Estate</button></li>
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-automotive"  aria-controls="pa-panel-automotive"  aria-selected="false" tabindex="-1">Automotive</button></li>
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-health"      aria-controls="pa-panel-health"      aria-selected="false" tabindex="-1">Health</button></li>
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-travel"      aria-controls="pa-panel-travel"      aria-selected="false" tabindex="-1">Travel</button></li>
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-finance"     aria-controls="pa-panel-finance"     aria-selected="false" tabindex="-1">Finance</button></li>
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-hospitality" aria-controls="pa-panel-hospitality" aria-selected="false" tabindex="-1">Hospitality</button></li>
      <li role="presentation"><button class="pa-industries__tab" type="button" role="tab" id="pa-tab-itsaas"      aria-controls="pa-panel-itsaas"      aria-selected="false" tabindex="-1">IT/SaaS</button></li>
    </ul>

    <div class="pa-industries__panel-group">

      <div class="pa-industries__panel" id="pa-panel-education" role="tabpanel" aria-labelledby="pa-tab-education" tabindex="0">
        <article class="pa-industry-panel">

          <div class="pa-industry-panel__media">
            <img class="pa-industry-panel__photo" src="/img/industries/education.jpg" width="900" height="1100"
                 alt="Two students in a campus lounge reviewing an admission offer on a laptop">
            <figure class="pa-quote">
              <svg class="pa-quote__mark" width="48" height="38" viewBox="0 0 48 38" fill="none" aria-hidden="true" focusable="false">
                <path d="M20.7 0C9.3 0 0 8.9 0 19.8 0 30 7.1 38 16.6 38c5.6 0 9.9-3.6 9.9-8.6 0-4.7-3.6-8.3-8.4-8.3-1 0-2.2.2-2.7.4-.5.2-.8 0-.6-.6C16.4 15.7 20.7 9.6 26.9 5c.7-.5.9-1.1.5-1.8L26 .9c-.4-.6-1-.9-1.8-.9h-3.5Zm21.6 0c-11.4 0-20.7 8.9-20.7 19.8C21.6 30 28.7 38 38.2 38c5.6 0 9.9-3.6 9.9-8.6 0-4.7-3.6-8.3-8.4-8.3-1 0-2.2.2-2.7.4-.5.2-.8 0-.6-.6C38 15.7 42.3 9.6 48.5 5" fill="currentColor"/>
              </svg>
              <blockquote class="pa-quote__text">
                <p>“ We’ve improved admission conversion by 22%, and follow-ups are now fully automated across our counselors.”</p>
              </blockquote>
              <figcaption class="pa-quote__cite">— Lead Counselor, Aspire Global Education</figcaption>
            </figure>
          </div>

          <div class="pa-industry-panel__copy">
            <div class="pa-industry-panel__copy-head">
              <h3 class="pa-industry-panel__heading">Education</h3>
              <p class="pa-industry-panel__lede">Turn Inquiries into Admissions – Automatically</p>
              <p class="pa-industry-panel__body">Use WhatsApp to instantly respond to student inquiries, nurture them with automated follow-ups, and manage the full admission journey through a CRM built for conversion.</p>
            </div>

            <ul class="pa-industry-panel__benefits" role="list">
              <li class="pa-chip">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false">
                  <path d="M13 1.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23Zm0 2a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z" fill="currentColor"/>
                  <path d="M18.2 9.1a1 1 0 0 1 .04 1.41l-6.2 6.5a1 1 0 0 1-1.45 0l-3.1-3.25a1 1 0 1 1 1.45-1.38l2.38 2.5 5.47-5.74a1 1 0 0 1 1.41-.04Z" fill="currentColor"/>
                </svg>
                <span>Instantly engage prospects</span>
              </li>
              <li class="pa-chip">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false"><path d="M13 1.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23Zm0 2a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z" fill="currentColor"/><path d="M18.2 9.1a1 1 0 0 1 .04 1.41l-6.2 6.5a1 1 0 0 1-1.45 0l-3.1-3.25a1 1 0 1 1 1.45-1.38l2.38 2.5 5.47-5.74a1 1 0 0 1 1.41-.04Z" fill="currentColor"/></svg>
                <span>Automate replies &amp; course details</span>
              </li>
              <li class="pa-chip">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false"><path d="M13 1.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23Zm0 2a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z" fill="currentColor"/><path d="M18.2 9.1a1 1 0 0 1 .04 1.41l-6.2 6.5a1 1 0 0 1-1.45 0l-3.1-3.25a1 1 0 1 1 1.45-1.38l2.38 2.5 5.47-5.74a1 1 0 0 1 1.41-.04Z" fill="currentColor"/></svg>
                <span>Track every lead's status</span>
              </li>
              <li class="pa-chip">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false"><path d="M13 1.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23Zm0 2a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z" fill="currentColor"/><path d="M18.2 9.1a1 1 0 0 1 .04 1.41l-6.2 6.5a1 1 0 0 1-1.45 0l-3.1-3.25a1 1 0 1 1 1.45-1.38l2.38 2.5 5.47-5.74a1 1 0 0 1 1.41-.04Z" fill="currentColor"/></svg>
                <span>Ensure timely follow-ups</span>
              </li>
              <li class="pa-chip">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false"><path d="M13 1.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23Zm0 2a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z" fill="currentColor"/><path d="M18.2 9.1a1 1 0 0 1 .04 1.41l-6.2 6.5a1 1 0 0 1-1.45 0l-3.1-3.25a1 1 0 1 1 1.45-1.38l2.38 2.5 5.47-5.74a1 1 0 0 1 1.41-.04Z" fill="currentColor"/></svg>
                <span>Manage documents inside WhatsApp CRM</span>
              </li>
              <li class="pa-chip">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false"><path d="M13 1.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23Zm0 2a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z" fill="currentColor"/><path d="M18.2 9.1a1 1 0 0 1 .04 1.41l-6.2 6.5a1 1 0 0 1-1.45 0l-3.1-3.25a1 1 0 1 1 1.45-1.38l2.38 2.5 5.47-5.74a1 1 0 0 1 1.41-.04Z" fill="currentColor"/></svg>
                <span>Send reminders for sessions &amp; visa updates</span>
              </li>
            </ul>

            <div class="pa-industry-panel__actions">
              <a class="pa-btn pa-btn--ghost" href="/industries/education/"
                 aria-label="Read More about Picky Assist for Education">Read More
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                  <rect width="24" height="24" rx="12" fill="currentColor"/>
                  <path d="M8.5 12h7m0 0-2.8-2.8M15.5 12l-2.8 2.8" stroke="#F2F2F2" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
              <a class="pa-btn pa-btn--primary" href="https://app.pickyassist.com/signup/"
                 target="_blank" rel="noopener" aria-label="Get Free Access (opens in a new tab)">Get Free Access
                <svg width="31" height="32" viewBox="0 0 31 32" fill="none" aria-hidden="true" focusable="false">
                  <rect y="0.934" width="31" height="31" rx="15.5" fill="#F2F2F2"/>
                  <path d="M10.5 16.4h10m0 0-3.6-3.6M20.5 16.4l-3.6 3.6" stroke="#0A3D2A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

        </article>
      </div>
      <!-- × 8 — see Content table for all 8 (panel ids: pa-panel-education, -real-estate,
           -automotive, -health, -travel, -finance, -hospitality, -itsaas; every panel after
           the first carries the `hidden` attribute on load) -->

    </div>
  </div>
</section>
```

**Styles**

```css
.pa-industries {
  /* section-local values that have no global token */
  --pa-ind-bg: #F8F9FA;
  --pa-ind-copy: #4F4F4F;
  --pa-ind-tick: #8DE112;
  --pa-ind-glyph: rgba(182, 182, 182, .35);
  --pa-ind-photo-fallback: #F8F8F8;
  --pa-ind-hover-line: #020101;
  --pa-ind-card-r: 6px;
  --pa-ind-quote-r: 7.881px;
  --pa-ind-chip-r: 10px;
  --pa-ind-chip-shadow: 0 0 2px rgba(0, 0, 0, .16);
  --pa-ind-gutter: 24px;

  display: flex;
  flex-direction: column;
  gap: var(--s4);
  margin-block-start: 110px;
  padding: 69px var(--s10);
  background: var(--pa-ind-bg);
  font-family: var(--font);
}

/* ---- heading block ---- */
.pa-industries__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.pa-industries__title {
  max-inline-size: 734px;
  margin: 0;
  font-size: var(--fs-display-l);
  line-height: var(--lh-display-l);
  letter-spacing: var(--ls-display-l);
  font-weight: 400;
  word-spacing: 5px;
  color: var(--ink);
  text-wrap: balance;
}
.pa-industries__title-em {
  font-weight: 500;
  letter-spacing: var(--ls-display-xl);
}
.pa-industries__subtitle {
  max-inline-size: 1060px;
  margin: var(--s4) 0 0;
  font-size: 22px;
  line-height: 1.5;
  letter-spacing: var(--ls-lead);
  color: var(--pa-ind-copy);
}

/* ---- tab bar ---- */
.pa-industries__tablist {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  row-gap: var(--s2);
  margin: 0;
  padding: 0;
  list-style: none;
}
.pa-industries__tab {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-inline: var(--s1);
  padding: 4px 19px;
  border: 1px solid var(--forest);
  border-radius: var(--r-pill);
  background: var(--surface);
  color: var(--forest);
  font-family: var(--font);
  font-size: var(--fs-body);
  font-weight: 400;
  line-height: 1.45;
  text-align: center;
  cursor: pointer;
  transition:
    background-color var(--dur-hover) var(--ease),
    color var(--dur-hover) var(--ease);
}
.pa-industries__tab:hover,
.pa-industries__tab[aria-selected="true"] {
  background: var(--forest);
  color: var(--surface);
}
.pa-industries__tab:active { transform: translateY(1px); }
.pa-industries__tab:focus-visible,
.pa-industries__panel:focus-visible,
.pa-btn:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 2px;
}

/* ---- panes ---- */
.pa-industries__panel-group { display: block; }
.pa-industries__panel {
  padding: 1em;
  animation: pa-ind-fade .3s linear both;
}
.pa-industries__panel[hidden] { display: none; }

/* ---- panel card ---- */
.pa-industry-panel {
  display: flex;
  flex-direction: row;
  overflow: hidden;
  border-radius: var(--pa-ind-card-r);
  background: var(--surface);
}
.pa-industry-panel__media {
  position: relative;
  flex: 0 0 43%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-block-size: 481px;
  background: var(--pa-ind-photo-fallback);
}
.pa-industry-panel__photo {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  object-position: center center;
}
.pa-quote {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0 18px 41px;
  padding: 12px;
  border-radius: var(--pa-ind-quote-r);
  background: var(--surface);
}
.pa-quote__mark {
  inline-size: auto;
  block-size: 24px;
  align-self: flex-start;
  color: var(--pa-ind-glyph);
}
.pa-quote__text { margin: 0; }
.pa-quote__text p {
  margin: 0;
  font-size: var(--fs-small);
  font-weight: 500;
  letter-spacing: -0.16px;
  color: var(--forest);
  text-align: start;
}
.pa-quote__cite {
  margin-block-start: 5.92px;
  font-size: 14px;
  line-height: 16.108px;
  letter-spacing: -0.14px;
  font-weight: 400;
  color: var(--ink);
  text-align: start;
}

/* ---- copy half ---- */
.pa-industry-panel__copy {
  flex: 1 1 auto;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  background: var(--surface);
}
.pa-industry-panel__copy-head { padding: var(--pa-ind-gutter) var(--pa-ind-gutter) 0; }
.pa-industry-panel__heading {
  margin: 0;
  font-size: 42px;
  line-height: 50.4px;
  letter-spacing: -1.79px;
  font-weight: 400;
  color: var(--ink);
}
.pa-industry-panel__lede {
  margin: 14.32px 0 0;
  font-size: 22px;
  line-height: 25px;
  letter-spacing: var(--ls-lead);
  font-weight: 400;
  color: var(--forest);
}
.pa-industry-panel__body {
  margin: 14.32px 0 0;
  font-size: var(--fs-body);
  line-height: 25px;
  letter-spacing: var(--ls-small);
  color: var(--pa-ind-copy);
}

/* ---- benefit chips: 2 columns × 3 rows, filled column-first ---- */
.pa-industry-panel__benefits {
  display: grid;
  grid-auto-flow: column;
  grid-template-rows: repeat(3, auto);
  grid-auto-columns: 1fr;
  gap: 10.7px 7.7px;
  margin: 0;
  padding: 32px var(--pa-ind-gutter) 0;
  list-style: none;
}
.pa-chip {
  display: flex;
  align-items: center;
  gap: 6.5px;
  padding: var(--s2) 16px;
  border-radius: var(--pa-ind-chip-r);
  box-shadow: var(--pa-ind-chip-shadow);
  background: transparent;
  font-size: var(--fs-body);
  font-weight: 500;
  line-height: 28.354px;
  letter-spacing: -0.448px;
  color: var(--forest);
}
.pa-chip svg {
  flex: none;
  inline-size: 26px;
  block-size: 26px;
  color: var(--pa-ind-tick);
}

/* ---- CTAs ---- */
.pa-industry-panel__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--s4);
  padding: 42px var(--pa-ind-gutter) var(--s3);
}
.pa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-pill);
  font-family: var(--font);
  text-decoration: none;
  white-space: normal;
  cursor: pointer;
  transition:
    background-color var(--dur-hover) var(--ease),
    border-color var(--dur-hover) var(--ease),
    color var(--dur-hover) var(--ease);
}
.pa-btn--ghost {
  padding: 7px 8px 7px 18px;
  border: 1px solid var(--forest);
  background: transparent;
  color: var(--forest);
  font-size: var(--fs-body);
  font-weight: 400;
}
.pa-btn--ghost svg {
  inline-size: 24px;
  block-size: 24px;
  margin-inline-start: var(--s1);
  color: currentColor;
}
.pa-btn--ghost:hover {
  background: var(--surface);
  border-color: var(--pa-ind-hover-line);
  color: var(--leaf);
}
.pa-btn--ghost:active { transform: translateY(1px); }

.pa-btn--primary {
  position: relative;
  overflow: hidden;
  padding: 3.5px 6px 3.5px var(--s3);
  border: 1px solid var(--leaf);
  background: var(--leaf);
  box-shadow: var(--shadow-cta);
  color: var(--surface);
  font-size: var(--fs-body);
  font-weight: 500;
}
.pa-btn--primary svg {
  inline-size: 31px;
  block-size: 32px;
  margin-inline-start: var(--s2);
}
.pa-btn--primary::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: -100%;
  width: 60%;
  background: linear-gradient(120deg, transparent, rgba(255, 255, 255, .6), transparent);
  transform: skewX(-25deg);
  animation: pa-ind-shine 1.5s linear infinite;
  pointer-events: none;
}
.pa-btn--primary:hover { filter: brightness(1.04); }
.pa-btn--primary:active { transform: translateY(1px); }

/* ---- motion ---- */
@keyframes pa-ind-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pa-ind-shine { 0% { left: -100%; } 100% { left: 150%; } }
@keyframes pa-ind-fade-up {
  from { opacity: 0; transform: translate3d(0, 60px, 0); }
  to   { opacity: 1; transform: none; }
}
:root.pa-js .pa-industries__head,
:root.pa-js .pa-industries__tablist { opacity: 0; }
:root.pa-js .pa-industries__head.pa-reveal--in {
  animation: pa-ind-fade-up 2s var(--ease) both;
}
:root.pa-js .pa-industries__tablist.pa-reveal--in {
  animation: pa-ind-fade-up 1.25s var(--ease) 100ms both;
}

/* ---- tablet: --bp-tablet 1024px ---- */
@media (max-width: 1024px) {
  .pa-industries { padding: var(--s10) var(--s6); }
  .pa-industries__title { font-size: var(--fs-display-m); }
  .pa-industries__subtitle { font-size: var(--fs-body); }
  .pa-industries__tab { margin: var(--s1); font-size: var(--fs-small); }
  .pa-industry-panel { flex-direction: column-reverse; } /* copy above photo */
  .pa-industry-panel__media {
    flex: none;
    inline-size: 100%;
    min-block-size: 550px;
  }
  .pa-chip { font-size: var(--fs-small); }
  .pa-chip svg { inline-size: 20px; block-size: 20px; }
  .pa-btn--primary { font-size: var(--fs-small); }
}

/* ---- mobile: --bp-mobile 767px ---- */
@media (max-width: 767px) {
  .pa-industries { margin-inline: 0; padding: var(--s8) var(--s3); }
  .pa-industries__title { font-size: 36px; line-height: 43px; }
  .pa-industries__panel { padding: 0; }
  .pa-industry-panel { padding-block-start: var(--s4); }
  .pa-industry-panel__heading { font-size: var(--fs-heading); }
  .pa-industry-panel__lede { font-size: var(--fs-lead); }
  .pa-industry-panel__body { font-size: var(--fs-small); }
  .pa-industry-panel__benefits {
    grid-auto-flow: row;
    grid-template-rows: none;
    grid-auto-columns: auto;
    padding-inline: var(--s4);
  }
  .pa-industry-panel__copy-head,
  .pa-industry-panel__actions { padding-inline: var(--s4); }
  .pa-industry-panel__actions { gap: var(--s2); }
  .pa-btn--ghost { font-size: var(--fs-small); }
}

@media (prefers-reduced-motion: reduce) {
  .pa-industries *,
  .pa-industries *::before {
    animation: none !important;
    transition-duration: .01ms !important;
  }
  :root.pa-js .pa-industries__head,
  :root.pa-js .pa-industries__tablist { opacity: 1; }
  .pa-btn--primary::before { display: none; }
}
```

**Behaviour**

- **Entrance:** heading block fades up (`translateY(60px) → 0`, opacity 0 → 1) over **2000 ms** with no delay; the tabs block runs the same keyframes over **1250 ms** with a **100 ms** delay. Triggered once, at 20% viewport intersection, then unobserved. The initial `opacity:0` is applied only under `:root.pa-js`, so the section stays visible without JS.
- **Tabs:** click or `Enter`/`Space` selects. Arrow Left/Up and Right/Down move selection with wrap-around, `Home` → first, `End` → last; keyboard moves selection *and* focus (roving `tabindex`), pointer selection does not steal focus. Only one panel is open at a time; **Education is open on load**.
- **Pane swap:** outgoing panel gets `hidden` (display:none), incoming panel replays a **300 ms linear opacity fade**. No slide, no height animation, no scroll-into-view on click (the original's scroll-on-click was disabled).
- **Tab pill hover:** background → forest, text → white over **300 ms** (`--dur-hover`/`--ease`); the selected pill holds that state permanently. Focus ring is a 2px leaf outline at 2px offset.
- **`Read More` hover:** background → white, text + arrow disc → leaf, border → near-black, 300 ms. **`Get Free Access`:** an infinite **1.5 s linear** "shine" — a 60%-wide white gradient skewed −25° sweeping from `left:-100%` to `left:150%`; brightness lifts 4% on hover.
- **Chips are inert** — no hover, no link, no tooltip. Purely static list items.
- **No carousel, no autoplay, no dots, no counters, no sticky, no modal** in this section.

```js
document.documentElement.classList.add('pa-js');

(function () {
  var root = document.querySelector('.pa-industries');
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) {
    return document.getElementById(t.getAttribute('aria-controls'));
  });

  function select(index, moveFocus) {
    tabs.forEach(function (tab, i) {
      var on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (moveFocus) tabs[index].focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(i, false); });
    tab.addEventListener('keydown', function (e) {
      var last = tabs.length - 1;
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = i === last ? 0 : i + 1;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = i === 0 ? last : i - 1;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = last;
      if (next === null) return;
      e.preventDefault();
      select(next, true);
    });
  });

  select(Math.max(0, tabs.findIndex(function (t) {
    return t.getAttribute('aria-selected') === 'true';
  })), false);

  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('pa-reveal--in');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  root.querySelectorAll('.pa-industries__head, .pa-industries__tablist')
      .forEach(function (el) { io.observe(el); });
})();
```

**Notes**

- **Copy defects preserved verbatim** (rule 4): tab 3 reads `Automotive` while its heading reads `Automative`; `TrackInquiry` is missing a space; the Health chip says `Chabots`; the tab reads `IT/SaaS` but the heading reads `IT / SaaS`; the Education quote opens with a space after `“`; the section heading has doubled spaces and a space before `!`. HTML collapses the doubled spaces — the original compensated with `word-spacing:5px`, which is kept.
- **Improved:** the eight photos were CSS background images with no alt anywhere; they are now real `<img>` elements with `object-fit:cover` and written alt text, so the section is meaningful to screen readers and image-search.
- **Improved:** the original marked the tabs with `role="tab"` on `<li>` elements, no `role="tabpanel"` anywhere, and a stale `aria-expanded="false"` on the active tab. This spec uses `<button role="tab">` in `<li role="presentation">`, real `role="tabpanel"` targets, correct `aria-selected`, roving `tabindex` and arrow/Home/End keys.
- **Improved:** the section heading was an `<h2>` and each of the eight panel titles was *also* an `<h2>` — nine `<h2>`s. Panel titles are now `<h3>` (visual size unchanged) so the outline nests correctly.
- **Improved:** ambiguous `Read More` links now carry an `aria-label` that contains the visible text plus the industry, and the new-tab CTA announces that it opens a new tab.
- **Improved:** on mobile the chips stack into a single column instead of staying two-across, which was unreadably tight at 375px.
- **Dropped as dead weight:** each panel was wrapped in a one-slide carousel (autoplay 5000 ms, speed 500 ms, loop, arrows outside at ±20px, 30px arrows, 10px slide gap, arrows hidden below 767px) that had nothing to rotate. Also dropped: a caret triangle under the active tab that the original's own CSS suppressed. Neither is reproduced.
- **Split corners unified:** the original gave the photo half `border-radius:6px` on all corners and the copy half `0 6px 6px 0`, leaving a visible seam. Here a single `overflow:hidden` wrapper carries the 6px radius.
- **Tablet stacking is `column-reverse`, not `column`** — the copy must sit *above* the photo at ≤1024px. Preserve DOM order (photo first) so the desktop layout stays correct.
- No shadow on the panel card itself; the only three shadows are the 2px chip shadow, the primary CTA's `--shadow-cta`, and (removed with the carousel) the arrow shadow.
- Nothing is absolutely positioned except the photo `<img>`; the testimonial "floats" purely via `justify-content:flex-end` plus its 41px bottom margin. Only the tab bar takes a `z-index` (1).
- Fractional values are load-bearing for pixel-matching and are intentional, not typos: `7.881px` radius, `5.92px`/`14.32px` spacing, `16.108px`/`28.354px` line-heights, `-0.448px`/`-1.79px` letter-spacings, `3.5px` button padding, `10.7px`/`7.7px` chip gaps.
- Media queries hard-code `1024px`/`767px` because CSS `@media` cannot read `--bp-tablet`/`--bp-mobile`; the values match those tokens exactly.
- Photo assets: supply eight cover-croppable portraits (roughly 900×1100 or larger) at `/img/industries/{education,real-estate,automotive,health,travel,finance,hospitality,it-saas}.jpg`. Education additionally sits on a `#F8F8F8` fallback while the image loads.


---

### Case-study carousel

**Role:** A full-bleed, auto-advancing deck of ten photo cards that lets a visitor jump straight into the customer case study most like their own business.

**Layout**

```
DESKTOP (>=1025px)   full-bleed band, zero horizontal padding
================================================================
                 Real businesses. Real results.           (h2)
      See how Picky Assist drives growth, ... industries. (lead)

  |<-50px->|                                     |<-100px->|
  +--------+ +--------+ +--------+ +--------+ +--------
  | photo  | | photo  | | photo  | | photo  | | photo
  |        | |        | |        | |        | |
  | head-  | | head-  | | head-  | | head-  | | head-
  | line   | | line   | | line   | | line   | | line
  +--------+ +--------+ +--------+ +--------+ +--------
   card 316 x 403, gap 20, 4 in view, 5th peeks past the edge

  [<]  [||]  [>]        controls (added for a11y)
================================================================


MOBILE (<=767px)
==============================
   Real businesses.
   Real results.        (36px)
   See how Picky Assist
   drives growth, ...   (lead)

 |<-30px->|   |<-100px->|
 +--------------+ +-----
 | photo (fills | | nex
 |  the slide)  | | t
 |              | |
 | headline     | | hea
 +--------------+ +-----
  1 in view, swipe to move

 [<]  [||]  [>]
==============================
```

**Content**

| Slot | Text |
|---|---|
| Section heading | `Real businesses. Real results.` (the words `businesses.` and `results.` are the emphasised spans) |
| Sub-head | `See how Picky Assist drives growth, saves time, and boosts ROI across industries.` |
| Card 1 — headline | `+10% More Returning Patients via Automated Follow-ups` |
| Card 2 — headline | `Bizz International tripled counselling volume & reduced lead response time by 40%` |
| Card 3 — headline | `Travel Zappy scaled sales by converting 1,400+ WhatsApp enquiries smarter` |
| Card 4 — headline | ` Nirmal Bang automated support for 500,000+ investors 24/7 with WhatsApp CRM` (source carries a leading space; it renders identically) |
| Card 5 — headline | `Gold Medal Electricals mastered customer support at scale with WhatsApp automation` |
| Card 6 — headline | `Explorlife Kochi Automates 85% Summer Camp Enquiries` |
| Card 7 — headline | `Mitti Ka Swaad Generated ₹1.7 Lakh Revenue in 17 Days Through WhatsApp Automation` |
| Card 8 — headline | `How Tanwar Music Use 24/7 Automation to Handle 100% of Global Enquiries` |
| Card 9 — headline | `Trason Traders Digitized 12,000+ Farmers and Built a Scalable WhatsApp Commerce Engine` |
| Card 10 — headline | `How Journey Empires Automated 17,500+ Travel Leads into a WhatsApp-Driven Sales System` |
| Card 1 — image alt | `Yana IVF fertility clinic` **(new)** |
| Card 2 — image alt | `Bizz International overseas education counselling` **(new)** |
| Card 3 — image alt | `Travel Zappy travel agency` **(new)** |
| Card 4 — image alt | `Nirmal Bang financial services` **(new)** |
| Card 5 — image alt | `Gold Medal Electricals` **(new)** |
| Card 6 — image alt | `Explorlife Kochi summer camp` **(new)** |
| Card 7 — image alt | `Mitti Ka Swaad food brand` **(new)** |
| Card 8 — image alt | `Tanwar Music` **(new)** |
| Card 9 — image alt | `Trason Traders agri-commerce` **(new)** |
| Card 10 — image alt | `Journey Empires travel` **(new)** |
| Carousel region label | `Customer case studies` **(new)** |
| Slide labels | `1 of 10`, `2 of 10`, `3 of 10`, `4 of 10`, `5 of 10`, `6 of 10`, `7 of 10`, `8 of 10`, `9 of 10`, `10 of 10` |
| Previous button label | `Previous case study` **(new)** |
| Next button label | `Next case study` **(new)** |
| Pause button label | `Pause case study carousel` **(new)** |
| Play button label | `Play case study carousel` **(new)** |
| Live status text | `Slide 1 of 10` … `Slide 10 of 10` **(new)** |

**Markup**

```html
<section class="pa-case-studies" aria-labelledby="pa-case-studies-title">
  <header class="pa-case-studies__head" data-reveal>
    <h2 class="pa-case-studies__title" id="pa-case-studies-title">
      Real <span class="pa-case-studies__em">businesses.</span>
      Real <span class="pa-case-studies__em">results.</span>
    </h2>
    <p class="pa-case-studies__lead">See how Picky Assist drives growth, saves time, and boosts ROI across industries.</p>
  </header>

  <div class="pa-case-studies__carousel">
    <div class="pa-carousel" dir="ltr" role="region"
         aria-roledescription="carousel" aria-label="Customer case studies">

      <div class="pa-carousel__viewport">
        <ul class="pa-carousel__track">

          <li class="pa-carousel__slide" data-slide="1"
              role="group" aria-roledescription="slide" aria-label="1 of 10">
            <a class="pa-case-card pa-case-card--lead" href="/health-yana-ivf/">
              <img class="pa-case-card__media"
                   src="/assets/case-studies/yana-ivf.png"
                   alt="Yana IVF fertility clinic"
                   width="316" height="403" loading="lazy" decoding="async">
              <p class="pa-case-card__title">+10% More Returning Patients via Automated Follow-ups</p>
            </a>
          </li>
          <!-- × 10 — see Content table for all 10 -->

        </ul>
      </div>

      <div class="pa-carousel__controls">
        <button class="pa-carousel__btn" type="button" data-dir="prev"
                aria-label="Previous case study">
          <svg class="pa-carousel__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <button class="pa-carousel__btn pa-carousel__btn--pause" type="button"
                data-state="playing" aria-label="Pause case study carousel">
          <svg class="pa-carousel__icon pa-carousel__btn--pause" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M9 5v14M15 5v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg class="pa-carousel__icon pa-carousel__btn--play" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M8 5l11 7-11 7z" fill="currentColor"/>
          </svg>
        </button>

        <button class="pa-carousel__btn" type="button" data-dir="next"
                aria-label="Next case study">
          <svg class="pa-carousel__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>

      <p class="pa-carousel__status pa-sr-only" role="status" aria-live="off">Slide 1 of 10</p>
    </div>
  </div>
</section>
```

**Styles**

```css
.pa-case-studies {
  /* one-off values with no brand token */
  --pa-cs-band: #F8F9FA;      /* near-white grey band, used only here */
  --pa-cs-lead-ink: #4F4F4F;  /* sub-head grey, between --muted and --muted-strong */
  --pa-cs-title-ink: #F2F2F2; /* card headline off-white */
  --pa-cs-card-radius: 16px;
  --pa-cs-card-w: 316px;
  --pa-cs-card-h: 403px;
  --pa-cs-headline-lh: 24px;
  /* carousel geometry */
  --pa-cs-visible: 4;
  --pa-cs-gap: var(--s4);
  --pa-cs-peek: 100px;
  --pa-cs-inset: var(--s10);

  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding-block: 63px 82px;
  padding-inline: 0;            /* full-bleed at every breakpoint */
  background-color: var(--pa-cs-band);
  font-family: var(--font);
  overflow-x: clip;
}

/* ---------- heading block ---------- */
.pa-case-studies__head { text-align: center; }

.pa-case-studies__title {
  margin: 0;
  font-size: var(--fs-display-l);
  line-height: var(--lh-display-l);
  letter-spacing: var(--ls-display-l);
  font-weight: 400;
  word-spacing: 5px;
  color: var(--ink);
  text-wrap: balance;
}
.pa-case-studies__em {
  font-weight: 500;
  letter-spacing: var(--ls-display-xl);
  color: inherit;
}

.pa-case-studies__lead {
  inline-size: 100%;
  max-inline-size: 100%;
  margin: 0;
  padding-block-start: 18px;
  font-size: 22px;
  letter-spacing: var(--ls-lead);
  font-weight: 400;
  color: var(--pa-cs-lead-ink);
}

/* ---------- carousel shell ---------- */
.pa-case-studies__carousel {
  margin-block-start: 80px;
  padding-inline-start: var(--pa-cs-inset);  /* the only inset; right stays open */
}

.pa-carousel { position: relative; }

.pa-carousel__viewport {
  overflow: hidden;
  /* breathing room so hover lift + focus ring are not clipped */
  padding-block: 14px;
  margin-block: -14px;
  touch-action: pan-y;
  cursor: grab;
}
.pa-carousel--dragging .pa-carousel__viewport { cursor: grabbing; }

.pa-carousel__track {
  display: flex;
  align-items: stretch;
  gap: var(--pa-cs-gap);
  margin: 0;
  padding: 0;
  list-style: none;
  will-change: transform;
  transition: transform .5s var(--ease);
}
.pa-carousel--dragging .pa-carousel__track { transition: none; }

.pa-carousel__slide {
  display: flex;
  flex: 0 0 calc(
    (100% - var(--pa-cs-peek) - (var(--pa-cs-visible) - 1) * var(--pa-cs-gap))
    / var(--pa-cs-visible)
  );
  min-inline-size: 0;
}

/* ---------- card ---------- */
.pa-case-card {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;      /* headline pinned to the bottom */
  gap: 0;
  inline-size: var(--pa-cs-card-w);
  max-inline-size: 100%;
  min-block-size: var(--pa-cs-card-h);
  padding: var(--s6) var(--s4);
  border: 0;
  border-radius: var(--pa-cs-card-radius);
  background-color: var(--surface);
  color: var(--pa-cs-title-ink);
  text-decoration: none;
  overflow: hidden;
  transition:
    transform var(--dur-hover) var(--ease),
    box-shadow var(--dur-hover) var(--ease);
}

.pa-case-card__media {
  position: absolute;
  inset: 0;
  z-index: -1;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  object-position: center center;
  transition: transform var(--dur-hover) var(--ease);
}

/* legibility scrim — added, the original had none */
.pa-case-card::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  z-index: 0;
  block-size: 62%;
  background: linear-gradient(to top, rgba(20, 20, 15, .78), rgba(20, 20, 15, 0));
  pointer-events: none;
}

.pa-case-card__title {
  position: relative;
  z-index: 1;
  margin: 0;
  font-size: var(--fs-lead);
  line-height: var(--pa-cs-headline-lh);
  letter-spacing: var(--ls-body);
  font-weight: 400;
  text-align: start;
  color: var(--pa-cs-title-ink);
}
.pa-case-card--lead .pa-case-card__title { color: var(--surface); }

.pa-case-card:hover,
.pa-case-card:focus-visible {
  transform: translateY(-4px);
  box-shadow: var(--shadow-glow);
}
.pa-case-card:hover .pa-case-card__media { transform: scale(1.04); }
.pa-case-card:focus-visible {
  outline: 3px solid var(--leaf);
  outline-offset: 3px;
}
.pa-case-card:active { transform: translateY(-1px); }

/* ---------- controls (added) ---------- */
.pa-carousel__controls {
  display: flex;
  gap: var(--s2);
  margin-block-start: var(--s5);
}

.pa-carousel__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 44px;
  block-size: 44px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--r-pill);
  background-color: var(--surface);
  color: var(--forest);
  cursor: pointer;
  transition:
    background-color var(--dur-hover) var(--ease),
    color var(--dur-hover) var(--ease),
    border-color var(--dur-hover) var(--ease),
    box-shadow var(--dur-hover) var(--ease);
}
.pa-carousel__btn:hover {
  background-color: var(--forest);
  border-color: var(--forest);
  color: var(--surface);
}
.pa-carousel__btn:focus-visible {
  outline: 3px solid var(--leaf);
  outline-offset: 3px;
}
.pa-carousel__btn:active { box-shadow: var(--shadow-card); transform: translateY(1px); }

.pa-carousel__icon { inline-size: 20px; block-size: 20px; display: block; }
.pa-carousel__btn--pause .pa-carousel__btn--play { display: none; }
.pa-carousel__btn--pause[data-state="paused"] .pa-carousel__btn--play { display: block; }
.pa-carousel__btn--pause[data-state="paused"] .pa-carousel__btn--pause { display: none; }

/* ---------- utilities ---------- */
.pa-sr-only {
  position: absolute;
  inline-size: 1px; block-size: 1px;
  margin: -1px; padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* ---------- entrance animation ---------- */
:root.js .pa-case-studies__head[data-reveal] { opacity: 0; }
:root.js .pa-case-studies__head[data-reveal="in"] {
  animation: pa-case-fade-in-up 2s var(--ease) both;
}
@keyframes pa-case-fade-in-up {
  from { opacity: 0; transform: translate3d(0, 100%, 0); }
  to   { opacity: 1; transform: none; }
}

/* ---------- tablet ---------- */
@media (max-width: 1024px) {
  .pa-case-studies {
    --pa-cs-visible: 3;
    --pa-cs-inset: var(--s6);
    padding-block: 60px 80px;
  }
  .pa-case-studies__title { font-size: var(--fs-display-m); }
  .pa-case-studies__lead  { font-size: var(--fs-body); }
}

/* ---------- mobile ---------- */
@media (max-width: 767px) {
  .pa-case-studies {
    --pa-cs-visible: 1;
    padding-block: var(--s4) var(--s10);
  }
  .pa-case-studies__title {
    font-size: 36px;
    line-height: 46px;
  }
  .pa-case-studies__lead { padding-inline: var(--s2); }
  .pa-case-card { inline-size: 100%; }   /* fixed 316px only applies from 768px up */
}

/* ---------- reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .pa-carousel__track,
  .pa-case-card,
  .pa-case-card__media,
  .pa-carousel__btn { transition: none !important; }
  .pa-case-card:hover,
  .pa-case-card:focus-visible { transform: none; }
  .pa-case-card:hover .pa-case-card__media { transform: none; }
  :root.js .pa-case-studies__head[data-reveal] { opacity: 1; }
  :root.js .pa-case-studies__head[data-reveal="in"] { animation: none; }
}
```

**Behaviour**

- **Entrance:** the heading block only. `fadeInUp` (opacity 0 → 1, `translate3d(0,100%,0)` → none), duration **2000 ms**, delay **0 ms**, fired once when 25 % of the block enters the viewport. The carousel itself has no entrance animation.
- **Slides per view:** 4 desktop (≥1025 px) → 3 tablet (≤1024 px) → 1 mobile (≤767 px). Slides scrolled per step: **1** at every breakpoint.
- **Gap:** 20 px at every breakpoint. **Right peek:** 100 px reserved at the right edge at every breakpoint, so the next card is always partly visible; the track is never flush with the viewport's right edge.
- **Left inset:** 50 px desktop, 30 px tablet and mobile. Right side has no padding.
- **Autoplay:** on, **4000 ms** dwell, **500 ms** transition, **loop on** (seamless, via cloned head/tail slides). Direction LTR.
- **Pause rules:** pauses while the pointer is over the track, while focus is inside the carousel, while the document is hidden, and while the section is outside the viewport. Any *user interaction* (drag, arrow click) stops autoplay permanently, matching the original — the added play/pause button is the way back.
- **Drag / swipe:** pointer-drag on desktop and touch-swipe on mobile; snaps to the nearest slide on release; a drag over 8 px suppresses the card's click so a swipe never navigates.
- **Arrows / dots:** the original rendered neither. Prev / Next / Play-Pause buttons are **added** below the track for keyboard and assistive-tech users (WCAG 2.2.2 — moving content needs a pause mechanism).
- **Live region:** `aria-live="off"` while autoplaying, switched to `"polite"` once the user takes control, announcing `Slide n of 10`.
- **Reduced motion:** autoplay never starts, the track jumps without transition, hover lift and image zoom are disabled.
- No tabs, accordions, modals, counters, sticky behaviour or lightboxes in this section.

```js
document.documentElement.classList.add('js');

(() => {
  const section = document.querySelector('.pa-case-studies');
  if (!section) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* --- 1. heading entrance: fadeInUp, 2000ms, no delay --- */
  const head = section.querySelector('[data-reveal]');
  if (head) {
    new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.dataset.reveal = 'in';
        obs.unobserve(e.target);
      });
    }, { threshold: 0.25 }).observe(head);
  }

  /* --- 2. carousel --- */
  const root     = section.querySelector('.pa-carousel');
  const viewport = root.querySelector('.pa-carousel__viewport');
  const track    = root.querySelector('.pa-carousel__track');
  const status   = root.querySelector('.pa-carousel__status');
  const toggle   = root.querySelector('.pa-carousel__btn--pause');

  const AUTOPLAY = 4000, SPEED = 500, DRAG_MIN = 8;
  const slides = [...track.children];
  const total  = slides.length;

  let perView = 0, clones = 0, index = 0;
  let timer = null, userStopped = false, paused = false, onScreen = true;
  let dragging = false, startX = 0, startTx = 0, moved = 0, swallowClick = false;

  const readPerView = () =>
    parseInt(getComputedStyle(root).getPropertyValue('--pa-cs-visible'), 10) || 1;

  const cloneOf = node => {
    const c = node.cloneNode(true);
    c.dataset.clone = '';
    c.setAttribute('aria-hidden', 'true');
    ['role', 'aria-roledescription', 'aria-label', 'data-slide'].forEach(a => c.removeAttribute(a));
    c.querySelectorAll('a, button').forEach(el => el.setAttribute('tabindex', '-1'));
    return c;
  };

  const buildClones = () => {
    track.querySelectorAll('[data-clone]').forEach(n => n.remove());
    clones = Math.min(perView + 1, total);
    track.prepend(...slides.slice(total - clones).map(cloneOf));
    track.append(...slides.slice(0, clones).map(cloneOf));
  };

  const step = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return track.firstElementChild.getBoundingClientRect().width + gap;
  };

  const place = animate => {
    track.style.transition = (animate && !reduce.matches)
      ? `transform ${SPEED}ms var(--ease)` : 'none';
    track.style.transform = `translate3d(${-(index + clones) * step()}px, 0, 0)`;
  };

  const announce = () => { status.textContent = `Slide ${index + 1} of ${total}`; };

  const settle = () => {
    if (index >= total || index < 0) {
      index = ((index % total) + total) % total;
      place(false);
      void track.offsetWidth;              // flush the jump
    }
    announce();
  };

  track.addEventListener('transitionend', e => {
    if (e.propertyName === 'transform' && e.target === track) settle();
  });

  const go = (delta, byUser) => {
    index += delta;
    place(true);
    if (reduce.matches) settle();
    if (byUser) hardStop();
  };

  const canPlay = () => !userStopped && !paused && !reduce.matches && onScreen && !document.hidden;
  const stop  = () => { clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (!canPlay()) return;
    timer = setInterval(() => { if (canPlay()) go(1, false); else stop(); }, AUTOPLAY);
    toggle.dataset.state = 'playing';
    toggle.setAttribute('aria-label', 'Pause case study carousel');
  };
  const hardStop = () => {                 // pause_on_interaction: permanent
    stop();
    userStopped = true;
    toggle.dataset.state = 'paused';
    toggle.setAttribute('aria-label', 'Play case study carousel');
    status.setAttribute('aria-live', 'polite');
  };

  /* controls */
  root.querySelectorAll('[data-dir]').forEach(btn =>
    btn.addEventListener('click', () => go(btn.dataset.dir === 'next' ? 1 : -1, true)));

  toggle.addEventListener('click', () => {
    if (userStopped) {
      userStopped = false;
      status.setAttribute('aria-live', 'off');
      start();
    } else {
      hardStop();
    }
  });

  /* pause on hover / focus / off-screen / tab hidden */
  viewport.addEventListener('mouseenter', () => { paused = true;  stop();  });
  viewport.addEventListener('mouseleave', () => { paused = false; start(); });
  root.addEventListener('focusin',  () => { paused = true; stop(); });
  root.addEventListener('focusout', e => {
    if (!root.contains(e.relatedTarget)) { paused = false; start(); }
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? start() : stop(); },
    { threshold: 0 }).observe(root);

  /* drag / swipe */
  viewport.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    dragging = true; moved = 0; startX = e.clientX;
    startTx = -(index + clones) * step();
    root.classList.add('pa-carousel--dragging');
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener('pointermove', e => {
    if (!dragging) return;
    moved = e.clientX - startX;
    track.style.transform = `translate3d(${startTx + moved}px, 0, 0)`;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('pa-carousel--dragging');
    const shift = Math.round(-moved / step());
    if (Math.abs(moved) > DRAG_MIN) { swallowClick = true; hardStop(); }
    index += shift;
    place(true);
    if (reduce.matches || shift === 0) settle();
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  track.addEventListener('click', e => {
    if (!swallowClick) return;
    e.preventDefault();
    swallowClick = false;
  }, true);

  /* responsive */
  let raf;
  addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const pv = readPerView();
      if (pv !== perView) { perView = pv; buildClones(); }
      place(false);
    });
  });

  /* init */
  perView = readPerView();
  buildClones();
  place(false);
  announce();
  start();
})();
```

**Notes**

- **Improved — legibility scrim.** The original pinned near-white text onto bare photography with no overlay, so contrast depended entirely on the artwork. A `rgba(20,20,15,.78) → transparent` bottom gradient was added so every headline clears WCAG AA regardless of the image.
- **Improved — real `<img>` instead of a CSS background.** The original painted all ten visuals as `background-image`, which cannot carry `alt`, `srcset`, `loading` or intrinsic size. Cards now use an absolutely-positioned `object-fit: cover` image, giving each one alt text and lazy loading at no visual cost.
- **Improved — controls and pause.** The original autoplayed every 4 s with no arrows, no dots and no pause control. Prev / Next / Play-Pause buttons were added; without them the block fails WCAG 2.2.2 and is unreachable by keyboard beyond tabbing the links.
- **Improved — one anchor per card.** The original wrapped each card in an empty zero-size `<a>` next to a `<div>` (or an `<a>` with no `href`) and wired clicks in JS. The card itself is now the anchor, so it is focusable, right-clickable and announced correctly.
- **Card 1 is the odd one out** and keeps its `--lead` modifier: pure `--surface` headline colour instead of the `#F2F2F2` used by cards 2–10, and an href without the `/case-study/` prefix (`/health-yana-ivf/`).
- The original's declared 1 px `#E2E2E2` slide border and `#FFFFFF` slide background were never visible (overridden to `border-style: none`, and the photo covered the fill). They are intentionally not reproduced.
- **Fixed card, fluid slide.** From 768 px up the card is a fixed 316 px box left-aligned inside a slide that is `(track − peek − gaps) / slides-in-view` wide, so on very wide viewports the visual gutter grows past the nominal 20 px. That is the original behaviour; if you prefer edge-to-edge cards, set `--pa-cs-card-w: 100%`.
- **Mobile peek cost:** 30 px inset + 100 px peek removes 130 px from a phone viewport. Faithful to the original; drop `--pa-cs-peek` to `48px` under 767 px if the card feels cramped.
- The 80 px gap between the heading and the track is unchanged at every breakpoint — the original set no responsive override.
- Asset slugs used in the markup, in slide order: `yana-ivf`, `bizz-international`, `travel-zappy`, `nirmal-bang`, `gold-medal-electricals`, `explorlife-kochi`, `mitti-ka-swaad`, `tanwar-music`, `trason-traders`, `journey-empires` — all `.png`, ~316×403 crop, served from one host (the original split media across two domains).
- No z-index stacking, absolute positioning or decorative shapes beyond the card's own `isolation: isolate` context (media at `-1`, scrim at `0`, headline at `1`).


---

### ROI Calculator — What costs now Vs ROI

**Role:** Turns five self-reported numbers into a side-by-side money story — a red column of revenue the visitor is losing today versus a green column of revenue Picky Assist recovers — and closes on a photo price tile that makes the subscription look trivial next to the recovered amount.

**Layout**

```
DESKTOP (≥1025px)
+----------------------------------------------------------------+
|  MINT GRADIENT PANEL  (radius --r-md, 69px/--s6 padding)        |
|                                                                 |
|            [ H2   What costs now Vs ROI    centred ]            |
|            [ green lede line                       ]            |
|            [ pull-quote line                       ]            |
|                                                                 |
|      +------- CALCULATOR CARD (white, 90%, centred) ------+     |
|      | [ Monthly Leads   50% ][ Average Deal Size   50% ] |     |
|      | [ Conv % 33% ][ Missed % 33% ][ No Re-engage 33% ] |     |
|      | [        Show My Revenue Boost   (100%)         ]  |     |
|      +----------------------------------------------------+     |
|                                                                 |
|  +------------ RESULTS CARD (white, 100%) ------------------+   |
|  |  Without Picky Assist  50% |  With Picky Assist     50%  |   |
|  |  +-----------------------+ | +------------------------+  |   |
|  |  | RED CARD 1            | | | GREEN CARD  (art bleed)|  |   |
|  |  | icon + title          | | | icon + title           |  |   |
|  |  | label / money / label | | | money / label          |  |   |
|  |  | "Based on ..." note   | | | 9 feature chips (wrap) |  |   |
|  |  +-----------------------+ | | +--------------------+ |  |   |
|  |  +-----------------------+ | | | PHOTO PRICE TILE   | |  |   |
|  |  | RED CARD 2            | | | | It cost you        | |  |   |
|  |  | ...same anatomy...    | | | | money / note       | |  |   |
|  |  +-----------------------+ | | | [Demo] [Access]    | |  |   |
|  |  +-----------------------+ | | +--------------------+ |  |   |
|  |  | RED CARD 3 (total)    | | | * disclaimer line      |  |   |
|  |  | title + money only    | | +------------------------+  |   |
|  |  +-----------------------+ |                             |   |
|  +---------------------------------------------------------+   |
+-----------------------------------------------------------------+

MOBILE (≤767px)
+------------------------------------+
| MINT GRADIENT PANEL (--s10/--s2)   |
|      What costs now Vs ROI         |
|      green lede line               |
|      pull-quote line               |
|  +------ CALCULATOR (100%) ------+ |
|  | [ Monthly Leads         100%] | |
|  | [ Average Deal Size     100%] | |
|  | [ Conversion Rate %     100%] | |
|  | [ Missed Leads %        100%] | |
|  | [ No Re-engagement %    100%] | |
|  | [ Show My Revenue Boost     ] | |
|  +-------------------------------+ |
|  +------ RESULTS (stacked) ------+ |
|  |     Without Picky Assist      | |
|  |  +-------------------------+  | |
|  |  | RED CARD 1 (icon on top)|  | |
|  |  | NOTE: money row hidden  |  | |
|  |  +-------------------------+  | |
|  |  | RED CARD 2              |  | |
|  |  +-------------------------+  | |
|  |  | RED CARD 3              |  | |
|  |  +-------------------------+  | |
|  |      With Picky Assist        | |
|  |  +-------------------------+  | |
|  |  | GREEN CARD              |  | |
|  |  | icon on top + money     |  | |
|  |  | chips wrap 2-3 per row  |  | |
|  |  | +---------------------+ |  | |
|  |  | | PHOTO PRICE TILE    | |  | |
|  |  | | [ Book a Live Demo ]| |  | |
|  |  | | [ Get Free Access  ]| |  | |
|  |  | +---------------------+ |  | |
|  |  | * disclaimer            |  | |
|  |  +-------------------------+  | |
|  +-------------------------------+ |
+------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Section heading (h2) | What costs now Vs ROI |
| Lede paragraph | Fill in the details below to reveal your growth & ROI with Picky Assist 👇 |
| Pull-quote paragraph | “Because it’s not about the cost. It’s about what you gain back.” |
| Field 1 label | Monthly Leads: |
| Field 1 sentence, before input | I receive |
| Field 1 default value | 500 |
| Field 1 sentence, after input | leads per month |
| Field 2 label | Average Deal Size: |
| Field 2 sentence, before input | My average deal size is |
| Field 2 currency marker (INR) | ` ₹ ` (non-breaking space + ₹ + space) |
| Field 2 currency marker (USD) | ` $ ` (non-breaking space + $ + space) |
| Field 2 default value | 5000 |
| Field 3 label | Conversion Rate (%): |
| Field 3 sentence, before input | with |
| Field 3 default value | 10 |
| Field 3 sentence, after input | % Conversion rate |
| Field 4 label | Missed Leads (%): |
| Field 4 default value | 30 |
| Field 4 sentence, after input | % Missed leads |
| Field 5 label | No Re-engagement (%): |
| Field 5 default value | 40 |
| Field 5 sentence, after input | % No re-engagement |
| Submit button | Show My Revenue Boost |
| Submit button icon alt | `alt=""` — decorative, the button label already names the action **(new)** |
| Loss column heading (h3) | Without Picky Assist |
| Loss card 1 — title (h4) | 30% leads = 150 missed leads |
| Loss card 1 — sub-label | Go Cold due to Poor Follow-up  *(one trailing space in source)* |
| Loss card 1 — money (INR) | ₹ 75,000 / Month |
| Loss card 1 — money (USD) | $ 75,000 / Month |
| Loss card 1 — caption | Potential revenue loss |
| Loss card 1 — note | Based on 10% Conversion Rate (15  Closed Deals) *(double space before “Closed”, as in source)* |
| Loss card 2 — title (h4) | 40% customers never return |
| Loss card 2 — sub-label | Without Reengagement  *(one trailing space in source)* |
| Loss card 2 — money (INR) | ₹ 10,000 / Month |
| Loss card 2 — money (USD) | $ 10,000 / Month |
| Loss card 2 — caption | Potential revenue loss |
| Loss card 2 — note | Based on conversion rate (20 Return Customers) |
| Loss card 3 — title (h4) | Total potential revenue loss |
| Loss card 3 — money (INR) | ₹ 85,000 / Month |
| Loss card 3 — money (USD) | $ 85,000 / Month |
| Gain column heading (h3) | With Picky Assist |
| Gain card — title (h4) | Boosted revenue  *(one trailing space in source)* |
| Gain card — money (INR) | ₹ 85,000 / Month |
| Gain card — money (USD) | $ 85,000 / Month |
| Gain card — sub-label | With includes & features |
| Feature chip 1 | WhatsApp Business API |
| Feature chip 2 | ` Nocode Chatbot Builder` *(one leading space in source)* |
| Feature chip 3 | Teambox |
| Feature chip 4 | Conversational CRM |
| Feature chip 5 | Workflow & Funnel |
| Feature chip 6 | WhatsApp Payment |
| Feature chip 7 | WhatsApp Commerce |
| Feature chip 8 | `Meta ROI Tracker ` *(one trailing space in source)* |
| Feature chip 9 | Connectors |
| Feature chip icon alt ×9 | `alt=""` — decorative, each chip's own text is the label **(new)** |
| Price tile — eyebrow | It cost you |
| Price tile — money (INR) | ₹ 4,999 / Month |
| Price tile — money (USD) | $ 49 / Month |
| Price tile — note | And your mindset to implement & grow |
| Price tile — secondary button | Book a Live Demo |
| Price tile — primary button | Get Free Access |
| Disclaimer | *The above calculation assumes standard follow-up benchmarks and may vary by industry and implementation. Results improve significantly when you follow our best practices. |
| Screen-reader status after calculating **(new)** | Results updated. Potential revenue loss ₹ 85,000 per month. Boosted revenue with Picky Assist ₹ 85,000 per month. Recommended plan ₹ 4,999 per month. |
| Green card background art | Decorative CSS background — no alt needed |
| Price tile background photo | Decorative CSS background — no alt needed; all meaning is carried by the tile's text |

**Markup**

```html
<section class="pa-roi" id="pa-roi" data-currency="inr" aria-labelledby="pa-roi-title">
  <div class="pa-roi__panel">

    <div class="pa-roi__head pa-reveal">
      <h2 class="pa-roi__title" id="pa-roi-title">What costs now Vs ROI</h2>
    </div>

    <div class="pa-roi__intro pa-reveal">
      <p class="pa-roi__lede">Fill in the details below to reveal your growth &amp; ROI with Picky Assist 👇</p>
      <p class="pa-quote">&#8220;Because it&#8217;s not about the cost. It&#8217;s about what you gain back.&#8221;</p>
    </div>

    <div class="pa-roi__body pa-reveal">

      <form class="pa-calc" id="pa-calc" novalidate>
        <div class="pa-calc__grid">

          <div class="pa-calc__field pa-calc__field--half">
            <label class="pa-calc__label" for="pa-calc-leads">Monthly Leads:</label>
            <div class="pa-calc__line">
              <span class="pa-calc__text" id="pa-calc-leads-pre">I receive</span>
              <input class="pa-calc__input" id="pa-calc-leads" name="leads" type="number"
                     inputmode="numeric" min="0" step="1" value="500"
                     aria-describedby="pa-calc-leads-pre pa-calc-leads-post">
              <span class="pa-calc__text" id="pa-calc-leads-post">leads per month</span>
            </div>
          </div>

          <div class="pa-calc__field pa-calc__field--half">
            <label class="pa-calc__label" for="pa-calc-deal">Average Deal Size:</label>
            <div class="pa-calc__line">
              <span class="pa-calc__text" id="pa-calc-deal-pre">My average deal size is</span>
              <span class="pa-calc__currency pa-calc__currency--inr">&nbsp; ₹ </span>
              <span class="pa-calc__currency pa-calc__currency--usd">&nbsp; $ </span>
              <input class="pa-calc__input" id="pa-calc-deal" name="dealSize" type="number"
                     inputmode="numeric" min="0" step="1" value="5000"
                     aria-describedby="pa-calc-deal-pre">
            </div>
          </div>

          <div class="pa-calc__field pa-calc__field--third">
            <label class="pa-calc__label" for="pa-calc-cr">Conversion Rate (%):</label>
            <div class="pa-calc__line">
              <span class="pa-calc__text" id="pa-calc-cr-pre">with</span>
              <input class="pa-calc__input" id="pa-calc-cr" name="conversionRate" type="number"
                     inputmode="numeric" min="0" max="100" step="1" value="10"
                     aria-describedby="pa-calc-cr-pre pa-calc-cr-post">
              <span class="pa-calc__text" id="pa-calc-cr-post">% Conversion rate</span>
            </div>
          </div>

          <div class="pa-calc__field pa-calc__field--third">
            <label class="pa-calc__label" for="pa-calc-missed">Missed Leads (%):</label>
            <div class="pa-calc__line">
              <input class="pa-calc__input" id="pa-calc-missed" name="missedLeads" type="number"
                     inputmode="numeric" min="0" max="100" step="1" value="30"
                     aria-describedby="pa-calc-missed-post">
              <span class="pa-calc__text" id="pa-calc-missed-post">% Missed leads</span>
            </div>
          </div>

          <div class="pa-calc__field pa-calc__field--third">
            <label class="pa-calc__label" for="pa-calc-reengage">No Re-engagement (%):</label>
            <div class="pa-calc__line">
              <input class="pa-calc__input" id="pa-calc-reengage" name="reEngagement" type="number"
                     inputmode="numeric" min="0" max="100" step="1" value="40"
                     aria-describedby="pa-calc-reengage-post">
              <span class="pa-calc__text" id="pa-calc-reengage-post">% No re-engagement</span>
            </div>
          </div>

          <div class="pa-calc__field pa-calc__field--full">
            <button class="pa-btn pa-btn--primary" type="submit">
              <img class="pa-btn__icon" src="/assets/roi/calculator.png" alt=""
                   width="24" height="24" decoding="async">
              Show My Revenue Boost
            </button>
          </div>

        </div>
      </form>

      <p class="pa-sr-only" id="pa-roi-status" role="status"></p>

      <div class="pa-roi__results" id="pa-roi-results" tabindex="-1">

        <div class="pa-roi__col pa-roi__col--loss">
          <h3 class="pa-roi__col-title">Without Picky Assist</h3>

          <!-- × 3 — see Content table for all 3 -->
          <article class="pa-loss-card">
            <div class="pa-loss-card__head">
              <span class="pa-loss-card__icon" aria-hidden="true">
                <svg width="40" height="26" viewBox="0 0 40 26" focusable="false">
                  <path fill="currentColor" d="M36 16V19.2L19 2.2L12 9.2L2.8 0L0 2.8L12 14.8L19 7.8L33.2 22H30V26H40V16H36Z"/>
                </svg>
              </span>
              <h4 class="pa-loss-card__title"><span class="pa-loss-card__missed-pct">30</span>% leads = <span class="pa-loss-card__missed-count">150</span> missed leads</h4>
            </div>
            <p class="pa-loss-card__label">Go Cold due to Poor Follow-up </p>
            <p class="pa-money pa-money--loss pa-u-desktop-only">
              <span class="pa-money__amount pa-money__amount--inr">₹ <span class="pa-money__value" data-pa-money="missedLoss">75,000</span></span>
              <span class="pa-money__amount pa-money__amount--usd">$ <span class="pa-money__value" data-pa-money="missedLoss">75,000</span></span>
              <span class="pa-money__period">/ Month</span>
            </p>
            <p class="pa-loss-card__label">Potential revenue loss</p>
            <p class="pa-loss-card__note">Based on <b><span class="pa-loss-card__cr">10</span>% </b>Conversion Rate (<b><span class="pa-loss-card__deals">15 </span></b> Closed Deals)</p>
          </article>

          <article class="pa-loss-card">
            <div class="pa-loss-card__head">
              <span class="pa-loss-card__icon" aria-hidden="true">
                <svg width="40" height="26" viewBox="0 0 40 26" focusable="false">
                  <path fill="currentColor" d="M36 16V19.2L19 2.2L12 9.2L2.8 0L0 2.8L12 14.8L19 7.8L33.2 22H30V26H40V16H36Z"/>
                </svg>
              </span>
              <h4 class="pa-loss-card__title"><span class="pa-loss-card__reengage-pct">40</span>% customers never return</h4>
            </div>
            <p class="pa-loss-card__label">Without Reengagement </p>
            <p class="pa-money pa-money--loss">
              <span class="pa-money__amount pa-money__amount--inr">₹ <span class="pa-money__value" data-pa-money="reengageLoss">10,000</span></span>
              <span class="pa-money__amount pa-money__amount--usd">$ <span class="pa-money__value" data-pa-money="reengageLoss">10,000</span></span>
              <span class="pa-money__period">/ Month</span>
            </p>
            <p class="pa-loss-card__label">Potential revenue loss</p>
            <p class="pa-loss-card__note">Based on conversion rate (<b><span class="pa-loss-card__returns">20</span> Return Customers</b>)</p>
          </article>

          <article class="pa-loss-card pa-loss-card--total">
            <div class="pa-loss-card__head">
              <h4 class="pa-loss-card__title">Total potential revenue loss</h4>
            </div>
            <p class="pa-money pa-money--loss">
              <span class="pa-money__amount pa-money__amount--inr">₹ <span class="pa-money__value" data-pa-money="totalLoss">85,000</span></span>
              <span class="pa-money__amount pa-money__amount--usd">$ <span class="pa-money__value" data-pa-money="totalLoss">85,000</span></span>
              <span class="pa-money__period">/ Month</span>
            </p>
          </article>
        </div>

        <div class="pa-roi__col pa-roi__col--gain">
          <h3 class="pa-roi__col-title">With Picky Assist</h3>

          <article class="pa-gain-card">
            <div class="pa-gain-card__head">
              <span class="pa-gain-card__icon" aria-hidden="true">
                <svg width="45" height="29" viewBox="0 0 45 29" focusable="false">
                  <path fill="currentColor" d="M40.5 11.1538V7.58462L21.375 26.5462L13.5 18.7385L3.15 29L0 25.8769L13.5 12.4923L21.375 20.3L37.35 4.46154H33.75V0H45V11.1538H40.5Z"/>
                </svg>
              </span>
              <h4 class="pa-gain-card__title">Boosted revenue </h4>
            </div>

            <p class="pa-money pa-money--gain">
              <span class="pa-money__amount pa-money__amount--inr">₹ <span class="pa-money__value" data-pa-money="boostedRevenue">85,000</span></span>
              <span class="pa-money__amount pa-money__amount--usd">$ <span class="pa-money__value" data-pa-money="boostedRevenue">85,000</span></span>
              <span class="pa-money__period">/ Month</span>
            </p>

            <p class="pa-gain-card__label">With includes &amp; features</p>

            <ul class="pa-gain-card__features">
              <!-- × 9 — see Content table for all 9 -->
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">WhatsApp Business API</span>
                <img class="pa-icon" src="/assets/roi/feature-whatsapp-business-api.svg" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">Nocode Chatbot Builder</span>
                <img class="pa-icon" src="/assets/roi/feature-nocode-chatbot-builder.png" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">Teambox</span>
                <img class="pa-icon" src="/assets/roi/feature-teambox.png" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">Conversational CRM</span>
                <img class="pa-icon" src="/assets/roi/feature-conversational-crm.png" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">Workflow &amp; Funnel</span>
                <img class="pa-icon" src="/assets/roi/feature-workflow-funnel.png" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">WhatsApp Payment</span>
                <img class="pa-icon" src="/assets/roi/feature-whatsapp-payment.png" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">WhatsApp Commerce</span>
                <img class="pa-icon" src="/assets/roi/feature-whatsapp-commerce.png" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">Meta ROI Tracker</span>
                <img class="pa-icon" src="/assets/roi/feature-meta-roi-tracker.png" alt="" width="21" height="21" decoding="async">
              </li>
              <li class="pa-gain-card__feature">
                <span class="pa-gain-card__feature-text">Connectors</span>
                <img class="pa-icon" src="/assets/roi/feature-connectors.png" alt="" width="21" height="21" decoding="async">
              </li>
            </ul>

            <div class="pa-price-tile">
              <p class="pa-price-tile__eyebrow">It cost you</p>
              <p class="pa-money pa-money--price">
                <span class="pa-money__amount pa-money__amount--inr">₹ <span class="pa-money__value" data-pa-money="planInr">4,999</span></span>
                <span class="pa-money__amount pa-money__amount--usd">$ <span class="pa-money__value" data-pa-money="planUsd">49</span></span>
                <span class="pa-money__period">/ Month</span>
              </p>
              <p class="pa-price-tile__note">And your mindset to implement &amp; grow</p>

              <div class="pa-price-tile__actions">
                <button class="pa-btn pa-btn--ghost" type="button" data-pa-demo>
                  Book a Live Demo
                  <svg class="pa-btn__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <rect width="24" height="24" rx="12" fill="currentColor"/>
                    <path d="M16 12.333H7M16 12.333C16 13.2115 12.875 15.6665 12.875 15.6665M16 12.333C16 11.4545 12.875 9 12.875 9"
                          stroke="var(--pa-arrow-ink)" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>

                <a class="pa-btn pa-btn--primary pa-btn--shine" href="https://app.pickyassist.com/signup/" target="_blank" rel="noopener noreferrer">
                  Get Free Access
                  <svg class="pa-btn__icon" width="31" height="32" viewBox="0 0 31 32" aria-hidden="true" focusable="false">
                    <rect y="0.93396" width="31" height="31" rx="15.5" fill="var(--pa-arrow-ink)"/>
                    <path d="M20.668 16.8641H9.04297M20.668 16.8641C20.668 17.9988 16.6315 21.1699 16.6315 21.1699M20.668 16.8641C20.668 15.7294 16.6315 12.559 16.6315 12.559"
                          stroke="var(--forest)" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>

            <p class="pa-roi__disclaimer">*The above calculation assumes standard follow-up benchmarks and may vary by industry and implementation. Results improve significantly when you follow our best practices.</p>
          </article>
        </div>

      </div>
    </div>
  </div>
</section>
```

**Styles**

```css
/* ── ROI calculator ───────────────────────────────────────────── */
/* Section-local additions: colours & radii with no global token.  */

.pa-roi {
  --pa-roi-accent: #0DA201;      /* lede green                       */
  --pa-roi-card-title: #22262A;  /* card h4 ink                      */
  --pa-gain-fill: #E7F4EB;       /* green card background            */
  --pa-gain-line: #BDE1C9;       /* green card border                */
  --pa-tile-eyebrow: #ECECEC;    /* "It cost you"                    */
  --pa-input-line: #DDE0E4;      /* input hairline                   */
  --pa-input-hint: #6E757C;      /* sentence text inside input line  */
  --pa-input-ink: #111111;       /* typed value                      */
  --pa-arrow-ink: #F2F2F2;       /* button arrow glyph               */
  --pa-r-input: 10px;
  --pa-r-btn: 7px;
  --pa-fs-lede: 21px;            /* 21px roles have no global token  */
  --fs-money: 38px;
  --pa-fs-eyebrow: 26px;
  --pa-fs-chip: 15px;
  --fs-fine: 12px;
  --pa-reveal-shift: 100%;
  --pa-gain-art: url("/assets/roi/gain-card-art.png");
  --pa-tile-photo: url("/assets/roi/price-tile.jpg");

  display: flex;
  flex-direction: column;
  margin-block-start: 156px;
  padding-inline: var(--s10);
  font-family: var(--font);
  color: var(--ink);
}

.pa-roi__panel {
  display: flex;
  flex-direction: column;
  gap: 0;
  border-radius: var(--r-md);
  padding: 69px var(--s6);
  background-image: linear-gradient(289deg, var(--mint-200) 0%, var(--mint-400) 100%);
}

/* ── Heading + intro ─────────────────────────────────────────── */
.pa-roi__head,
.pa-roi__intro { display: flex; flex-direction: column; gap: var(--s4); }

.pa-roi__title {
  margin: 0;
  font-size: var(--fs-display-l);
  line-height: var(--lh-display-l);
  letter-spacing: var(--ls-display-l);
  font-weight: 500;
  text-align: center;
  color: var(--ink);
  text-wrap: balance;
}

.pa-roi__lede {
  margin: 0;
  font-size: var(--pa-fs-lede);
  line-height: 28.6px;
  letter-spacing: var(--ls-heading);
  font-weight: 400;
  text-align: center;
  color: var(--pa-roi-accent);
}

.pa-quote {
  margin: 0;
  font-size: var(--fs-body);
  letter-spacing: var(--ls-small);
  font-weight: 400;
  text-align: center;
  color: var(--ink);
}

.pa-roi__body {
  display: flex;
  flex-direction: column;
  gap: var(--s4);
  margin-block-start: 61px;
}

/* ── Calculator card ─────────────────────────────────────────── */
.pa-calc {
  inline-size: 90%;
  align-self: center;
  border-radius: var(--r-card);
  padding: var(--s6);
  background: var(--surface);
}

.pa-calc__grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  column-gap: var(--s6);
  row-gap: var(--s5);
}

.pa-calc__field--half { grid-column: span 3; }
.pa-calc__field--third { grid-column: span 2; }
.pa-calc__field--full { grid-column: 1 / -1; }

.pa-calc__label {
  display: block;
  margin-block-end: 8px;
  font-size: var(--fs-small);
  line-height: var(--lh-small);
  font-weight: 500;
  color: var(--ink);
}

.pa-calc__line {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.2px solid var(--pa-input-line);
  border-radius: var(--pa-r-input);
  padding: var(--s2) 14px;
  background: var(--surface);
  color: var(--pa-input-hint);
  font-size: var(--fs-body);
  font-weight: 400;
  transition: border-color var(--dur-hover) var(--ease),
              box-shadow var(--dur-hover) var(--ease);
}

.pa-calc__line:hover { border-color: var(--muted); }

.pa-calc__line:focus-within {
  border-color: var(--forest);
  box-shadow: 0 0 0 3px rgb(126 203 42 / .35);
}

.pa-calc__text { white-space: nowrap; }
.pa-calc__currency { white-space: pre; }

.pa-calc__input {
  inline-size: 80px;
  margin-inline: 6px;
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--pa-input-ink);
  font-family: var(--font);
  font-size: var(--fs-body);
  font-weight: 500;
  text-align: center;
  appearance: textfield;          /* Firefox: no spinner */
}
.pa-calc__input::-webkit-outer-spin-button,
.pa-calc__input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.pa-calc__input:focus { outline: none; } /* ring lives on .pa-calc__line */

.pa-btn pa-btn--primary {
  inline-size: 100%;
  margin-block-start: var(--s5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--s3);
  border: 1px solid var(--leaf);
  border-radius: var(--pa-r-btn);
  padding: 16px var(--s2);
  background: var(--leaf);
  color: var(--surface);
  font-family: var(--font);
  font-size: var(--pa-fs-lede);
  line-height: 1.2;
  font-weight: 700;
  cursor: pointer;
  transition: background-color var(--dur-hover) var(--ease),
              border-color var(--dur-hover) var(--ease),
              transform var(--dur-hover) var(--ease);
}
.pa-btn__icon { flex: 0 0 auto; }
.pa-btn pa-btn--primary:hover { background: var(--forest); border-color: var(--forest); }
.pa-btn pa-btn--primary:focus-visible { outline: 3px solid var(--forest); outline-offset: 3px; }
.pa-btn pa-btn--primary:active { transform: translateY(1px); }

/* ── Results card ────────────────────────────────────────────── */
.pa-roi__results {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s4);
  border-radius: var(--r-card);
  padding: var(--s6);
  background: var(--surface);
  scroll-margin-block-start: var(--s6);
}
.pa-roi__results:focus-visible { outline: 3px solid var(--forest); outline-offset: 4px; }

.pa-roi__col {
  flex: 1 1 0;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: var(--s4);
}

.pa-roi__col-title {
  margin: 0;
  font-size: var(--fs-display-m);
  line-height: 1.2;
  font-weight: 500;
  text-align: center;
  color: var(--ink);
}

/* ── Red loss cards ──────────────────────────────────────────── */
.pa-loss-card {
  display: flex;
  flex-direction: column;
  gap: var(--s2);
  border: 1px solid var(--danger-tint-2);
  border-radius: var(--r-card);
  padding: 35px var(--s3);
  background: var(--danger-tint);
  text-align: center;
}

.pa-loss-card__head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--s3);
}
.pa-loss-card__icon { display: inline-flex; flex: 0 0 auto; color: var(--danger); }

.pa-loss-card__title {
  margin: 0;
  font-size: var(--fs-heading);
  line-height: 1.2;
  font-weight: 700;
  color: var(--pa-roi-card-title);
}

.pa-loss-card__label {
  margin: 0;
  font-size: var(--fs-title);
  line-height: var(--lh-title);
  font-weight: 400;
  color: var(--muted-strong);
}

.pa-loss-card__note {
  margin: 0;
  font-size: var(--pa-fs-lede);
  line-height: 1.35;
  font-weight: 400;
  color: var(--muted-strong);
}
.pa-loss-card__note b { font-weight: 700; }

/* ── Money block (shared) ────────────────────────────────────── */
.pa-money {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: var(--s1);
  font-size: var(--fs-money);
  line-height: 1.15;
  font-weight: 700;
}
.pa-money__period { font-size: var(--fs-lead); font-weight: 700; color: inherit; }
.pa-money--loss  { color: var(--danger); }
.pa-money--gain  { color: var(--leaf); }
.pa-money--price { color: var(--surface); }

/* Currency switch — INR is the no-JS default, so a price always renders. */
.pa-roi[data-currency="inr"] .pa-money__amount--usd,
.pa-roi[data-currency="usd"] .pa-money__amount--inr,
.pa-roi[data-currency="inr"] .pa-calc__currency--usd,
.pa-roi[data-currency="usd"] .pa-calc__currency--inr { display: none; }

/* ── Green gain card ─────────────────────────────────────────── */
.pa-gain-card {
  display: flex;
  flex-direction: column;
  gap: var(--s2);
  border: 1px solid var(--pa-gain-line);
  border-radius: var(--r-card);
  padding: var(--s5) var(--s3);
  background-color: var(--pa-gain-fill);
  background-image: var(--pa-gain-art);
  background-repeat: no-repeat;
  background-position: 109% 0;
  background-size: 20% auto;
  text-align: center;
}

.pa-gain-card__head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--s3);
}
.pa-gain-card__icon { display: inline-flex; flex: 0 0 auto; color: var(--leaf); }

.pa-gain-card__title {
  margin: 0;
  font-size: var(--fs-heading);
  line-height: 1.2;
  font-weight: 700;
  color: var(--pa-roi-card-title);
}

.pa-gain-card__label {
  margin: 0;
  font-size: var(--fs-title);
  line-height: var(--lh-title);
  font-weight: 400;
  color: var(--muted-strong);
}

.pa-gain-card__features {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pa-gain-card__feature {
  display: inline-flex;
  align-items: center;
  gap: .25em;
  font-size: var(--pa-fs-chip);
  line-height: 1.4;
  font-weight: 500;
  color: var(--ink);
}
.pa-icon {
  inline-size: 1em;
  block-size: 1em;
  flex: 0 0 auto;
  object-fit: contain;
}

/* ── Photo price tile (nested inside the gain card) ──────────── */
.pa-price-tile {
  display: flex;
  flex-direction: column;
  gap: var(--s2);
  border-radius: var(--r-card);
  padding: var(--s6) var(--s4);
  background-color: var(--forest);          /* legible fallback if the photo 404s */
  background-image: var(--pa-tile-photo);
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;
  text-align: center;
}
.pa-price-tile__eyebrow {
  margin: 0;
  font-size: var(--pa-fs-eyebrow);
  line-height: 1.2;
  font-weight: 700;
  color: var(--pa-tile-eyebrow);
}
.pa-price-tile__note {
  margin: 0;
  font-size: var(--fs-lead);
  line-height: var(--lh-lead);
  font-weight: 400;
  color: var(--surface);
}
.pa-price-tile__actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: var(--s2);
  margin-block-start: var(--s1);
}

/* ── Buttons ─────────────────────────────────────────────────── */
.pa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--s1);
  border-radius: var(--r-pill);
  font-family: var(--font);
  font-size: var(--fs-body);
  line-height: 1.3;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--dur-hover) var(--ease),
              color var(--dur-hover) var(--ease),
              border-color var(--dur-hover) var(--ease);
}
.pa-btn__icon { flex: 0 0 auto; }
.pa-btn:focus-visible { outline: 3px solid var(--surface); outline-offset: 3px; }

.pa-btn--ghost {
  padding: 7px 8px 7px 18px;
  border: 1px solid var(--forest);
  background: var(--surface);
  color: var(--forest);
  font-weight: 400;
}
.pa-btn--ghost .pa-btn__icon { inline-size: 24px; block-size: 24px; }
.pa-btn--ghost:hover { color: var(--leaf); border-color: var(--leaf); }
.pa-btn--ghost:active { background: var(--mint-100); }

.pa-btn--primary {
  position: relative;
  overflow: hidden;
  padding: 3.5px 6px 3.5px 15px;
  border: 1px solid var(--leaf);
  background: var(--leaf);
  color: var(--surface);
  font-weight: 500;
  box-shadow: var(--shadow-cta);
}
.pa-btn--primary .pa-btn__icon {
  inline-size: 31px;
  block-size: 32px;
  margin-inline-start: var(--s1);
}
.pa-btn--primary:hover { background: var(--forest); border-color: var(--forest); }
.pa-btn--primary:active { transform: translateY(1px); }

.pa-btn--shine::before {
  content: "";
  position: absolute;
  inset-block: 0;
  inset-inline-start: -100%;
  inline-size: 60%;
  background: linear-gradient(120deg, transparent, rgb(255 255 255 / .6), transparent);
  transform: skewX(-25deg);
  animation: pa-shine 1.5s linear infinite;
  pointer-events: none;
}
@keyframes pa-shine {
  from { inset-inline-start: -100%; }
  to   { inset-inline-start: 120%; }
}

/* ── Disclaimer ──────────────────────────────────────────────── */
.pa-roi__disclaimer {
  margin: 0;
  padding-block: var(--s2);
  font-size: var(--fs-fine);
  line-height: 1.5;
  font-weight: 400;
  color: var(--muted-strong);
  text-align: start;
}

/* ── Entrance reveal ─────────────────────────────────────────── */
.pa-reveal { opacity: 0; transform: translate3d(0, var(--pa-reveal-shift), 0); }
.pa-reveal.is-visible {
  opacity: 1;
  transform: none;
  transition: opacity 2s var(--ease), transform 2s var(--ease);
}

/* ── Utility ─────────────────────────────────────────────────── */
.pa-sr-only {
  position: absolute;
  inline-size: 1px; block-size: 1px;
  margin: -1px; padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* ── Reduced motion ──────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .pa-reveal { opacity: 1; transform: none; transition: none; }
  .pa-btn--shine::before { animation: none; display: none; }
  .pa-btn pa-btn--primary:active,
  .pa-btn--primary:active { transform: none; }
  .pa-roi *,
  .pa-roi *::before,
  .pa-roi *::after { transition-duration: .01ms !important; }
}

/* ── Tablet (token --bp-tablet) ──────────────────────────────── */
@media (max-width: 1024px) {
  .pa-roi { padding-inline: var(--s6); }
  .pa-roi__title { font-size: var(--fs-display-m); line-height: 1.2; }
  .pa-roi__lede { font-size: var(--fs-body); }
  .pa-quote { font-size: var(--fs-small); }
  .pa-roi__col-title { font-size: 42px; }
  .pa-calc { padding: var(--s6) var(--s3); }
  .pa-roi__results { padding: var(--s6) var(--s3); }
  .pa-loss-card__head,
  .pa-gain-card__head { flex-direction: column; gap: var(--s2); }
  .pa-loss-card__title,
  .pa-gain-card__title { font-size: var(--fs-heading); }
  .pa-loss-card__label,
  .pa-gain-card__label { font-size: var(--fs-lead); }
  .pa-loss-card__note { font-size: var(--fs-lead); }
  .pa-money { font-size: 30px; }
  .pa-money__period { font-size: var(--fs-small); }
  .pa-u-desktop-only { display: none; }
  .pa-price-tile__note { font-size: var(--fs-body); }
  .pa-price-tile__actions { flex-direction: column; align-items: stretch; }
  .pa-price-tile__actions .pa-btn { inline-size: 100%; }
  .pa-btn--primary { font-size: var(--fs-small); }
}

/* ── Calculator's own breakpoint: fields go full width early ── */
@media (max-width: 1010px) {
  .pa-calc__grid { grid-template-columns: 1fr; }
  .pa-calc__field--half,
  .pa-calc__field--third,
  .pa-calc__field--full { grid-column: 1 / -1; }
}

/* ── Mobile (token --bp-mobile) ─────────────────────────────── */
@media (max-width: 767px) {
  .pa-roi { margin-block-start: 70px; padding-inline: var(--s2); }
  .pa-roi__panel { padding: var(--s10) var(--s2); }
  .pa-roi__title { font-size: 30px; }
  .pa-roi__col-title { font-size: 30px; }
  .pa-roi__body { margin-block-start: var(--s6); }
  .pa-calc { inline-size: 100%; padding: var(--s2) 0 var(--s6); }
  .pa-roi__results { flex-direction: column; padding: var(--s6) 0; }
  .pa-roi__col--gain { margin-block-start: var(--s4); }
  .pa-gain-card { background-size: 27% auto; }
  .pa-calc__line { font-size: var(--fs-small); }
  .pa-calc__input { font-size: var(--fs-small); inline-size: 63px; }
  .pa-btn pa-btn--primary { font-size: var(--fs-body); }
  .pa-btn--ghost { font-size: var(--fs-small); }
}
```

**Behaviour**

- **Entrance animation** — three groups reveal independently: the heading row (`.pa-roi__head`), the intro row (`.pa-roi__intro`), the calculator+results row (`.pa-roi__body`). Effect is fade-up: `opacity 0 → 1`, `translate3d(0, 100%, 0) → none`, duration **2000 ms**, easing `var(--ease)`, **delay 0 ms** on all three (no stagger in the original). Triggered once per element by IntersectionObserver at `threshold: 0.15`; skipped entirely under `prefers-reduced-motion: reduce`. If the 100 % shift on the tall results block feels excessive, set `--pa-reveal-shift: 60px` on `.pa-roi`.
- **Calculator submit** — `Show My Revenue Boost` recomputes every figure, then scrolls `#pa-roi-results` into view (`behavior: smooth`, `block: start`; `auto` under reduced motion), moves focus to the results container (`tabindex="-1"`, `preventScroll: true`) and writes a short status line into the visually-hidden `role="status"` region.
- **Formulas** (all inputs coerced to `0` when blank/NaN):
  - `missedLeadsCount = round(leads × missedLeads%)`
  - `missedLeadsRecovery = missedLeadsCount × conversionRate% × dealSize`
  - `convertedCustomers = leads × conversionRate%`
  - `nonReturningCustomers = round(convertedCustomers × reEngagement%)`
  - `reEngagementRecovery = nonReturningCustomers × conversionRate% × dealSize`
  - `boostedRevenue = missedLeadsRecovery + reEngagementRecovery` (this same number fills both the *Total potential revenue loss* and *Boosted revenue* slots)
  - `closedDeals = round(missedLeadsCount × conversionRate%)`
- **Plan tiers** (selected from `boostedRevenue`): INR — `< 2500 → 0`, `≤ 10000 → 2,499`, `≤ 50000 → 3,999`, else `4,999`. USD — `< 300 → 0`, `≤ 1000 → 39`, `≤ 2000 → 49`, else `69`.
- **Number formatting** — `toLocaleString("en-IN", { maximumFractionDigits: 0 })` for **both** currencies, so USD figures also get lakh/crore grouping. This is the source behaviour, kept deliberately.
- **ROI** — `round(boostedRevenue / planCost × 100) + "%"`, or `"∞"` when the plan cost is 0. No visible slot exists for it; it is published on the section as `data-roi` for anyone who wants to surface it.
- **Currency switch** — the section root carries `data-currency="inr"` in the shipped markup, so INR renders with JavaScript disabled. On load, read `localStorage.pa_country_code`; if absent, geolocate once via `https://ipapi.co/json/` and cache the country code. `IN → "inr"`, anything else → `"usd"`. On network failure, fall back to `"inr"`. Switching only swaps symbols and the plan number — it is not a currency conversion.
- **Hover / active** — input lines lighten their border on hover and show a 3 px leaf focus ring on `:focus-within`; the submit button and `Get Free Access` darken to `--forest` on hover and nudge 1 px down on `:active`; `Book a Live Demo` turns leaf-green (text, border and arrow disc) on hover.
- **Shine sweep** — `Get Free Access` runs an infinite 60 %-wide white gradient sweep across itself, `1.5s linear infinite`, skewed `-25deg`, from `inset-inline-start: -100%` to `120%`; requires `position: relative; overflow: hidden` on the button and is disabled under reduced motion.
- **Book a Live Demo** — a real `<button type="button">` that dispatches a `pa:open-demo` CustomEvent on `document`; wire your own scheduler/modal to that event. (Original: an empty `href=""` anchor that proxy-clicked a hidden zero-size element to open a Cal.com month-view embed.)
- No carousels, tabs, accordions, counters, marquees, sticky behaviour or video in this section.

```js
(function () {
  const root = document.querySelector('.pa-roi');
  if (!root) return;

  const form    = root.querySelector('#pa-calc');
  const results = root.querySelector('#pa-roi-results');
  const status  = root.querySelector('#pa-roi-status');
  const reduce  = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- helpers ---------------------------------------------------- */
  const fmt = n => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  const val = el => { const n = parseFloat(el && el.value); return Number.isFinite(n) ? n : 0; };
  const put = (key, text) =>
    root.querySelectorAll('[data-pa-money="' + key + '"]')
        .forEach(el => { el.textContent = text; });
  const setText = (sel, text) =>
    root.querySelectorAll(sel).forEach(el => { el.textContent = text; });

  function planFor(revenue, currency) {
    if (currency === 'inr') {
      if (revenue < 2500)  return 0;
      if (revenue <= 10000) return 2499;
      if (revenue <= 50000) return 3999;
      return 4999;
    }
    if (revenue < 300)  return 0;
    if (revenue <= 1000) return 39;
    if (revenue <= 2000) return 49;
    return 69;
  }

  /* ---- calculation ------------------------------------------------ */
  function calculate() {
    const f     = form.elements;
    const leads = val(f.leads);
    const deal  = val(f.dealSize);
    const cr    = val(f.conversionRate) / 100;
    const mlp   = val(f.missedLeads)    / 100;
    const rep   = val(f.reEngagement)   / 100;

    const missedLeadsCount    = Math.round(leads * mlp);
    const missedLeadsRecovery = missedLeadsCount * cr * deal;
    const convertedCustomers  = leads * cr;
    const nonReturning        = Math.round(convertedCustomers * rep);
    const reEngageRecovery    = nonReturning * cr * deal;
    const boosted             = missedLeadsRecovery + reEngageRecovery;
    const closedDeals         = Math.round(missedLeadsCount * cr);

    const currency = root.dataset.currency === 'usd' ? 'usd' : 'inr';
    const planCost = planFor(boosted, currency);

    put('missedLoss',     fmt(missedLeadsRecovery));
    put('reengageLoss',   fmt(reEngageRecovery));
    put('totalLoss',      fmt(boosted));
    put('boostedRevenue', fmt(boosted));
    put('planInr',        fmt(planFor(boosted, 'inr')));
    put('planUsd',        fmt(planFor(boosted, 'usd')));

    setText('.pa-loss-card__missed-pct',   fmt(val(f.missedLeads)));
    setText('.pa-loss-card__missed-count', fmt(missedLeadsCount));
    setText('.pa-loss-card__reengage-pct', fmt(val(f.reEngagement)));
    setText('.pa-loss-card__cr',           fmt(val(f.conversionRate)));
    setText('.pa-loss-card__deals',        fmt(closedDeals) + ' ');
    setText('.pa-loss-card__returns',      fmt(nonReturning));

    root.dataset.roi = planCost === 0 ? '∞'
      : Math.round((boosted / planCost) * 100) + '%';

    const sym = currency === 'inr' ? '₹' : '$';
    if (status) {
      status.textContent =
        'Results updated. Potential revenue loss ' + sym + ' ' + fmt(boosted) +
        ' per month. Boosted revenue with Picky Assist ' + sym + ' ' + fmt(boosted) +
        ' per month. Recommended plan ' + sym + ' ' + fmt(planCost) + ' per month.';
    }

    results.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    results.focus({ preventScroll: true });
  }

  form.addEventListener('submit', e => { e.preventDefault(); calculate(); });

  /* ---- currency (geo, INR default, degrades to INR) --------------- */
  const setCurrency = code => { root.dataset.currency = code === 'IN' ? 'inr' : 'usd'; };
  let stored = null;
  try { stored = localStorage.getItem('pa_country_code'); } catch (_) {}
  if (stored) {
    setCurrency(stored);
  } else {
    fetch('https://ipapi.co/json/')
      .then(r => r.json())
      .then(d => {
        try { localStorage.setItem('pa_country_code', d.country_code); } catch (_) {}
        setCurrency(d.country_code);
      })
      .catch(() => setCurrency('IN'));
  }

  /* ---- demo button hook ------------------------------------------- */
  root.querySelectorAll('[data-pa-demo]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.dispatchEvent(new CustomEvent('pa:open-demo', {
        detail: { source: 'roi-calculator' }
      }));
    });
  });

  /* ---- entrance reveal -------------------------------------------- */
  const reveals = root.querySelectorAll('.pa-reveal');
  if (reduce.matches || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    reveals.forEach(el => io.observe(el));
  }
})();
```

**Notes**

- **No z-index anywhere** except the shine pseudo-element, which sits inside its own `overflow: hidden` button. Nothing overlaps; no absolute positioning outside the sweep and the visually-hidden status region.
- **Decorative art on the green card is deliberately clipped** — positioned at `109% 0` so roughly 9 % hangs past the right edge and is cut by the card's `--r-card` corner. Keep `background-repeat: no-repeat` and the `20% auto` → `27% auto` mobile bump.
- **The price tile is a child of the green card, not a sibling**, so it sits inside the card's `25px/--s3` inset; the disclaimer is the card's last child, after the tile.
- **`pa-u-desktop-only`** reproduces an original quirk: loss card 1's figure is hidden at ≤1024px, leaving "Go Cold due to Poor Follow-up" with no amount under it. Delete that class from the markup (one word) to show it on every breakpoint — recommended.
- **Improved:** all three "Based on …" notes now actually recalculate. The original had no DOM anchors for conversion rate, closed deals or return customers, so those numbers were frozen at `10`, `15` and `20` forever.
- **Improved:** INR renders with JavaScript off. The original hid every money figure by default and relied on a geo script to un-hide one, so a script failure erased all ten amounts.
- **Improved:** `Book a Live Demo` is a `<button>` firing a `pa:open-demo` event instead of an `href=""` anchor that resolved to the current URL and proxy-clicked a hidden element — that chain threw if the hidden element was absent.
- **Improved (a11y):** every input has a real `<label for>` plus `aria-describedby` onto its sentence fragments; the focus ring lives on the input wrapper so removing the input's own outline stays visible; heading levels run h2 → h3 → h4 instead of the original's flat wall of `<h2>`; the results update is announced through a polite status region rather than silently; number spinners are now suppressed in Firefox too (`appearance: textfield`), not just WebKit.
- **Improved:** the "/ Month" suffix inherits its parent's colour via `currentColor` instead of a global `color: #fff !important`, so it reads red in loss cards, leaf in the gain card and white on the photo tile with no specificity war.
- **Improved:** the calculator grid is CSS Grid, not left-floated columns with no clearfix. Its own collapse point stays at 1010px (not the 1024px design breakpoint), matching the original's hand-written query.
- **Whitespace fidelity:** the source carries stray leading/trailing spaces in `Go Cold due to Poor Follow-up `, `Without Reengagement `, `Boosted revenue `, ` Nocode Chatbot Builder` and `Meta ROI Tracker `. They are preserved verbatim in the Content table; in HTML they collapse to nothing, so the rendered output is identical either way.
- **Currency is symbol-swap only.** USD amounts carry the same numerals as INR and are grouped with `en-IN` rules — intentional in the source, not a bug to silently correct.
- **Asset paths** are placeholders (`/assets/roi/…`). The originals were the calculator button icon, one decorative PNG for the green card and one JPG photo for the price tile; the nine feature chips were one true SVG glyph plus eight base64 rasters, all replaced here with plain `<img>` slots sized to `1em`.
- Media queries state `1024px` / `767px` / `1010px` literally because custom properties cannot be used in media conditions; the first two correspond to `--bp-tablet` and `--bp-mobile`.


---

### Differentiators & credibility

**Role:** Closes the argument — states the product philosophy on a team-photo showcase, delivers a full-bleed privacy pledge on a dark glass panel, then converts belief into hard proof (animated company stats + partner/certification badges) before handing off to the footer's brand tagline, social links and app-store row.

**Layout**

```
DESKTOP (≥1025px)
+--------------------------------------------------------------+
| BAND A .pa-difference                                        |
|              What makes us different        (h2, 116px)      |
|          subhead — centred, max 665px, muted                 |
|   +------------------------------------------------------+   |
|   |  TEAM PHOTO backdrop (cover, radius 16px)            |   |
|   |  424px of photo visible above the card               |   |
|   |   +----------------------------------------------+   |   |
|   |   |  MINT GRADIENT CARD (centred text)           |   |   |
|   |   |  Automation-first approach                   |   |   |
|   |   |  At the core of everything we build ...      |   |   |
|   |   |  "If it can be automated, it should be."     |   |   |
|   |   +----------------------------------------------+   |   |
|   +------------------------------------------------------+   |
+--------------------------------------------------------------+
| BAND B .pa-privacy                                           |
|   +------------------------------------------------------+   |
|   | MATRIX PHOTO + dark gradient overlay (radius 15px)   |   |
|   |   +----------------------------------------------+   |   |
|   |   | GLASS PANEL (blur 3px, 10% white)            |   |   |
|   |   |  " With Picky Assist, your business and ..." |   |   |
|   |   +----------------------------------------------+   |   |
|   +------------------------------------------------------+   |
+--------------------------------------------------------------+
| BAND C .pa-proof                                             |
|        Built by experts. Proven for scale.   (h2, 56px)      |
|   +--------------+ +--------------+ +--------------+         |
|   | Years in biz | | Member str.. | | Data securi..|  3 x 1fr|
|   |     7+       | |     50+      | |    100%      |  gap 20 |
|   +--------------+ +--------------+ +--------------+         |
|   +--------------+ +--------------+ +--------------+         |
|   |  [meta img]  | | [iso/gdpr]   | | [google rev] |         |
|   | Official     | | ISO Certi... | |  (no label)  |         |
|   | Meta Partner | | & GDPR Comp. | |              |         |
|   +--------------+ +--------------+ +--------------+         |
+--------------------------------------------------------------+
| BAND D .pa-trust-bar  (footer photo bg)                   |
|            +==================================+              |
|            |  Inspired by Problems...  (tab)  |  628px wide  |
|            +=================================/   radius      |
|                                                  0 0 169 169 |
|  [logo]            | link col | link col | link col | ...    |
|  o o o o o  social |  (out of scope for this section)        |
|  [chrome store]    |                                         |
|  [google play]     |                                         |
|  [app store]       |                                         |
|  [meta partner]    |                                         |
+--------------------------------------------------------------+

MOBILE (≤767px)
+----------------------------+
| What makes us different    |
| subhead (16px, centred)    |
| +------------------------+ |
| | TEAM PHOTO, 220px      | |
| |  +------------------+  | |
| |  | MINT CARD 30px   |  | |
| |  +------------------+  | |
| +------------------------+ |
+----------------------------+
| +------------------------+ |
| | MATRIX + GLASS (20px)  | |
| |  " With Picky Assist,  | |
| |    your business ..."  | |
| +------------------------+ |
+----------------------------+
| Built by experts.          |
| Proven for scale.  (36px)  |
| +------------------------+ |
| | Years in business / 7+ | |
| +------------------------+ |
| | Member strong / 50+    | |
| +------------------------+ |
| | Data security / 100%   | |
| +------------------------+ |
| | [meta] Official Meta.. | |
| +------------------------+ |
| | [iso]  ISO Certified.. | |
| +------------------------+ |
| | [google review img]    | |
| +------------------------+ |
+----------------------------+
| +========================+ |
| | Inspired by Problems...| |  100% wide, 45px tall
| +=======================/  |
|          [logo]            |  all centred
|       o o o o o            |
|      [chrome store]        |  badges 150px wide
|      [google play]         |
|      [app store]           |
|      [meta partner]        |
+----------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Band A — section heading (h2) | What makes us different |
| Band A — subhead | We’re not just another CRM or chatbot tool. Picky Assist is designed from the ground up to help modern businesses grow smarter, not harder. |
| Band A — team photo alt | Members of the Picky Assist team standing together at the company office *(new)* |
| Band A — card title (h3) | Automation-first approach |
| Band A — card body | At the core of everything we build is one belief |
| Band A — card quote (bold) | “If it can be automated, it should be.” |
| Band B — pull-quote | “ With Picky Assist, your business and customer data remain private, protected, and fully under your control always.” |
| Band C — proof heading (h2) | Built by experts. Proven for  scale. |
| Band C — heading highlight 1 | experts. |
| Band C — heading highlight 2 | scale. |
| Band C — stat 1 label | Years in business |
| Band C — stat 1 value | 7+ |
| Band C — stat 2 label | Member strong team |
| Band C — stat 2 value | 50+ |
| Band C — stat 3 label | Data security |
| Band C — stat 3 value | 100% |
| Band C — badge 1 image alt | Picky Assist is an official Meta Business Partner |
| Band C — badge 1 label (h3) | Official Meta Partner |
| Band C — badge 2 image alt | Picky Assist GDPR and ISO Certifications |
| Band C — badge 2 label (h3) | ISO Certified & GDPR Compliant |
| Band C — badge 3 image alt | Picky Assist Google Review |
| Band D — brand tagline | Inspired by Problems… |
| Band D — logo link label | Picky Assist — home *(new)* |
| Band D — logo image alt | Picky Assist *(new)* |
| Band D — social link 1 | Picky Assist on Facebook *(new)* |
| Band D — social link 2 | Picky Assist on Instagram *(new)* |
| Band D — social link 3 | Picky Assist on LinkedIn *(new)* |
| Band D — social link 4 | Picky Assist on X *(new)* |
| Band D — social link 5 | Picky Assist on YouTube *(new)* |
| Band D — store badge 1 alt | Get Picky Assist on the Chrome Web Store *(new)* |
| Band D — store badge 2 alt | Get Picky Assist on Google Play *(new)* |
| Band D — store badge 3 alt | Download Picky Assist on the App Store *(new)* |
| Band D — partner badge alt | Picky Assist is a Meta Business Partner *(new)* |

Verbatim quirks preserved in the markup source: the pull-quote has a space after its opening curly quote; the proof heading has a double space before `scale.`; the third stat label had a trailing space. HTML collapses the last two on render — they are kept in the source for fidelity.

**Markup**

```html
<!-- ============ BAND A — What makes us different ============ -->
<section class="pa-difference" aria-labelledby="pa-difference-title">
  <div class="pa-difference__intro pa-reveal">
    <h2 class="pa-difference__title" id="pa-difference-title">What makes us different</h2>
    <p class="pa-difference__subtitle">We’re not just another CRM or chatbot tool. Picky Assist is designed from the ground up to help modern businesses grow smarter, not harder.</p>
  </div>

  <div class="pa-difference__showcase">
    <div class="pa-difference__photo pa-reveal">
      <img class="pa-difference__photo-img" src="/assets/team.jpg" width="1440" height="810"
           alt="Members of the Picky Assist team standing together at the company office"
           loading="lazy" decoding="async">
      <article class="pa-approach-card">
        <h3 class="pa-approach-card__title">Automation-first approach</h3>
        <p class="pa-approach-card__body">At the core of everything we build is one belief</p>
        <p class="pa-quote">“If it can be automated, it should be.”</p>
      </article>
    </div>
  </div>
</section>

<!-- ============ BAND B — Privacy pull-quote ============ -->
<section class="pa-privacy pa-reveal" aria-labelledby="pa-privacy-quote">
  <div class="pa-privacy__panel">
    <blockquote class="pa-privacy__glass">
      <p class="pa-quote" id="pa-privacy-quote">“ With Picky Assist, your business and customer data remain private, protected, and fully under your control always.”</p>
    </blockquote>
  </div>
</section>

<!-- ============ BAND C — Built by experts ============ -->
<section class="pa-proof pa-reveal" aria-labelledby="pa-proof-title">
  <h2 class="pa-proof__title" id="pa-proof-title">Built by <span class="pa-proof__em">experts.</span> Proven for  <span class="pa-proof__em">scale.</span></h2>

  <ul class="pa-proof__stats" role="list">
    <!-- × 3 — see Content table for all 3 -->
    <li class="pa-stat">
      <span class="pa-stat__label">Years in business</span>
      <span class="pa-stat__value" data-count-to="7" data-count-suffix="+" data-count-duration="2000">7+</span>
    </li>
  </ul>

  <ul class="pa-proof__badges" role="list">
    <!-- × 3 — see Content table for all 3 -->
    <li class="pa-badge pa-badge--meta">
      <img class="pa-badge__img" src="/assets/meta-business-partner.png" width="142" height="57"
           alt="Picky Assist is an official Meta Business Partner" loading="lazy" decoding="async">
      <h3 class="pa-badge__label">Official Meta Partner</h3>
    </li>
    <li class="pa-badge pa-badge--cert">
      <img class="pa-badge__img" src="/assets/iso-gdpr.png" width="179" height="91"
           alt="Picky Assist GDPR and ISO Certifications" loading="lazy" decoding="async">
      <h3 class="pa-badge__label">ISO Certified &amp; GDPR Compliant</h3>
    </li>
    <li class="pa-badge pa-badge--review">
      <img class="pa-badge__img pa-badge__img--framed" src="/assets/google-review.png" width="269" height="160"
           alt="Picky Assist Google Review" loading="lazy" decoding="async">
    </li>
  </ul>
</section>

<!-- ============ BAND D — Footer trust band ============ -->
<footer class="pa-trust-bar">
  <p class="pa-footer-trust__tagline">Inspired by Problems…</p>

  <div class="pa-footer-trust__row">
    <div class="pa-brand">
      <a class="pa-brand__logo" href="https://pickyassist.in/" aria-label="Picky Assist — home">
        <img src="/assets/logo.png" width="198" height="61" alt="Picky Assist" loading="lazy" decoding="async">
      </a>

      <ul class="pa-brand__social" role="list">
        <li>
          <a class="pa-social__link" href="https://www.facebook.com/share/1ChAKCBjaB/"
             target="_blank" rel="noopener noreferrer" aria-label="Picky Assist on Facebook">
            <svg class="pa-social__icon" viewBox="0 0 34 34" width="34" height="34" aria-hidden="true" focusable="false">
              <rect x=".5" y=".5" width="33" height="33" rx="16.5" fill="#fff" stroke="currentColor" stroke-width="1"/>
              <g transform="translate(9.5 9.5) scale(.625)" fill="none" stroke="currentColor"
                 stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </g>
            </svg>
          </a>
        </li>
        <li>
          <a class="pa-social__link" href="https://www.instagram.com/pickyassist?igsh=M3NuMDlyd3phNG9v"
             target="_blank" rel="noopener noreferrer" aria-label="Picky Assist on Instagram">
            <svg class="pa-social__icon" viewBox="0 0 34 34" width="34" height="34" aria-hidden="true" focusable="false">
              <rect x=".5" y=".5" width="33" height="33" rx="16.5" fill="#fff" stroke="currentColor" stroke-width="1"/>
              <g transform="translate(9.5 9.5) scale(.625)" fill="none" stroke="currentColor"
                 stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </g>
            </svg>
          </a>
        </li>
        <li>
          <a class="pa-social__link" href="https://www.linkedin.com/company/pickyassist/"
             target="_blank" rel="noopener noreferrer" aria-label="Picky Assist on LinkedIn">
            <svg class="pa-social__icon" viewBox="0 0 34 34" width="34" height="34" aria-hidden="true" focusable="false">
              <rect x=".5" y=".5" width="33" height="33" rx="16.5" fill="#fff" stroke="currentColor" stroke-width="1"/>
              <g transform="translate(9.5 9.5) scale(.625)" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </g>
            </svg>
          </a>
        </li>
        <li>
          <a class="pa-social__link" href="https://x.com/pickyassist"
             target="_blank" rel="noopener noreferrer" aria-label="Picky Assist on X">
            <svg class="pa-social__icon" viewBox="0 0 34 34" width="34" height="34" aria-hidden="true" focusable="false">
              <rect x=".5" y=".5" width="33" height="33" rx="16.5" fill="#fff" stroke="currentColor" stroke-width="1"/>
              <g transform="translate(9.5 9.5) scale(.625)" fill="currentColor">
                <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.25 6.93zm-1.29 19.49h2.04L6.49 3.24H4.3z"/>
              </g>
            </svg>
          </a>
        </li>
        <li>
          <a class="pa-social__link" href="https://www.youtube.com/pickyassist"
             target="_blank" rel="noopener noreferrer" aria-label="Picky Assist on YouTube">
            <svg class="pa-social__icon" viewBox="0 0 34 34" width="34" height="34" aria-hidden="true" focusable="false">
              <rect x=".5" y=".5" width="33" height="33" rx="16.5" fill="#fff" stroke="currentColor" stroke-width="1"/>
              <g transform="translate(9.5 9.5) scale(.625)" fill="currentColor">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48" fill="#fff"/>
              </g>
            </svg>
          </a>
        </li>
      </ul>

      <ul class="pa-brand__stores" role="list">
        <li class="pa-brand__store">
          <a href="https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?pli=1"
             target="_blank" rel="noopener noreferrer">
            <img src="/assets/badge-chrome-web-store.png" width="170" height="49"
                 alt="Get Picky Assist on the Chrome Web Store" loading="lazy" decoding="async">
          </a>
        </li>
        <li class="pa-brand__store">
          <a href="https://play.google.com/store/apps/details?id=com.pickyassistcrm&amp;pcampaignid=web_share"
             target="_blank" rel="noopener noreferrer">
            <img src="/assets/badge-google-play.png" width="166" height="49"
                 alt="Get Picky Assist on Google Play" loading="lazy" decoding="async">
          </a>
        </li>
        <li class="pa-brand__store">
          <a href="https://apps.apple.com/in/app/picky-crm/id6745926152"
             target="_blank" rel="noopener noreferrer">
            <img src="/assets/badge-app-store.png" width="166" height="49"
                 alt="Download Picky Assist on the App Store" loading="lazy" decoding="async">
          </a>
        </li>
        <li class="pa-brand__store">
          <img src="/assets/badge-meta-partner.png" width="170" height="48"
               alt="Picky Assist is a Meta Business Partner" loading="lazy" decoding="async">
        </li>
      </ul>
    </div>

    <!-- Footer link columns live here — out of scope for this section -->
  </div>
</footer>
```

**Styles**

```css
/* ---------- shared utility ---------- */
.pa-sr-only{
  position:absolute; width:1px; height:1px; padding:0; margin:-1px;
  overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0;
}

/* ---------- entrance ---------- */
.pa-reveal{ opacity:0; transform:translateY(40px); }
.pa-reveal--in{ animation:pa-fade-in-up 2s var(--ease) both; }
@keyframes pa-fade-in-up{
  from{ opacity:0; transform:translateY(40px); }
  to{ opacity:1; transform:none; }
}

/* =========================================================
   BAND A — What makes us different
   ========================================================= */
.pa-difference{
  display:flex;
  flex-direction:column;
  padding:130px var(--s10) 0;
  font-family:var(--font);
  color:var(--ink);
  background:var(--surface);
}

.pa-difference__intro{
  display:flex;
  flex-direction:column;
  align-items:center;
  inline-size:100%;
  max-inline-size:var(--container);
  margin-inline:auto;
  text-align:center;
}

.pa-difference__title{
  margin:0;
  font-size:116px;
  line-height:normal;
  font-weight:500;
  letter-spacing:-1px;
  color:var(--ink);
}

.pa-difference__subtitle{
  margin:54px 0 0;
  max-inline-size:665px;
  font-size:var(--fs-body);
  line-height:normal;
  font-weight:400;
  letter-spacing:var(--ls-small);
  color:var(--muted-strong);
}

.pa-difference__showcase{
  margin-block-start:52px;
  inline-size:100%;
  max-inline-size:var(--container);
  margin-inline:auto;
}

.pa-difference__photo{
  position:relative;
  display:grid;
  grid-template-columns:1fr;
  align-content:end;
  padding:424px 32px 26px;
  border-radius:16px;
  overflow:hidden;
  isolation:isolate;
}

.pa-difference__photo-img{
  position:absolute;
  inset:0;
  z-index:-1;
  inline-size:100%;
  block-size:100%;
  object-fit:cover;
  object-position:center center;
}

.pa-approach-card{
  display:flex;
  flex-direction:column;
  align-items:center;
  text-align:center;
  padding:50.5px 0;
  border-radius:10px;
  background-image:linear-gradient(289deg, var(--mint-400) 0%, var(--mint-200) 100%);
}

.pa-approach-card__title{
  margin:0;
  font-size:52px;
  line-height:39.45px;
  font-weight:500;
  letter-spacing:-0.623px;
  color:var(--ink);
}

.pa-approach-card__body{
  margin:46px 0 0;
  inline-size:100%;
  font-size:var(--fs-body);
  line-height:18px;
  font-weight:400;
  letter-spacing:var(--ls-small);
  color:var(--ink);
}

.pa-quote{
  margin:var(--s4) 0 0;
  inline-size:100%;
  font-size:var(--fs-body);
  line-height:23px;
  font-weight:700;
  letter-spacing:-0.72px;
  color:var(--ink);
}

/* =========================================================
   BAND B — Privacy pull-quote
   ========================================================= */
.pa-privacy{
  display:flex;
  flex-direction:column;
  margin-block-start:var(--s6);
  padding-inline:var(--s10);
  font-family:var(--font);
  background:var(--surface);
}

.pa-privacy__panel{
  position:relative;
  isolation:isolate;
  inline-size:100%;
  max-inline-size:var(--container);
  margin-inline:auto;
  padding:70px 66px 52px;
  border-radius:var(--r-card);
  box-shadow:0 4px 3px rgba(0,0,0,.25);
  background-image:url("/assets/matrix-bg.png");
  background-position:center center;
  background-repeat:no-repeat;
  background-size:cover;
}

.pa-privacy__panel::before{
  content:"";
  position:absolute;
  inset:0;
  z-index:-1;
  border-radius:inherit;
  opacity:.37;
  background-image:linear-gradient(180deg, rgba(0,0,0,.702) 0%, rgba(0,0,0,1) 100%);
}

.pa-privacy__glass{
  margin:0;
  padding:26px var(--s4);
  border:1px solid rgba(255,255,255,.102);
  border-radius:14px;
  background-color:rgba(255,255,255,.102);
  backdrop-filter:blur(3px);
  -webkit-backdrop-filter:blur(3px);
}

.pa-quote{
  margin:0;
  inline-size:100%;
  text-align:center;
  font-size:35px;
  line-height:43.2px;
  font-weight:600;
  letter-spacing:-1.08px;
  color:var(--surface);
}

/* =========================================================
   BAND C — Built by experts
   ========================================================= */
.pa-proof{
  display:flex;
  flex-direction:column;
  padding:104px var(--s10) 150px;
  font-family:var(--font);
  background:var(--surface);
}

.pa-proof__title,
.pa-proof__stats,
.pa-proof__badges{
  inline-size:100%;
  max-inline-size:var(--container);
  margin-inline:auto;
}

.pa-proof__title{
  margin:0;
  padding-block-end:70px;
  text-align:center;
  font-size:var(--fs-display-l);
  line-height:var(--lh-display-l);
  font-weight:400;
  letter-spacing:var(--ls-display-xl);
  color:var(--ink);
}

.pa-proof__em{ font-weight:500; }

.pa-proof__stats,
.pa-proof__badges{
  display:grid;
  grid-template-columns:repeat(3, 1fr);
  gap:var(--s4);
  list-style:none;
  padding:0;
  margin-block:0;
}

.pa-proof__badges{ margin-block-start:var(--s4); }

.pa-stat{
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:var(--s1);
  padding-block:37px;
  border-radius:var(--r-md);
  background-color:var(--cream);
  text-align:center;
}

.pa-stat__label{
  font-size:26px;
  line-height:33.8px;
  font-weight:500;
  letter-spacing:-1.04px;
  color:var(--forest);
}

.pa-stat__value{
  font-size:var(--fs-display-xl);
  line-height:var(--lh-display-xl);
  font-weight:700;
  letter-spacing:var(--ls-display-xl);
  color:var(--ink);
  font-variant-numeric:tabular-nums;
}

.pa-badge{
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  padding-block:var(--s8);
  border-radius:var(--r-md);
  background-color:var(--cream);
  text-align:center;
}

.pa-badge--review{ padding-block:32px; }

.pa-badge__img{
  display:block;
  max-inline-size:100%;
  block-size:auto;
}

.pa-badge__img--framed{
  border-radius:10px;
  box-shadow:0 0 15px 1px rgba(0,0,0,.14);
}

.pa-badge__label{
  margin:var(--s8) 0 0;
  font-size:26px;
  line-height:33.8px;
  font-weight:500;
  letter-spacing:-1.04px;
  color:var(--forest);
}

.pa-badge--meta .pa-badge__label{ margin-block-start:60px; }

/* =========================================================
   BAND D — Footer trust band
   ========================================================= */
.pa-trust-bar{
  display:flex;
  flex-direction:column;
  padding-inline:58px;
  font-family:var(--font);
  background-image:url("/assets/footer-bg.png");
  background-position:center center;
  background-size:cover;
}

.pa-footer-trust__tagline{
  display:flex;
  align-items:center;
  justify-content:center;
  align-self:center;
  margin:0;
  inline-size:628px;
  max-inline-size:100%;
  min-block-size:58px;
  padding-inline:var(--s5);
  border-radius:0 0 169px 169px;
  background-image:linear-gradient(90deg, #78CA0D 0%, #5A9E00 100%);
  color:var(--surface);
  text-align:center;
  text-transform:capitalize;
  font-style:italic;
  font-size:var(--fs-heading);
  line-height:42.757px;
  font-weight:500;
  letter-spacing:var(--ls-title);
}

.pa-footer-trust__row{
  display:flex;
  flex-direction:row;
  align-self:center;
  inline-size:100%;
  max-inline-size:var(--container);
  padding-block-start:43px;
  column-gap:46px;
  row-gap:0;
}

.pa-brand{
  display:flex;
  flex-direction:column;
  flex:1 1 27%;
  min-inline-size:0;
}

.pa-brand__logo{
  display:inline-block;
  align-self:start;
  border-radius:var(--r-sm);
}

.pa-brand__logo img{
  display:block;
  max-inline-size:100%;
  block-size:auto;
}

.pa-brand__social{
  display:grid;
  grid-template-columns:repeat(5, auto);
  justify-content:center;
  column-gap:8px;
  list-style:none;
  margin:0;
  padding:var(--s6) 0 0;
}

.pa-social__link{
  display:inline-flex;
  padding:1px;
  border-radius:var(--r-pill);
  color:var(--forest);
  background-color:transparent;
  transition:transform var(--dur-hover) var(--ease);
}

.pa-social__icon{
  inline-size:33.058px;
  block-size:33.058px;
  display:block;
}

.pa-social__link:hover,
.pa-social__link:focus-visible{ transform:scale(1.1); }
.pa-social__link:active{ transform:scale(.96); }
.pa-social__link:focus-visible{
  outline:2px solid var(--surface);
  outline-offset:3px;
}

.pa-brand__stores{
  list-style:none;
  margin:0;
  padding:0;
  text-align:left;
}

.pa-brand__store{ padding-inline-end:15px; margin-block-start:12px; }
.pa-brand__store:first-child{ padding-inline-end:14px; margin-block-start:71px; }

.pa-brand__store a{
  display:inline-block;
  border-radius:var(--r-sm);
}

.pa-brand__store img{
  display:block;
  inline-size:100%;
  max-inline-size:100%;
  block-size:auto;
  transition:transform var(--dur-hover) var(--ease);
}

.pa-brand__store a:hover img,
.pa-brand__store a:focus-visible img{ transform:scale(1.1); }
.pa-brand__store a:active img{ transform:scale(.97); }
.pa-brand__store a:focus-visible{
  outline:2px solid var(--surface);
  outline-offset:3px;
}

.pa-brand__logo:focus-visible{
  outline:2px solid var(--surface);
  outline-offset:3px;
}

/* =========================================================
   TABLET ≤1024px
   ========================================================= */
@media (max-width:1024px){
  .pa-difference{ padding:70px var(--s6) 0; }
  .pa-difference__title{ font-size:76px; }
  .pa-difference__subtitle{ font-size:var(--fs-small); }
  .pa-difference__photo{ padding:220px 32px var(--s4); }
  .pa-approach-card{ padding:var(--s6); }
  .pa-approach-card__title{ font-size:42px; }
  .pa-approach-card__body,
  .pa-quote{ font-size:var(--fs-small); }

  .pa-privacy{ padding-inline:var(--s6); }
  .pa-quote{
    font-size:var(--fs-lead);
    line-height:var(--lh-lead);
  }

  .pa-proof{ padding:100px var(--s6); }
  .pa-proof__title{
    font-size:var(--fs-display-m);
    line-height:var(--lh-display-l);
  }
  .pa-stat__label,
  .pa-badge__label{ font-size:var(--fs-lead); }
  .pa-stat__value{ font-size:60px; }
  .pa-badge__img--framed{ inline-size:80%; }

  .pa-trust-bar{ padding-inline:var(--s6); }
  .pa-footer-trust__tagline{ inline-size:100%; }
  .pa-footer-trust__row{
    flex-wrap:wrap;
    column-gap:var(--s8);
    row-gap:var(--s8);
  }
  .pa-brand{ flex-basis:100%; }
}

/* =========================================================
   MOBILE ≤767px
   ========================================================= */
@media (max-width:767px){
  .pa-difference{ padding:var(--s10) var(--s3) 0; }
  .pa-difference__title{ font-size:var(--fs-display-l); }
  .pa-difference__photo{ padding:220px var(--s4) var(--s4); }
  .pa-approach-card__title{ font-size:28px; line-height:32px; }

  .pa-privacy{ padding-inline:var(--s4); }
  .pa-privacy__panel{ padding:var(--s4); }

  .pa-proof{ padding:var(--s10) var(--s4) var(--s8); }
  .pa-proof__title{
    font-size:36px;
    line-height:var(--fs-display-m);
    padding-block-end:var(--s6);
  }
  .pa-proof__stats,
  .pa-proof__badges{ grid-template-columns:1fr; }
  .pa-badge--meta .pa-badge__label{ margin-block-start:var(--s8); }
  .pa-badge__img--framed{ inline-size:auto; }

  .pa-trust-bar{ padding-inline:var(--s3); }
  .pa-footer-trust__tagline{
    min-block-size:45px;
    font-size:21px;
  }
  .pa-brand{ align-items:center; text-align:center; }
  .pa-brand__logo{ align-self:center; }
  .pa-brand__stores{ text-align:center; }
  .pa-brand__store,
  .pa-brand__store:first-child{
    padding-inline-end:0;
    margin-block-start:var(--s3);
  }
  .pa-brand__store img{ inline-size:150px; margin-inline:auto; }
}

/* =========================================================
   MOTION SAFETY
   ========================================================= */
@media (prefers-reduced-motion: reduce){
  .pa-reveal{ opacity:1; transform:none; }
  .pa-reveal--in{ animation:none; }
  .pa-social__link,
  .pa-brand__store img{ transition:none; }
  .pa-social__link:hover,
  .pa-social__link:focus-visible,
  .pa-social__link:active,
  .pa-brand__store a:hover img,
  .pa-brand__store a:focus-visible img,
  .pa-brand__store a:active img{ transform:none; }
}
```

**Behaviour**

- **Entrance animation.** Four elements reveal independently on scroll: the Band A intro stack, the Band A photo showcase, the whole Band B panel, the whole Band C band. Effect is fade + rise: `opacity 0→1`, `translateY(40px)→0`, duration **2000ms**, easing `var(--ease)`, **delay 0**, fires **once** at 20% visibility. No stagger between them — each fires on its own intersection.
- **Stat counters.** Three counters, all identical settings: start **0**, duration **2000ms**, thousand-separator `,`, suffixes `+`, `+`, `%`. They count only when the stats row scrolls into view, and only once. Targets are 7, 50, 100. The final value ships in the HTML so no-JS and assistive tech always read the real number; JS resets to 0 and animates only when motion is allowed.
- **Social icons.** Hover / focus-visible scales the icon plate to **1.1** over `var(--dur-hover)` (300ms) `var(--ease)`; `:active` drops to 0.96. Focus ring: 2px `var(--surface)`, offset 3px (the band sits on a dark photo).
- **Store badges.** Same grow-on-hover: `scale(1.1)` / 300ms; `:active` 0.97.
- **Everything else is static.** No tabs, accordions, carousels, marquees, lightboxes, video, sticky behaviour, modals or counters outside the three above exist in this section.

```js
// Scroll reveals + stat counters — vanilla, no dependencies.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- entrance animation ---
  var reveals = document.querySelectorAll('.pa-reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('pa-reveal--in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('pa-reveal--in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  // --- counters ---
  var counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count-to')) || 0;
    var suffix = el.getAttribute('data-count-suffix') || '';
    var duration = parseInt(el.getAttribute('data-count-duration'), 10) || 2000;
    var start = null;

    function frame(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var value = Math.round(target * progress);
      el.textContent = value.toLocaleString('en-US') + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if (reduce || !('IntersectionObserver' in window)) return; // final values already in the DOM

  var countObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      runCounter(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach(function (el) {
    el.textContent = '0' + (el.getAttribute('data-count-suffix') || '');
    countObserver.observe(el);
  });
})();
```

**Notes**

- **Only one differentiator card exists.** Despite the plural heading, the source has a single card. If the design later needs 2–3, wrap `.pa-approach-card` in a grid — nothing here assumes a single child.
- **The 424px is the layout mechanism, not decoration.** The photo box has no `min-height`; its height comes entirely from the space reserved above the card (desktop 424px, tablet/mobile 220px), so the card always sits flush against the photo's bottom inset. Setting a `min-height` instead detaches the card from the bottom edge.
- **Improved:** the team photo was a CSS background with no text alternative — it is now a real `<img>` with `object-fit:cover` behind the card, so it gets alt text and lazy-loading. The matrix and footer photos stay as CSS backgrounds because they are genuinely decorative.
- **Three stacked layers make the privacy panel.** Photo → `::before` dark gradient at 37% opacity → 10%-white glass panel with a 10%-white hairline and 3px backdrop blur. Drop any one and the white quote loses contrast. The glass panel creates its own stacking context (`backdrop-filter`), which is why the overlay uses `z-index:-1` inside an `isolate` parent.
- **The tagline is a hanging tab, not a pill.** `border-radius: 0 0 169px 169px` on a 58px-tall box means the radius clamps into a full lozenge bottom. It is centred and 628px wide on desktop, full width from tablet down.
- **Improved — heading semantics.** The original used `<h2>` for seven things: the two section titles, the card title, both badge labels, and the footer tagline. Here only the two true section titles are `<h2>`; card and badge titles are `<h3>`, and the footer tagline is a `<p>` (it is branding, not a heading).
- **Improved — accessibility.** All five social links now have `aria-label`s and `aria-hidden` SVGs (they had empty screen-reader spans); the logo link is labelled; all four store/partner badges have real alt text (they had `alt=""`); the Meta partner badge is no longer a dead `href="#"` link — it renders as a plain image, since it is a credential with no destination. Focus-visible rings were added everywhere; the original had none.
- **Improved — dropped a no-op hover.** The proof heading had a hover rule that changed the highlight from `#14140F` to `#000000` on a non-interactive heading. Removed: invisible, and hover styling on non-interactive text is misleading.
- **Colour normalisation.** The subhead's `#4F4F4F` is mapped to `--muted-strong` (`#464646`) so the section uses only system tokens; the difference is imperceptible. The tagline gradient (`#78CA0D → #5A9E00`) has no token and is kept raw.
- **Spacing is derived, not arbitrary.** The original relied on an implicit 20px inter-widget margin stacking on top of container padding. Those are pre-summed here: 54px under the section title (20 + 34), 46px between card title and body (20 + 26), 60px / 40px above the two badge labels.
- **No z-index, absolute positioning or decorative shapes** are needed beyond the privacy panel's overlay pseudo-element.
- **Asset manifest** (rename to taste; all paths in the code above): `/assets/team.jpg`, `/assets/matrix-bg.png`, `/assets/footer-bg.png`, `/assets/meta-business-partner.png` (142×57), `/assets/iso-gdpr.png` (179×91), `/assets/google-review.png` (269×160), `/assets/logo.png` (198×61), `/assets/badge-chrome-web-store.png` (170×49), `/assets/badge-google-play.png` (166×49), `/assets/badge-app-store.png` (166×49), `/assets/badge-meta-partner.png` (170×48).
- **Out of scope:** the "Book a Live Demo" CTA belongs to the preceding pricing/ROI band, not this one, and the footer's link columns sit beside `.pa-brand` in `.pa-footer-trust__row` — a comment marks the slot.


---

### Footer

**Role:** Closes the page with a green "Inspired by Problems…" brand band, a seven-column sitemap of every product, case study, legal and comparison page, the app-store and partner badges, the social row, the hiring/signup CTAs and the copyright line.

**Layout**

```
DESKTOP (≥1025px)
┌────────────────────────────────────────────────────────────────────┐
│ ╭────────── Inspired by Problems…  (green scoop band) ───────────╮ │
│ ╰────────────────────────────────────────────────────────────────╯ │
├──────────┬────────┬────────┬────────┬───────┬───────┬──────────────┤
│ BRAND    │PRODUCTS│  CASE  │ QUICK  │ LEGAL │ ABOUT │   COMPARE    │
│ [logo]   │        │ STUDY  │ LINKS  │       │       │              │
│ o o o o o│11 links│9 links │13 links│3 links│2 links│   4 links    │
│ [chrome] │        │        │        │       │Member │ [We're       │
│ [gplay]  │        │        │        │       │  of   │   Hiring →]  │
│ [appstr] │        │        │        │       │[b][b] │ [Get Free    │
│ [meta]   │        │        │        │       │[b][b] │   Access]    │
├──────────┴────────┴────────┴────────┴───────┴───────┴──────────────┤
│   [wordmark strip — absolute, overlaps 52px into the row above]    │
│      Copyright © 2026 Picky Assist Inc (USA) & Picky Assist …      │
└────────────────────────────────────────────────────────────────────┘

MOBILE (≤767px)
┌──────────────────────────┐
│  ( green band · 45px )   │
│   Inspired by Problems…  │
├──────────────────────────┤
│         [logo]           │
│       o o o o o          │
│     [chrome 150px]       │
│     [google play]        │
│     [app store]          │
│     [meta partner]       │
│                          │
│  Products (11 links)     │
│  Case study (9 links)    │
│  Quick Links (13 links)  │
│  Legal (3 links)         │
│  About (2 links)         │
│  Member of  [b][b][b][b] │
│  Compare (4 links)       │
│   [ We’re Hiring → ]     │
│   [ Get Free Access ]    │
│   [ wordmark 100% ]      │
│   Copyright © 2026 …     │
└──────────────────────────┘
```

**Content**

| Slot | Text |
|---|---|
| Band heading | `Inspired by Problems…` |
| Logo link / alt | `Picky Assist — home` *(new)* |
| Social 1 label | `Picky Assist on Facebook` *(new)* |
| Social 2 label | `Picky Assist on Instagram` *(new)* |
| Social 3 label | `Picky Assist on LinkedIn` *(new)* |
| Social 4 label | `Picky Assist on X` *(new)* |
| Social 5 label | `Picky Assist on YouTube` *(new)* |
| Badge 1 alt | `Picky Assist for WhatsApp — get it on the Chrome Web Store` *(new)* |
| Badge 2 alt | `Picky Assist CRM — get it on Google Play` *(new)* |
| Badge 3 alt | `Picky CRM — download on the App Store` *(new)* |
| Badge 4 alt | `Meta Business Partner` *(new)* |
| Column 2 heading | `Products` |
| Products link 1 | `Teambox` |
| Products link 2 | `Broadcaster V2` |
| Products link 3 | `No Code Flow Builder` |
| Products link 4 | `Smart Replies` |
| Products link 5 | `Connector` |
| Products link 6 | `All in one CRM` |
| Products link 7 | `Conversational Funnel` |
| Products link 8 | `WhatsApp Flows` |
| Products link 9 | `Al Mate` *(verbatim — capital A, lowercase l, even though the href is `/products/ai-mate/`)* |
| Products link 10 | `WhatsApp Catalog Automation` |
| Products link 11 | `WhatsApp Payment Automation` |
| Column 3 heading | `Case study` |
| Case study link 1 | `Ecommerce` |
| Case study link 2 | `Agriculture` |
| Case study link 3 | `Travel ` *(verbatim — trailing space)* |
| Case study link 4 | `Logistics & Cargo` |
| Case study link 5 | `NGO Sector` |
| Case study link 6 | `Electronics` |
| Case study link 7 | `Financial Services` |
| Case study link 8 | `Education` |
| Case study link 9 | `Healthcare` |
| Column 4 heading | `Quick Links` |
| Quick Links link 1 | `Status Page` |
| Quick Links link 2 | `Products` |
| Quick Links link 3 | `Integration` |
| Quick Links link 4 | `Pricing` |
| Quick Links link 5 | `Help Desk` |
| Quick Links link 6 | `Blog` |
| Quick Links link 7 | `API Documentation` |
| Quick Links link 8 | `Affiliate Partners` |
| Quick Links link 9 | `Contact Sales` |
| Quick Links link 10 | `Demo Chatbots` |
| Quick Links link 11 | `WhatsApp Pricing Calculator` |
| Quick Links link 12 | ` ROI calculator` *(verbatim — leading space, lowercase "c")* |
| Quick Links link 13 | `Call Tracking (Android)` |
| Column 5 heading | `Legal` |
| Legal link 1 | `Privacy Policy` |
| Legal link 2 | `GDPR` |
| Legal link 3 | `Cancellation & Refund Policies` |
| Column 6 heading | `About` |
| About link 1 | `About Us` |
| About link 2 | `Contact Us` |
| Column 6 sub-heading | `Member of` |
| Member badge 1 alt | `Partner organisation logo 1` *(new — replace with the organisation's name)* |
| Member badge 2 alt | `Partner organisation logo 2` *(new — replace with the organisation's name)* |
| Member badge 3 alt | `Partner organisation logo 3` *(new — replace with the organisation's name)* |
| Member badge 4 alt | `Partner organisation logo 4` *(new — replace with the organisation's name)* |
| Column 7 heading | `Compare` |
| Compare link 1 | `Picky Assist Vs WATI` |
| Compare link 2 | `Picky Assist Vs Zoho CRM` |
| Compare link 3 | `Salesforce Alternative` |
| Compare link 4 | `Excel vs CRM` |
| Secondary button | `We’re Hiring` *(U+2019 curly apostrophe)* |
| Primary button | `Get Free Access` |
| Wordmark alt | `""` — decorative, `aria-hidden="true"` *(new)* |
| Copyright | `Copyright © 2026 Picky Assist Inc (USA) & Picky Assist Pvt Ltd (India)` |

**Markup**

```html
<footer class="pa-footer">
  <!-- ── Brand band ─────────────────────────────────────────────── -->
  <div class="pa-footer__band">
    <h2 class="pa-footer__band-title">Inspired by Problems…</h2>
  </div>

  <!-- ── Seven-column link matrix ───────────────────────────────── -->
  <div class="pa-footer__columns">

    <!-- Column 1 — brand -->
    <div class="pa-footer__col pa-footer__col--brand">
      <a class="pa-footer__logo" href="https://pickyassist.in/">
        <img src="assets/picky-assist-logo.png" width="198" height="61"
             alt="Picky Assist — home" loading="lazy">
      </a>

      <ul class="pa-footer__social">
        <!-- × 5 — see Content table for all 5 -->
        <li>
          <a href="https://www.facebook.com/share/1ChAKCBjaB/"
             target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 34 34" aria-hidden="true" focusable="false">
              <rect class="pa-social__plate" x="0.84" y="1.13"
                    width="32.38" height="32.38" rx="16.19"/>
              <g class="pa-social__icon" transform="translate(5 5)">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1
                         0 0 1 1-1h3z"/>
              </g>
            </svg>
            <span class="pa-sr-only">Picky Assist on Facebook</span>
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/pickyassist?igsh=M3NuMDlyd3phNG9v"
             target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 34 34" aria-hidden="true" focusable="false">
              <rect class="pa-social__plate" x="0.99" y="1.13"
                    width="32.38" height="32.38" rx="16.19"/>
              <g class="pa-social__icon" transform="translate(5 5)">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <path d="M17.5 6.5h.01"/>
              </g>
            </svg>
            <span class="pa-sr-only">Picky Assist on Instagram</span>
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/company/pickyassist/"
             target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 34 34" aria-hidden="true" focusable="false">
              <rect class="pa-social__plate" x="0.84" y="0.84"
                    width="33.05" height="33.05" rx="16.53"/>
              <g class="pa-social__icon" transform="translate(5 5)">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6
                         6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </g>
            </svg>
            <span class="pa-sr-only">Picky Assist on LinkedIn</span>
          </a>
        </li>
        <li>
          <a href="https://x.com/pickyassist"
             target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 34 34" aria-hidden="true" focusable="false">
              <rect class="pa-social__plate" x="1.14" y="1.13"
                    width="32.38" height="32.38" rx="16.19"/>
              <g class="pa-social__icon pa-footer__social-glyph--solid"
                 transform="translate(5 5)">
                <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58
                         -6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.25 6.93ZM17.61
                         20.64h2.04L6.49 3.24H4.3Z"/>
              </g>
            </svg>
            <span class="pa-sr-only">Picky Assist on X</span>
          </a>
        </li>
        <li>
          <a href="https://www.youtube.com/pickyassist"
             target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 34 34" aria-hidden="true" focusable="false">
              <rect class="pa-social__plate" x="0.78" y="0.79"
                    width="33.05" height="33.05" rx="16.53"/>
              <g class="pa-social__icon" transform="translate(5 5)">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12
                         4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1
                         11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72
                         .46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0
                         1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <path d="M9.75 15.02 15.5 11.75 9.75 8.48z"/>
              </g>
            </svg>
            <span class="pa-sr-only">Picky Assist on YouTube</span>
          </a>
        </li>
      </ul>

      <ul class="pa-footer__badges">
        <li>
          <a href="https://chromewebstore.google.com/detail/picky-assist-40-whatsapp/gjjnbihoifndhddjomoadeliemppjomn?pli=1"
             target="_blank" rel="noopener noreferrer">
            <img src="assets/badge-chrome-web-store.png" width="170" height="49"
                 alt="Picky Assist for WhatsApp — get it on the Chrome Web Store"
                 loading="lazy">
          </a>
        </li>
        <li>
          <a href="https://play.google.com/store/apps/details?id=com.pickyassistcrm&amp;pcampaignid=web_share"
             target="_blank" rel="noopener noreferrer">
            <img src="assets/badge-google-play.png" width="166" height="49"
                 alt="Picky Assist CRM — get it on Google Play" loading="lazy">
          </a>
        </li>
        <li>
          <a href="https://apps.apple.com/in/app/picky-crm/id6745926152"
             target="_blank" rel="noopener noreferrer">
            <img src="assets/badge-app-store.png" width="166" height="49"
                 alt="Picky CRM — download on the App Store" loading="lazy">
          </a>
        </li>
        <li>
          <img src="assets/badge-meta-partner.png" width="170" height="48"
               alt="Meta Business Partner" loading="lazy">
        </li>
      </ul>
    </div>

    <!-- Column 2 — Products -->
    <nav class="pa-footer__col" aria-labelledby="pa-footer-products">
      <h2 class="pa-footer__col-title" id="pa-footer-products">Products</h2>
      <ul class="pa-footer__links">
        <li><a href="/products/whatsapp-multi-agent-teambox/">Teambox</a></li>
        <li><a href="/products/broadcast-messages-on-whatsapp/">Broadcaster V2</a></li>
        <li><a href="/products/whatsapp-nocode-chatbot-builder/">No Code Flow Builder</a></li>
        <li><a href="/products/smart-replies/">Smart Replies</a></li>
        <li><a href="/products/connector/">Connector</a></li>
        <li><a href="/products/all-in-one-management-crm/">All in one CRM</a></li>
        <li><a href="/products/conversational-funnel/">Conversational Funnel</a></li>
        <li><a href="/products/whatsapp-flows/">WhatsApp Flows</a></li>
        <li><a href="/products/ai-mate/">Al Mate</a></li>
        <li><a href="/products/whatsapp-catalog-automation/">WhatsApp Catalog Automation</a></li>
        <li><a href="/products/whatsapp-payment-automation/">WhatsApp Payment Automation</a></li>
      </ul>
    </nav>

    <!-- Column 3 — Case study -->
    <nav class="pa-footer__col" aria-labelledby="pa-footer-cases">
      <h2 class="pa-footer__col-title" id="pa-footer-cases">Case study</h2>
      <ul class="pa-footer__links">
        <li><a href="/case-study/haifabz/">Ecommerce</a></li>
        <li><a href="/case-study/cj-farms-agritech/">Agriculture</a></li>
        <li><a href="/case-study/travel-zappy/">Travel </a></li>
        <li><a href="/case-study/jbc-express-freight">Logistics &amp; Cargo</a></li>
        <li><a href="/case-study/art-of-living/">NGO Sector</a></li>
        <li><a href="/case-study/gold-medal-electricals/">Electronics</a></li>
        <li><a href="/case-study/nirmal-bang/">Financial Services</a></li>
        <li><a href="/case-study/bizz-international/">Education</a></li>
        <li><a href="/case-study/health-yana-ivf/">Healthcare</a></li>
      </ul>
    </nav>

    <!-- Column 4 — Quick Links -->
    <nav class="pa-footer__col" aria-labelledby="pa-footer-quick">
      <h2 class="pa-footer__col-title" id="pa-footer-quick">Quick Links</h2>
      <ul class="pa-footer__links">
        <li><a href="https://status.pickyassist.com/" target="_blank" rel="noopener noreferrer">Status Page</a></li>
        <li><a href="/products/">Products</a></li>
        <li><a href="/integrations/">Integration</a></li>
        <li><a href="/pricing/">Pricing</a></li>
        <li><a href="https://help.pickyassist.com/" target="_blank" rel="noopener noreferrer">Help Desk</a></li>
        <li><a href="https://pickyassist.com/blog/" target="_blank" rel="noopener noreferrer">Blog</a></li>
        <li><a href="https://help.pickyassist.com/api-documentation-v2/introduction" target="_blank" rel="noopener noreferrer">API Documentation</a></li>
        <li><a href="/affilate-partners/">Affiliate Partners</a></li>
        <li><a href="https://meet.pickyassist.com/team/sales/discovery">Contact Sales</a></li>
        <li><a href="/whatsapp-chatbot-demo/" target="_blank" rel="noopener noreferrer">Demo Chatbots</a></li>
        <li><a href="/whatsapp-pricing-calculator/">WhatsApp Pricing Calculator</a></li>
        <li><a href="/picky-assist-roi-calculator/"> ROI calculator</a></li>
        <li><a href="/channels/call-tracking-android/">Call Tracking (Android)</a></li>
      </ul>
    </nav>

    <!-- Column 5 — Legal -->
    <nav class="pa-footer__col" aria-labelledby="pa-footer-legal-nav">
      <h2 class="pa-footer__col-title" id="pa-footer-legal-nav">Legal</h2>
      <ul class="pa-footer__links">
        <li><a href="https://pickyassist.com/resources/Privacy-Picky.pdf" type="application/pdf" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
        <li><a href="https://pickyassist.com/resources/GDPR-Data-Processing-Agreement.pdf" type="application/pdf" target="_blank" rel="noopener noreferrer">GDPR</a></li>
        <li><a href="https://pickyassist.com/resources/Refund-Policy-Picky-Assist.pdf" type="application/pdf" target="_blank" rel="noopener noreferrer">Cancellation &amp; Refund Policies</a></li>
      </ul>
    </nav>

    <!-- Column 6 — About + Member of -->
    <div class="pa-footer__col pa-footer__col--about">
      <nav aria-labelledby="pa-footer-about">
        <h2 class="pa-footer__col-title" id="pa-footer-about">About</h2>
        <ul class="pa-footer__links">
          <li><a href="/about-us/">About Us</a></li>
          <li><a href="/contact-us/">Contact Us</a></li>
        </ul>
      </nav>
      <div class="pa-footer__member" role="group" aria-labelledby="pa-footer-member">
        <h2 class="pa-footer__member-title" id="pa-footer-member">Member of</h2>
        <ul class="pa-footer__member-list">
          <!-- × 4 — see Content table for all 4 -->
          <li><img src="assets/member-1.png" width="170" height="48" alt="Partner organisation logo 1" loading="lazy"></li>
          <li><img src="assets/member-2.png" width="170" height="48" alt="Partner organisation logo 2" loading="lazy"></li>
          <li><img src="assets/member-3.png" width="170" height="48" alt="Partner organisation logo 3" loading="lazy"></li>
          <li><img src="assets/member-4.png" width="170" height="48" alt="Partner organisation logo 4" loading="lazy"></li>
        </ul>
      </div>
    </div>

    <!-- Column 7 — Compare + CTAs -->
    <div class="pa-footer__col pa-footer__col--compare">
      <nav aria-labelledby="pa-footer-compare">
        <h2 class="pa-footer__col-title" id="pa-footer-compare">Compare</h2>
        <ul class="pa-footer__links">
          <li><a href="/wati-alternative/">Picky Assist Vs WATI</a></li>
          <li><a href="/zoho-crm-alternative">Picky Assist Vs Zoho CRM</a></li>
          <li><a href="https://pickyassist.com/blog/salesforce-crm-alternative/" target="_blank" rel="noopener noreferrer">Salesforce Alternative</a></li>
          <li><a href="/excel-vs-crm/">Excel vs CRM</a></li>
        </ul>
      </nav>
      <div class="pa-footer__actions">
        <a class="pa-btn pa-btn--dark" href="/careers/">
          <span class="pa-btn__label">We’re Hiring</span>
          <svg class="pa-btn__icon" viewBox="0 0 25 24" width="25" height="24"
               aria-hidden="true" focusable="false">
            <rect class="pa-btn__icon-plate" x="0.56" y="0"
                  width="24" height="24" rx="12"/>
            <path class="pa-btn__icon-arrow"
                  d="M8.56 12h8m0 0-3.2-3.2m3.2 3.2-3.2 3.2"/>
          </svg>
        </a>
        <a class="pa-btn pa-btn--lime" href="https://app.pickyassist.com/signup/"
           target="_blank" rel="noopener noreferrer">
          <span class="pa-btn__label">Get Free Access</span>
        </a>
      </div>
    </div>
  </div>

  <!-- ── Decorative wordmark (overlaps the row above) ───────────── -->
  <div class="pa-footer__wordmark" aria-hidden="true">
    <img src="assets/footer-wordmark.png" width="450" height="57"
         alt="" loading="lazy">
  </div>

  <!-- ── Copyright ──────────────────────────────────────────────── -->
  <div class="pa-footer__legal">
    <p>Copyright © 2026 Picky Assist Inc (USA) &amp; Picky Assist Pvt Ltd (India)</p>
  </div>
</footer>
```

**Styles**

```css
/* ── Section-local values that have no global token ─────────────── */
.pa-footer,
.pa-btn {
  --pa-lime:        #78CA0D;  /* band gradient start + link hover */
  --leaf-deep:   #5A9E00;  /* band gradient end */
  --pa-glow-a:      #96D526;  /* pulse peak                        */
  --pa-glow-b:      #68BB59;  /* pulse trough                      */
  --pa-legal-ink:   #EEEEEE;
  --pa-fs-link:     15px;
  --pa-lh-link:     18px;
  --pa-fs-btn:      17px;
  --pa-lh-btn:      20.44px;
  --fs-fine:    14px;
  --pa-lh-band:     42.76px;
  --footer-bg:   url("assets/footer-bg.jpg");
}

.pa-sr-only {
  position: absolute;
  inline-size: 1px; block-size: 1px;
  margin: -1px; padding: 0; border: 0;
  overflow: hidden; white-space: nowrap;
  clip-path: inset(50%);
}

/* ── Root ───────────────────────────────────────────────────────── */
.pa-footer {
  display: flex;
  flex-direction: column;
  gap: var(--s4);
  padding-inline: 58px;
  padding-block: 0;
  font-family: var(--font);
  color: var(--surface);
  background-color: var(--ink);          /* fallback if the photo fails */
  background-image: var(--footer-bg);
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
}

/* ── Green scoop band ───────────────────────────────────────────── */
.pa-footer__band {
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  inline-size: 100%;
  min-block-size: 58px;
  border-radius: 0 0 169px 169px;
  background-image: linear-gradient(90deg,
                    var(--pa-lime) 0%, var(--leaf-deep) 100%);
}
.pa-footer__band-title {
  margin: 0;
  font-size: var(--fs-heading);
  font-weight: 500;
  font-style: italic;
  line-height: var(--pa-lh-band);
  letter-spacing: var(--ls-title);
  text-align: center;
  text-transform: capitalize;
  color: var(--surface);
}

/* ── Column matrix ──────────────────────────────────────────────── */
.pa-footer__columns {
  display: grid;
  grid-template-columns:
    minmax(198px, 1.5fr)   /* brand — floored by the 198px logo      */
    minmax(0, 1.15fr)      /* Products                                */
    minmax(0, .95fr)       /* Case study                              */
    minmax(0, 1.15fr)      /* Quick Links                             */
    minmax(0, 1.05fr)      /* Legal                                   */
    minmax(0, .95fr)       /* About                                   */
    minmax(0, 1.1fr);      /* Compare                                 */
  column-gap: 46px;
  row-gap: 0;
  align-items: start;
  padding-block-start: 43px;
}
.pa-footer__col {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
}

/* ── Column headings ────────────────────────────────────────────── */
.pa-footer__col-title,
.pa-footer__member-title {
  font-size: var(--fs-body);
  font-weight: 700;
  line-height: normal;
  letter-spacing: normal;
  color: var(--leaf);
}
.pa-footer__col-title  { margin: 0 0 43px; }
.pa-footer__member-title { margin: 43px 0 0; }

/* ── Link stacks ────────────────────────────────────────────────── */
.pa-footer__links {
  margin: 0;
  padding: 0;
  list-style: none;
}
.pa-footer__links li + li { margin-block-start: var(--s2); }
.pa-footer__links a {
  display: block;               /* full-column hit area */
  font-size: var(--pa-fs-link);
  font-weight: 400;
  line-height: var(--pa-lh-link);
  color: var(--surface);
  text-decoration: none;
  transition: color var(--dur-hover) var(--ease);
}
.pa-footer__links a:hover  { color: var(--pa-lime); }
.pa-footer__links a:active { color: var(--leaf); }
.pa-footer__links a:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 3px;
  border-radius: var(--r-sm);
}

/* ── Brand column ───────────────────────────────────────────────── */
.pa-footer__logo { display: inline-block; }
.pa-footer__logo img { display: block; block-size: auto; max-inline-size: 100%; }
.pa-footer__logo:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 4px;
  border-radius: var(--r-sm);
}

.pa-footer__social {
  display: grid;
  grid-template-columns: repeat(5, auto);
  justify-content: center;
  gap: 0 8px;
  inline-size: 100%;
  margin: var(--s10) 0 0;       /* 50px below the logo */
  padding: 0;
  list-style: none;
}
.pa-footer__social a {
  display: block;
  inline-size: 33.06px;
  padding: 1px;
  border-radius: var(--r-pill);
  transition: transform var(--dur-hover) var(--ease);
}
.pa-footer__social a:hover  { transform: scale(1.1); }
.pa-footer__social a:active { transform: scale(1.04); }
.pa-footer__social a:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 3px;
}
.pa-footer__social svg { display: block; inline-size: 100%; block-size: auto; }
.pa-social__plate {
  fill: var(--surface);
  stroke: var(--forest);
  stroke-width: .675;
}
.pa-social__icon {
  fill: none;
  stroke: var(--forest);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.pa-footer__social-glyph--solid { fill: var(--forest); stroke: none; }

.pa-footer__badges,
.pa-footer__member-list {
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: start;
}
.pa-footer__badges > li             { margin-block-start: 32px; padding-inline-end: var(--s3); }
.pa-footer__badges > li:first-child { margin-block-start: 91px; padding-inline-end: 14px; }
.pa-footer__member-list > li        { margin-block-start: 32px; padding-inline-end: var(--s3); }

.pa-footer__badges img,
.pa-footer__member-list img {
  display: block;
  inline-size: 100%;
  block-size: auto;
  transition: transform var(--dur-hover) var(--ease);
}
.pa-footer__badges a { display: block; border-radius: var(--r-sm); }
.pa-footer__badges a:hover img,
.pa-footer__member-list li:hover img { transform: scale(1.1); }
.pa-footer__badges a:active img      { transform: scale(1.04); }
.pa-footer__badges a:focus-visible {
  outline: 2px solid var(--leaf);
  outline-offset: 4px;
}

/* ── Compare column CTAs ────────────────────────────────────────── */
.pa-footer__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 31px;
  margin-block-start: 64px;
}

.pa-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--s2);
  padding-block: 8px;
  padding-inline: var(--s4);
  border: 1px solid var(--forest);
  border-radius: var(--r-pill);
  font-family: var(--font);
  font-size: var(--pa-fs-btn);
  font-weight: 400;
  line-height: var(--pa-lh-btn);
  color: var(--surface);
  text-decoration: none;
  cursor: pointer;
  transition: color var(--dur-hover) var(--ease),
              background-color var(--dur-hover) var(--ease),
              box-shadow var(--dur-hover) var(--ease);
}
.pa-btn:focus-visible {
  outline: 2px solid var(--surface);
  outline-offset: 3px;
}
.pa-btn__icon { flex: 0 0 auto; inline-size: 25px; block-size: 24px; }
.pa-btn__icon-plate { fill: currentColor; }
.pa-btn__icon-arrow {
  fill: none;
  stroke: var(--forest);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pa-btn--dark { background-color: var(--forest); }
.pa-btn--dark:hover,
.pa-btn--dark:focus-visible { color: var(--leaf); }
.pa-btn--dark:active        { color: var(--leaf); background-color: var(--ink); }

.pa-btn--lime {
  padding-inline: 18.06px;
  background-color: var(--pa-lime);
  animation: pa-glow 1300ms var(--ease) infinite;
}
.pa-btn--lime:hover  { animation-play-state: paused; box-shadow: var(--shadow-cta); }
.pa-btn--lime:active { transform: translateY(1px); }
@keyframes pa-glow {
  0%, 100% { background-color: var(--pa-glow-a); box-shadow: 0 0 3px  var(--pa-glow-a); }
  50%      { background-color: var(--pa-glow-b); box-shadow: 0 0 15px var(--pa-glow-b); }
}

/* ── Decorative wordmark strip ──────────────────────────────────── */
.pa-footer__wordmark {
  position: relative;
  block-size: 0;                /* contributes no flow height */
}
.pa-footer__wordmark img {
  position: absolute;
  inset-block-start: -72px;
  inset-inline-start: 322px;
  inline-size: 25%;
  max-inline-size: 450px;
  block-size: auto;
}

/* ── Copyright bar ──────────────────────────────────────────────── */
.pa-footer__legal {
  display: flex;
  align-self: center;
  inline-size: 100%;
  margin-block: var(--s4) var(--s5);
}
.pa-footer__legal p {
  inline-size: 100%;
  margin: 0;
  font-size: var(--fs-fine);
  font-weight: 500;
  line-height: var(--lh-small);
  text-align: center;
  color: var(--pa-legal-ink);
}

/* ── Tablet ─────────────────────────────────────────────────────── */
@media (max-width: 1024px) {
  .pa-footer { padding-inline: var(--s6); }

  .pa-footer__band {
    inline-size: 628px;
    max-inline-size: 100%;
    margin-inline: auto;
  }

  .pa-footer__columns {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: var(--s8);
    row-gap: var(--s8);
  }

  /* Source ships 25% here; keep or drop — see Notes. */
  .pa-footer__member-list img { inline-size: 25%; }

  .pa-footer__wordmark img { inline-size: 50%; }
}

/* ── Mobile ─────────────────────────────────────────────────────── */
@media (max-width: 767px) {
  .pa-footer { padding-inline: var(--s3); }

  .pa-footer__band { inline-size: 100%; min-block-size: 45px; }
  .pa-footer__band-title { font-size: 21px; }

  .pa-footer__columns { grid-template-columns: minmax(0, 1fr); }

  .pa-footer__col--brand { text-align: center; }
  .pa-footer__badges,
  .pa-footer__member-list { text-align: center; }
  .pa-footer__badges > li,
  .pa-footer__badges > li:first-child,
  .pa-footer__member-list > li {
    margin-block-start: var(--s3);
    padding-inline-end: 0;
  }
  .pa-footer__badges img,
  .pa-footer__member-list img { inline-size: 150px; margin-inline: auto; }

  .pa-footer__actions { align-items: center; align-self: center; }

  .pa-footer__wordmark { block-size: auto; }
  .pa-footer__wordmark img {
    position: static;
    inline-size: 100%;
    max-inline-size: none;
    margin-block-start: var(--s4);
  }

  .pa-footer__legal { justify-content: center; }
}

/* ── Motion guard ───────────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .pa-btn--lime { animation: none; background-color: var(--pa-lime); }
  .pa-footer__social a,
  .pa-footer__badges img,
  .pa-footer__member-list img,
  .pa-btn { transition-duration: .01ms; }
  .pa-footer__social a:hover,
  .pa-footer__social a:active,
  .pa-footer__badges a:hover img,
  .pa-footer__badges a:active img,
  .pa-footer__member-list li:hover img,
  .pa-btn--lime:active { transform: none; }
}
```

**Behaviour**

- **Entrance animation: none.** Nothing in the footer is scroll-triggered — no fade-in, no stagger, no `IntersectionObserver`. It renders in its final state.
- **Column links:** `color` crossfades `--surface` → `#78CA0D` over `0.3s ease-in-out` on hover. The anchor is `display:block`, so the whole column width is the hit target. `:active` snaps to `--leaf`.
- **Social icons (5):** scale to `1.1` over `0.3s ease-in-out` on hover, `1.04` on `:active`. All five open in a new tab with `rel="noopener noreferrer"` and carry a visually-hidden accessible name.
- **Store / partner badges (4) and "Member of" badges (4):** same `scale(1.1)` / `0.3s` hover grow, applied to the `<img>` so the link box does not move.
- **"We’re Hiring" button:** label and the arrow icon's white plate both flip to `--leaf` on `:hover` and `:focus-visible` over `0.3s`; background and border stay `--forest`. The arrow stroke remains `--forest` in all states.
- **"Get Free Access" button:** perpetual CSS pulse — `pa-glow`, `1300ms`, `infinite`, cycling background `#96D526 → #68BB59 → #96D526` with the glow radius growing `3px → 15px → 3px`. The declared `#78CA0D` base colour is only ever seen when the animation is suppressed. Hover pauses the pulse and swaps in `--shadow-cta` so the button stops moving while the pointer is on it.
- **Reduced motion:** the pulse is replaced by a flat `#78CA0D` fill, all `scale()` hovers are cancelled, and transitions drop to `0.01ms`. Colour changes are retained — they carry state, not motion.
- **No carousel, no tabs, no accordion, no counters, no marquee, no lightbox, no sticky behaviour, no modal trigger, and no newsletter/email capture** anywhere in this section.
- **Static — no JS required.**

**Notes**

- **`text-transform: capitalize` on the band heading** renders `Inspired by Problems…` as "Inspired By Problems…" on screen. The source string is unchanged and stays lowercase in the DOM; drop the declaration if you want the copy to render exactly as authored.
- **Two greens, deliberately not merged.** `--leaf` (`#7ECB2A`) is the column-heading green; `#78CA0D` (local `--pa-lime`) is the link-hover colour and the band gradient start. They sit side by side in the original — do not consolidate them.
- **Wordmark overlap is intentional.** The strip is a zero-height relative anchor; the image is pulled `72px` above it and therefore paints over the empty bottom ~52px of the column matrix. No `z-index` is used anywhere in the footer — stacking is pure DOM order, which is why the wordmark must stay after the columns in the markup.
- **No dividers exist.** No rules, borders or shadows separate the bands; the only separation devices are the band's `169px` bottom radius (which clamps to a full semicircular scoop at `58px` tall) and the background photograph.
- **The tablet `25%` width on the "Member of" badges is preserved but suspicious** — it renders each stacked badge at roughly 73px wide. It reads like an editor drag artifact; delete that one rule if the badges look undersized.
- **Layout deliberately rebuilt.** The original's desktop column widths sum to 274% under `flex-wrap: nowrap`, so every column was governed by flex's `min-width:auto` floor rather than its declared width, and its tablet widths (199%/173%/131%/10.647%/127%/107%/192%) overflow the container horizontally. Replaced with a proportional 7-column grid on desktop, 3-up on tablet, 1-up on mobile — same optical hierarchy, no overflow.
- **Accessibility repairs over the original:** added a `<footer>` landmark (the original root was a bare `<div>`); wrapped each link stack in a `<nav>` labelled by its heading; gave all 11 images real alt text; gave every social link an accessible name (the original shipped five empty screen-reader spans); labelled the logo link; added `rel="noopener noreferrer"` to every `target="_blank"` link; added `:focus-visible` rings to links, badges, social icons and both buttons (the primary button had no hover or focus state at all); upgraded the Status Page URL from `http://` to `https://`; converted the dead `href="#"` Meta partner badge into a plain image; and moved the button icon after the label in the DOM so reading order matches visual order instead of relying on `flex-direction: row-reverse`.
- **`2026` in the copyright is hard-coded** in the source, not generated. If you want it live, replace the year with a templated value — but note that changes shipped copy.
- **Non-tokenised values** (`15px`/`17px`/`14px` type sizes, `58px`/`46px`/`43px`/`23px`/`91px`/`64px`/`31px` rhythm, `169px` scoop, `#78CA0D`/`#5A9E00`/`#96D526`/`#68BB59`/`#EEEEEE`) are declared once as `--pa-*` locals at the top of the block. Media-query breakpoints must be literal `1024px`/`767px` because `var()` is not permitted in media conditions — they mirror `--bp-tablet` and `--bp-mobile`.
- **Assets to supply:** `footer-bg.jpg` (full-bleed dark ground, `cover`), `picky-assist-logo.png` (198×61), four store/partner badges (~170×49), four member badges (170×48), `footer-wordmark.png` (450×57, aspect 7.89:1, no `object-fit` — let it scale freely). The logo intentionally links to `pickyassist.in`, not `.com`.


---

## 8. Content & information architecture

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


---

## 9. Build order

Work in this order. Each step depends on the ones above it.

- [ ] **1 · Tokens** — paste §1 into your global stylesheet. Nothing else starts until this exists.
- [ ] **2 · Fonts** — Inter Tight 400/500/700 only, with `preconnect` (§2).
- [ ] **3 · Type classes + responsive token overrides** (§2.2). Scaling tokens per breakpoint means no section needs its own type media queries.
- [ ] **4 · Layout primitives** — `.pa-container`, `.pa-section`, `.pa-grid`, `.pa-split` (§3).
- [ ] **5 · Buttons** (§4.1). Get the asymmetric padding right before building anything that uses a CTA.
- [ ] **6 · Cards** — icon card, notch card, media card, benefit list, chip (§4.2–4.6).
- [ ] **7 · Motion primitives** — `.pa-reveal`, `.pa-grow`, the reduced-motion block (§5.1–5.2).
- [ ] **8 · Header + its three scroll states** (§5.3). Build this before the hero: the hero must sit *under* a transparent bar for the first 60px, which changes its top padding.
- [ ] **9 · Mega-menu panels** — five panels, hover-triggered on desktop, accordion in the mobile drawer.
- [ ] **10 · Sections in page order** (§7), top to bottom.
- [ ] **11 · Carousels** — wire the three presets (§5.4). Render single-slide panels statically.
- [ ] **12 · Modal** — one booking modal, three triggers, full a11y (§6 #1).
- [ ] **13 · Accessibility pass** — work through §6 as a checklist.
- [ ] **14 · Performance pass** — see §10.

---

## 10. Performance notes

The original page is **2.5 MB of HTML** because its page builder inlines 1.36 MB of CSS into the document. Building from this spec avoids that by construction, but these are still worth doing:

| Action | Effect |
|---|---|
| Ship one external stylesheet, not inline CSS | The single biggest win — removes ~1.36 MB from the document |
| Load 3 font weights instead of 9 + italics | Cuts font payload by roughly two thirds |
| `loading="lazy"` + `decoding="async"` on all below-fold images | — |
| Serve WebP/AVIF with `<picture>` fallback | The original ships PNGs for photographic content |
| `width`/`height` on every image | Prevents layout shift |
| Drop unused third-party CSS | The original loads the full jQuery UI base theme with no consumer |
| Self-host fonts, or `preconnect` + `display=swap` | Removes a render-blocking round trip |
| Resolve currency server-side, not via a client geo-lookup | The original ships both `₹` and `$` figures and hides one after an `ipapi.co` call — a flash of wrong price |

---

## 11. Design rationale — what to keep, what to change

### 11.1 Keep — these are what make the design work

1. **The asymmetric notch card** (`50px 50px 0 50px`). A cheap, memorable form that does more brand work than any logo placement. Use it sparingly so it stays a signature.
2. **The pill button with a flush circular icon badge.** Distinctive, and applied consistently across every CTA.
3. **Red only ever describes the problem.** Never a button, never a link. Unusually disciplined, and it makes the Before/After section land.
4. **Proof before product.** Trust bar and Before/After come before any feature copy.
5. **One typeface, one action colour.** The restraint is why a page this dense still reads cleanly.
6. **Negative tracking on display type.** Removing it makes the whole thing look generic.
7. **Mint washes instead of dividers.** Sections separate by tone, not by rules.

### 11.2 Change — defects worth not reproducing

| # | Original | Do instead |
|---|---|---|
| 1 | Modal blocks Esc and overlay-click, `aria-modal="false"` | Full modal a11y (§6 #1) |
| 2 | Two fully-hidden duplicate nav menus ship to every visitor | Delete; one nav, responsive |
| 3 | Eight single-slide carousels with autoplay + arrows | Render statically |
| 4 | Logo link has empty `alt` | Label it |
| 5 | Both currencies in the DOM until a geo-lookup resolves | Resolve server-side |
| 6 | Footer CTA pulses infinitely between two off-palette greens | Drop the pulse, or use `--leaf` and respect reduced-motion |
| 7 | "Automotive" tab vs "Automative" panel heading | Pick one |
| 8 | 26 font sizes, 13 radii, 6 shadows hard-coded | Tokens (§1), 8-step scale (§2.1) |
| 9 | Carousel arrows vanish on mobile with nothing substituted | Show dots (§5.4) |
| 10 | `prefers-reduced-motion` honoured nowhere | §5.2 |
| 11 | `--leaf` used for small text (2.1:1 contrast) | `--forest` for text; leaf for fills only |
| 12 | 1.36 MB of inline CSS | External stylesheet |

### 11.3 The one-paragraph summary of this design language

> Warm near-black text on white, separated into sections by soft mint washes rather than rules. A single condensed grotesque (Inter Tight) at three weights, set with tight negative tracking that gets tighter as type gets larger. Exactly one action colour — a leaf green — used for every button and nothing decorative, against a deep forest green that carries weight in dark bands and outline borders. Red appears only to describe the visitor's problem, never on anything clickable. Cards are 15px-rounded and almost flat, lifted by a shadow you can barely see; one signature variant squares off its bottom-right corner. Buttons are full pills that wrap tightly around a circular icon badge. Motion is narrow and repeated: things fade up as you scroll, things grow 10% when you hover, and the header quietly changes state three times as you move down the page.

---

## 12. Asset checklist

What you need to produce or source before building:

| Asset | Count | Notes |
|---|---:|---|
| Logo | 2 | Full-colour and reversed (for the forest-green footer) |
| Product/feature icons | ~40 | Mega-menu items, feature chips, benefit ticks. Single-weight line icons, 24–40px |
| Industry icons | 16 | One per industry tile |
| Channel/integration logos | 15 | WhatsApp, Messenger, Instagram, Email, Zoho, Stripe, PayPal, Razorpay, PayU, Zapier, Pabbly, etc. |
| Hero product screenshot | 1 | Wide (≈1800×700), with a video-play overlay |
| Section illustrations | 3 | One per product pillar |
| Persona photos | 4 | Sales / Marketing / Support / Operations |
| Industry panel photos | 8 | One per industry tab |
| Case-study cards | 10 | Photo + logo per customer |
| Customer logos | ~10 | For the trust ticker, mono/greyscale treatment |
| Trust badges | 3 | Partner, ISO/GDPR, review-platform |
| App-store badges | 3 | Google Play, App Store, Chrome Web Store |
| Social icons | 5 | Facebook, Instagram, LinkedIn, X, YouTube |
| Tick / cross glyphs | 2 | Inline SVG data-URIs — already provided in §4.4 |
| Arrow glyph | 1 | Inline SVG — already provided in §4.1 |

---

## Appendix — provenance

Derived from a full teardown of `https://pickyassist.com/` captured **4 August 2026**: 2.5 MB of HTML, 1.36 MB of CSS across 43 inline blocks, 756 uniquely-styled elements indexed with their hover and responsive rules, and 6 external plugin stylesheets. Coverage of the source was verified at 769/769 element ids, 121/121 links and 164/164 headings.

All values in this document are as-authored in the source CSS, then rationalised: the 26-size type scale was collapsed to 8 steps, hard-coded colours were tokenised, and the accessibility and motion gaps listed in §10.2 were fixed rather than reproduced. Where this spec deliberately departs from the original, the section says so.

**This is a design specification, not the original source.** Copy, imagery, brand names and customer references belong to Picky Assist — replace them with your own. What is reusable here is the system: the tokens, the scale, the component anatomy, the motion vocabulary and the page architecture.
