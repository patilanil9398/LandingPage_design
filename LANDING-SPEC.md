# FeatureOS Landing Page — Implementation Spec

A complete, framework-agnostic build specification for the FeatureOS marketing site.

**Self-contained.** Plain semantic HTML + modern CSS on a token layer. Drops into static HTML, React, Vue, Svelte, Astro, or Tailwind (§0.3).

**Design lineage.** The *system* here — token architecture, the eight-step type scale with negative tracking, the pill button with a flush icon badge, the asymmetric notch card, the three motion primitives, the three-state sticky header, and the promise → proof → pain → product → evidence → economics → trust → close narrative arc — is adapted from the reference teardown in `DESIGN-SYSTEM.md`. **Everything else is new**: the palette, the typefaces, every string of copy, every link, every statistic, and the section content. No reference brand, product, customer or figure appears anywhere in this document.

---

## 0. How to use this file

### 0.1 Reading order

| If you are… | Read |
|---|---|
| Setting up a new project | §1 → §2 → §3 → §5, paste the CSS, then build sections from §7 |
| Building one section | §4 (component library) then that section in §7 |
| An AI agent given this file | Build §1–§6 first as global CSS, then §7 section by section in order |
| Reviewing / QA | §6 (a11y baseline) and §8 (content inventory) |

### 0.2 Conventions

- **Class naming:** `.fo-<block>`, `.fo-<block>__<element>`, `.fo-<block>--<modifier>`. Everything is prefixed `fo-`.
- **Tokens over literals.** No section contains a raw hex or a raw font-size. If you need a value with no token, add a token.
- **Copy is production-ready.** Every string in the Content tables is the real text. Keep the *slot structure* — the layout is tuned to those lengths.
- **Breakpoints:** desktop `≥1025px` (default, mobile-last), tablet `≤1024px`, mobile `≤767px`.

### 0.3 Tailwind mapping

```js
theme: {
  extend: {
    colors: {
      ink:'#111820', slate:'#12293C', azure:'#1668E3',
      sky:{100:'#F7FAFD',200:'#EFF5FB',300:'#E7F0FA',400:'#D3E6FB'},
      sand:'#F6F3EC',
      amber:{DEFAULT:'#B26B04',fill:'#E89611',tint:'#FDF4E3',tint2:'#F7E2BC'},
      danger:{DEFAULT:'#B23A2B',tint:'#FBEDEB',tint2:'#F3CDC7'},
      muted:{DEFAULT:'#5C6B7A',strong:'#3D4B58'}, line:'#DFE5EB',
    },
    fontFamily: { sans:['Archivo','system-ui','sans-serif'],
                  mono:['"IBM Plex Mono"','ui-monospace','monospace'] },
    fontSize: {
      'display-xl':['88px',{lineHeight:'92px',letterSpacing:'-3.2px'}],
      'display-l' :['58px',{lineHeight:'64px',letterSpacing:'-1.9px'}],
      'display-m' :['44px',{lineHeight:'52px',letterSpacing:'-1.2px'}],
      heading     :['32px',{lineHeight:'40px',letterSpacing:'-0.8px'}],
      title       :['22px',{lineHeight:'30px',letterSpacing:'-0.4px'}],
      lead        :['20px',{lineHeight:'31px',letterSpacing:'-0.25px'}],
      body        :['17px',{lineHeight:'27px',letterSpacing:'-0.15px'}],
      small       :['15px',{lineHeight:'24px',letterSpacing:'-0.1px'}],
    },
    borderRadius: { card:'14px', pill:'50px', notch:'50px 50px 0 50px' },
    boxShadow: {
      card:'0 1px 3px rgba(17,24,32,.07)',
      cta :'0 6px 18px rgba(22,104,227,.28)',
      glow:'8px 4px 80px rgba(18,41,60,.10)',
    },
    maxWidth: { container:'1180px' },
    screens: { tablet:{max:'1024px'}, mobile:{max:'767px'} },
  }
}
```

---

## 1. Design tokens

Paste once, at the root of your global stylesheet.

```css
:root {
  /* ---- colour ------------------------------------------------------ */
  --ink:            #111820;   /* all primary text and headings          */
  --slate:          #12293C;   /* dark bands, outline buttons, footer     */
  --azure:          #1668E3;   /* THE one action colour                   */
  --azure-deep:     #0F55C0;   /* hover + pressed state for --azure       */
  --surface:        #FFFFFF;

  --sky-100:        #F7FAFD;   /* faintest section wash                   */
  --sky-200:        #EFF5FB;
  --sky-300:        #E7F0FA;   /* header bar when stuck                   */
  --sky-400:        #D3E6FB;   /* strongest tint, positive markers        */
  --sand:           #F6F3EC;   /* warm neutral wash — breaks the blue     */

  --amber:          #B26B04;   /* "outside FeatureOS" — NEVER a control   */
  --amber-fill:     #E89611;
  --amber-tint:     #FDF4E3;
  --amber-tint-2:   #F7E2BC;

  --danger:         #B23A2B;   /* describes a problem — NEVER a control   */
  --danger-tint:    #FBEDEB;
  --danger-tint-2:  #F3CDC7;

  --muted:          #5C6B7A;   /* secondary text                          */
  --muted-strong:   #3D4B58;
  --line:           #DFE5EB;   /* borders, dividers                       */

  /* ---- radius ------------------------------------------------------ */
  --r-sm:    4px;              /* chips, tags, code inline                */
  --r-card:  14px;             /* the default card                        */
  --r-md:    20px;
  --r-pill:  50px;             /* every button                            */
  --r-notch: 50px 50px 0 50px; /* signature asymmetric card               */

  /* ---- elevation --------------------------------------------------- */
  --shadow-card:  0 1px 3px rgba(17,24,32,.07);
  --shadow-cta:   0 6px 18px rgba(22,104,227,.28);
  --shadow-glow:  8px 4px 80px rgba(18,41,60,.10);
  --shadow-panel: 0 12px 40px rgba(18,41,60,.14);

  /* ---- type -------------------------------------------------------- */
  --font:      "Archivo", system-ui, -apple-system, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  --fs-display-xl: 88px;  --lh-display-xl: 92px;   --ls-display-xl: -3.2px;
  --fs-display-l:  58px;  --lh-display-l:  64px;   --ls-display-l:  -1.9px;
  --fs-display-m:  44px;  --lh-display-m:  52px;   --ls-display-m:  -1.2px;
  --fs-heading:    32px;  --lh-heading:    40px;   --ls-heading:    -0.8px;
  --fs-title:      22px;  --lh-title:      30px;   --ls-title:      -0.4px;
  --fs-lead:       20px;  --lh-lead:       31px;   --ls-lead:       -0.25px;
  --fs-body:       17px;  --lh-body:       27px;   --ls-body:       -0.15px;
  --fs-small:      15px;  --lh-small:      24px;   --ls-small:      -0.1px;
  --fs-fine:       13px;  --lh-fine:       19px;   --ls-fine:       -0.05px;
  --fs-code:       14px;  --lh-code:       23px;

  --fw-regular: 400;
  --fw-medium:  500;
  --fw-bold:    700;

  /* ---- layout ------------------------------------------------------ */
  --container:  1180px;
  --measure:    720px;          /* max line-length for intro copy         */
  --bp-tablet:  1024px;
  --bp-mobile:  767px;
  --header-h:   72px;
  --panel-offset: 10px;
  --icon-md:    24px;

  /* ---- space (4px base, 8px step) ---------------------------------- */
  --s1:  4px;  --s2:  8px;  --s3: 16px;  --s4: 24px;  --s5: 32px;
  --s6: 40px;  --s8: 56px;  --s10: 72px; --s14: 96px; --s20: 140px;

  /* ---- motion ------------------------------------------------------ */
  --ease:       cubic-bezier(.2,.6,.2,1);
  --dur-hover:  .25s;
  --dur-header: .4s;
  --dur-slide:  .6s;
  --dur-reveal: .6s;
  --stagger:    120ms;
  --reveal-shift: 20px;

  /* ---- layering ---------------------------------------------------- */
  --z-content:  1;
  --z-raised:   4;
  --z-header:   9000;
  --z-panel:    9500;
  --z-modal:    10000;
  --scrim:      rgba(17,24,32,.55);
}
```

### 1.1 The colour rules that make this palette work

Break these and it stops looking like one system.

1. **One action colour.** `--azure` means *click me*. Never decorative, and nothing else is ever used for a primary action.
2. **Amber describes what happens outside FeatureOS.** Terminal panels, the handoff step, "runs on your machine". It is never a button, link or control. This single rule carries the entire privacy story visually — when a visitor sees amber, they are looking at their own computer.
3. **Red is diagnostic only.** `--danger` appears in the "typing it in chat" column and nowhere else. No control is ever red.
4. **Slate is weight, not action.** Dark bands, the footer, outline-button borders. It signals seriousness; azure signals motion.
5. **Sky separates without dividing.** Sections alternate white and a sky tint rather than using rules. Four steps exist so consecutive sections can differ without a hard edge.
6. **Sand appears exactly twice.** Once mid-page, once before the footer. It stops the page reading as an unbroken sheet of blue.
7. **Ink, not black.** `#111820` is a cool near-black. True `#000` is never used.
8. **Mono is content, not decoration.** `--font-mono` is used only where the thing being shown *is* code, a file, a path, or a measured number.

---

## 2. Typography

Two families, each with a job. **Archivo** carries every heading and every line of prose. **IBM Plex Mono** carries file contents, code, paths, labels and figures.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

> Load **Archivo 400/500/700 and Plex Mono 400/500 only** — five faces total, no italics.

**Why two families here.** The reference system uses one. We use two because the product's output *is* a `.md` file: monospace is real content on this page, not styling. Using the body face for it would misrepresent the product.

### 2.1 The scale

| Step | Size / Line-height | Tracking | Weight | Used for |
|---|---|---|---|---|
| `--fs-display-xl` | 88 / 92 | −3.2px | 700 | The single cost figure in the economics band |
| `--fs-display-l` | 58 / 64 | −1.9px | 700 | Hero H1 |
| `--fs-display-m` | 44 / 52 | −1.2px | 700 | Section H2 |
| `--fs-heading` | 32 / 40 | −0.8px | 700 | Sub-headings, panel titles |
| `--fs-title` | 22 / 30 | −0.4px | 500 | Card headings |
| `--fs-lead` | 20 / 31 | −0.25px | 400 | Intro paragraphs, subheads |
| `--fs-body` | 17 / 27 | −0.15px | 400 | Default body, button labels |
| `--fs-small` | 15 / 24 | −0.1px | 400 | Captions, nav links, meta |
| `--fs-fine` | 13 / 19 | −0.05px | 400 | Legal, disclaimers, footnotes |
| `--fs-code` | 14 / 23 | 0 | 400 | Mono — file contents, paths |

**Negative tracking is the signature.** Every step is tighter than default — hard on display sizes, gently on body. Mono is the one exception: it stays at `0`, because tightening a monospace face breaks its grid.

### 2.2 Paste-ready type classes

```css
body { font-family: var(--font); font-size: var(--fs-body); line-height: var(--lh-body);
       letter-spacing: var(--ls-body); color: var(--ink); background: var(--surface);
       -webkit-font-smoothing: antialiased; }

.fo-display-xl { font-size:var(--fs-display-xl); line-height:var(--lh-display-xl);
                 letter-spacing:var(--ls-display-xl); font-weight:var(--fw-bold); }
.fo-display-l  { font-size:var(--fs-display-l);  line-height:var(--lh-display-l);
                 letter-spacing:var(--ls-display-l);  font-weight:var(--fw-bold); }
.fo-display-m  { font-size:var(--fs-display-m);  line-height:var(--lh-display-m);
                 letter-spacing:var(--ls-display-m);  font-weight:var(--fw-bold); }
.fo-heading    { font-size:var(--fs-heading);    line-height:var(--lh-heading);
                 letter-spacing:var(--ls-heading);    font-weight:var(--fw-bold); }
.fo-title      { font-size:var(--fs-title);      line-height:var(--lh-title);
                 letter-spacing:var(--ls-title);      font-weight:var(--fw-medium); }
.fo-lead       { font-size:var(--fs-lead);       line-height:var(--lh-lead);
                 letter-spacing:var(--ls-lead); color:var(--muted-strong); }
.fo-small      { font-size:var(--fs-small);      line-height:var(--lh-small);
                 letter-spacing:var(--ls-small); }
.fo-fine       { font-size:var(--fs-fine);       line-height:var(--lh-fine); color:var(--muted); }
.fo-muted      { color: var(--muted); }
.fo-mono       { font-family:var(--font-mono); font-size:var(--fs-code);
                 line-height:var(--lh-code); letter-spacing:0; }

/* Uppercase eyebrow label — mono, above every section H2 */
.fo-eyebrow    { font-family:var(--font-mono); font-size:12px; font-weight:var(--fw-medium);
                 letter-spacing:.14em; text-transform:uppercase; color:var(--azure); }

/* Fluid down-scaling — scale the tokens, not the sections */
@media (max-width:1024px) {
  :root {
    --fs-display-xl: 64px; --lh-display-xl: 68px;
    --fs-display-l:  44px; --lh-display-l:  50px;
    --fs-display-m:  34px; --lh-display-m:  42px;
    --fs-heading:    26px; --lh-heading:    34px;
  }
}
@media (max-width:767px) {
  :root {
    --fs-display-xl: 50px; --lh-display-xl: 54px;
    --fs-display-l:  34px; --lh-display-l:  40px;
    --fs-display-m:  27px; --lh-display-m:  34px;
    --fs-heading:    22px; --lh-heading:    29px;
    --fs-title:      19px; --lh-title:      26px;
    --fs-lead:       17px; --lh-lead:       27px;
    --fs-body:       16px; --lh-body:       26px;
    --fs-code:       13px; --lh-code:       21px;
  }
}
```

Scaling tokens per breakpoint means **no section needs its own responsive type rules**.

### 2.3 Two-tone headings

The recurring device — part of the phrase in `--ink`, part in `--azure`.

```html
<h2 class="fo-display-m">Design it once. <span class="fo-accent">Run it anywhere.</span></h2>
```

```css
.fo-accent { color: var(--azure); }
```

Used on the hero H1 and five section H2s. Never more than one accent span per heading.

---

## 3. Layout & grid

```css
.fo-container { width:100%; max-width:var(--container); margin-inline:auto;
                padding-inline:var(--s4); }
.fo-container--wide { max-width:none; }

.fo-section        { padding-block: var(--s14); }
.fo-section--tight { padding-block: var(--s8); }
.fo-section--sky   { background: var(--sky-200); }
.fo-section--sand  { background: var(--sand); }
.fo-section--dark  { background: var(--slate); color: var(--surface); }

.fo-stack   { display:flex; flex-direction:column; gap:var(--s3); }
.fo-row     { display:flex; flex-direction:row; align-items:center; gap:var(--s3); }
.fo-grid    { display:grid; gap:var(--s4); }
.fo-grid--2 { grid-template-columns:repeat(2,1fr); }
.fo-grid--3 { grid-template-columns:repeat(3,1fr); }
.fo-grid--4 { grid-template-columns:repeat(4,1fr); }

.fo-split         { display:grid; grid-template-columns:1fr 1fr; gap:var(--s10); align-items:center; }
.fo-split--reverse > :first-child { order:2; }

@media (max-width:1024px) {
  .fo-section { padding-block: var(--s10); }
  .fo-grid--4, .fo-grid--3 { grid-template-columns:repeat(2,1fr); }
}
@media (max-width:767px) {
  .fo-section  { padding-block: var(--s6); }
  .fo-container{ padding-inline: var(--s3); }
  .fo-grid--2, .fo-grid--3, .fo-grid--4 { grid-template-columns:1fr; }
  .fo-row      { flex-direction:column; align-items:stretch; }
  .fo-split    { grid-template-columns:1fr; gap:var(--s5); }
  .fo-split--reverse > :first-child { order:0; }   /* media always first on mobile */
}
```

**Content column is 1180px.** Full-bleed sections (header, hero backdrop, dark bands, carousels) use `.fo-container--wide` and manage their own inner padding.

### 3.1 Section wash order

The page never uses a horizontal rule to separate sections. Tone does the work. Fixed order, top to bottom:

| # | Section | Background |
|---|---|---|
| 1 | Header | transparent → `--sky-300` when stuck |
| 2 | Hero | `--slate` (dark) |
| 3 | Trust bar | `--surface` |
| 4 | Before / After | `--sky-200` |
| 5 | Manifesto | `--surface` |
| 6 | Pillar — Library | `--surface` |
| 7 | Pillar — Studio | `--sky-100` |
| 8 | Pillar — The File | `--slate` (dark) |
| 9 | Who it's for | `--surface` |
| 10 | Your stack | `--sky-200` |
| 11 | Blueprints | `--sand` |
| 12 | Economics | `--surface` |
| 13 | Never reads your code | `--slate` (dark) |
| 14 | Credibility | `--sand` |
| 15 | Footer | `--ink` |

Three dark bands, evenly spaced (2, 8, 13). That rhythm is deliberate — it gives the page three points of visual rest.

---

## 4. Component library

Build these once. §7 assumes they exist.

| Component | Elements | Modifiers | Used by |
|---|---|---|---|
| `.fo-btn` | `__label __icon` | `--primary --secondary --ghost --light` | 9 sections |
| `.fo-sr-only` | — | — | all |
| `.fo-nav-panel` | `__trigger __chevron __panel __inner __grid __col __list __item __heading __promo` | `--open` | header |
| `.fo-chip` | `__label __icon` | `--stack --status --new` | 6 sections |
| `.fo-section-head` | `__eyebrow __title __title-em __lead` | `--center` | 12 sections |
| `.fo-icon-card` | `__icon __body __title __desc` | `--compact` | 5 sections |
| `.fo-notch-card` | — | `--sky --slate --amber` | 4 sections |
| `.fo-benefits` | `li` | `--positive --negative --neutral` | 5 sections |
| `.fo-file-panel` | `__bar __dot __name __body __line __sec __cmt` | `--hero --inline` | 4 sections |
| `.fo-terminal` | `__bar __body __prompt __out` | — | 3 sections |
| `.fo-blueprint-card` | `__head __title __meta __rate __bar __link` | — | 2 sections |
| `.fo-stat` | `__num __label __sub` | — | 2 sections |
| `.fo-reveal` | — | `[data-delay="1..4"]` | all |
| `.fo-carousel` | `__viewport __track __slide __controls __btn __dots __status` | btn `--prev --next` | 2 sections |
| `.fo-tabs` | `__list __tab __panel` | — | 1 section |
| `.fo-accordion` | `__item __trigger __panel` | `--open` | 1 section |
| `.fo-modal` + `.fo-scrim` | `__dialog __title __body __close` | `--demo` | page singleton |

Utilities: `.fo-u-desktop-only`, `.fo-u-mobile-only`.

```css
.fo-sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px;
              overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }
.fo-skip-link { position:absolute; left:var(--s3); top:-100px; z-index:calc(var(--z-header) + 1);
                background:var(--surface); color:var(--ink); padding:var(--s2) var(--s4);
                border-radius:var(--r-card); box-shadow:var(--shadow-panel);
                transition:top var(--dur-hover) var(--ease); }
.fo-skip-link:focus { top:var(--s3); }
@media (max-width:767px) { .fo-u-desktop-only { display:none !important; } }
@media (min-width:768px) { .fo-u-mobile-only  { display:none !important; } }
```

### 4.1 Buttons

Four variants. All are full pills with a **circular icon badge flush inside the right end** — that badge and the asymmetric padding that hugs it is the most recognisable form on the page.

```html
<!-- Primary — azure fill, white badge -->
<a class="fo-btn fo-btn--primary" href="/signup">
  <span class="fo-btn__label">Start free</span>
  <span class="fo-btn__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </span>
</a>

<!-- Secondary — slate outline -->
<a class="fo-btn fo-btn--secondary" href="/library">
  <span class="fo-btn__label">Browse the library</span>
  <span class="fo-btn__icon" aria-hidden="true"> … same svg … </span>
</a>

<!-- Ghost — text only, no badge. Used for tertiary links in dense rows -->
<button class="fo-btn fo-btn--ghost" type="button">See an example file</button>

<!-- Light — for use on the three dark bands -->
<a class="fo-btn fo-btn--light" href="/docs">
  <span class="fo-btn__label">Read the docs</span>
  <span class="fo-btn__icon" aria-hidden="true"> … same svg … </span>
</a>
```

```css
.fo-btn {
  display:inline-flex; align-items:center; justify-content:center; gap:var(--s2);
  font-family:var(--font); font-size:var(--fs-body); line-height:1;
  border-radius:var(--r-pill); border:1px solid transparent;
  text-decoration:none; cursor:pointer; white-space:nowrap;
  transition: background-color var(--dur-hover) var(--ease),
              color var(--dur-hover) var(--ease),
              border-color var(--dur-hover) var(--ease),
              box-shadow var(--dur-hover) var(--ease);
}
.fo-btn__icon {
  display:grid; place-items:center; flex:0 0 auto;
  width:30px; height:30px; border-radius:50%;
  background:var(--surface); color:var(--azure);
  transition: background-color var(--dur-hover) var(--ease),
              color var(--dur-hover) var(--ease);
}

/* Primary. Padding is intentionally asymmetric — the badge sits flush right. */
.fo-btn--primary {
  background:var(--azure); border-color:var(--azure); color:var(--surface);
  font-weight:var(--fw-medium);
  padding:4px 5px 4px 20px;
}
.fo-btn--primary:hover,
.fo-btn--primary:focus-visible { background:var(--azure-deep); border-color:var(--azure-deep); }
.fo-btn--primary.fo-btn--raised { box-shadow: var(--shadow-cta); }

/* Secondary */
.fo-btn--secondary {
  background:transparent; border-color:var(--slate); color:var(--slate);
  font-weight:var(--fw-regular);
  padding:7px 7px 7px 20px;
}
.fo-btn--secondary .fo-btn__icon { width:26px; height:26px; background:var(--slate); color:var(--surface); }
.fo-btn--secondary:hover,
.fo-btn--secondary:focus-visible { border-color:var(--azure); color:var(--azure); }
.fo-btn--secondary:hover .fo-btn__icon { background:var(--azure); }

/* Ghost — no badge */
.fo-btn--ghost {
  background:transparent; border-color:transparent; color:var(--azure);
  font-weight:var(--fw-medium); padding:8px var(--s3);
  text-decoration:underline; text-underline-offset:4px; text-decoration-thickness:1px;
}
.fo-btn--ghost:hover, .fo-btn--ghost:focus-visible { color:var(--azure-deep); }

/* Light — on dark bands */
.fo-btn--light {
  background:var(--surface); border-color:var(--surface); color:var(--slate);
  font-weight:var(--fw-medium); padding:4px 5px 4px 20px;
}
.fo-btn--light .fo-btn__icon { background:var(--azure); color:var(--surface); }
.fo-btn--light:hover, .fo-btn--light:focus-visible { background:var(--sky-300); border-color:var(--sky-300); }

.fo-btn:focus-visible { outline:2px solid var(--azure); outline-offset:3px; }
.fo-btn:active { transform: translateY(1px); }
.fo-btn[aria-disabled="true"] { opacity:.5; pointer-events:none; }

@media (max-width:767px) {
  .fo-btn { font-size:var(--fs-small); width:100%; }
  .fo-btn--ghost { width:auto; }
}
```

> **Do not centre the padding.** `4px 5px 4px 20px` is what makes the pill wrap tightly around the badge. Symmetric padding turns it into a generic rounded button.

**Button inventory — every CTA on the page:**

| Where | Label | Variant | Destination |
|---|---|---|---|
| Header | `Log in` | ghost | `/login` |
| Header | `Start free` | primary | `/signup` |
| Hero | `Browse 200 blueprints` | primary raised | `/library` |
| Hero | `See an example file` | ghost | opens file modal |
| Before/After | `See what's in a file` | secondary | `/anatomy` |
| Pillar — Library | `Open the library` | primary | `/library` |
| Pillar — Studio | `Try the studio` | secondary | `/studio/demo` |
| Pillar — File (dark) | `Read a full example` | light | `/example` |
| Who it's for | `Start free` | primary | `/signup` |
| Your stack | `See all mappings` | ghost | `/docs/stacks` |
| Blueprints | `Browse all 200` | secondary | `/library` |
| Economics | `See pricing` | primary | `/pricing` |
| Never reads your code (dark) | `Read the privacy note` | light | `/privacy` |
| Final CTA | `Start free` | primary raised | `/signup` |
| Final CTA | `Read an example file first` | ghost | `/example` |
| Footer | `Start free` | primary | `/signup` |

Sixteen CTAs, four destinations. The page asks three times (hero, mid, footer) — the rest are navigational.

### 4.2 Section head

Every section opens with this. Twelve uses.

```html
<header class="fo-section-head fo-reveal">
  <p class="fo-eyebrow">02 · The problem</p>
  <h2 class="fo-display-m fo-section-head__title">
    You type the same paragraph <span class="fo-accent">every single time.</span>
  </h2>
  <p class="fo-lead fo-section-head__lead">And it still forgets the webhook.</p>
</header>
```

```css
.fo-section-head { display:flex; flex-direction:column; gap:var(--s3);
                   max-width:var(--measure); margin-bottom:var(--s8); }
.fo-section-head--center { margin-inline:auto; text-align:center; align-items:center; }
.fo-section-head__lead { max-width:62ch; }
```

The eyebrow carries a **section number**. That numbering is real — it matches the anchor IDs and the footer's on-page nav — so it is information, not decoration.

### 4.3 The signature notch card

The one form that carries the brand. Rounded on three corners, square on the bottom-right.

```css
.fo-notch-card {
  border-radius: var(--r-notch);          /* 50px 50px 0 50px */
  background: var(--surface);
  box-shadow: var(--shadow-card);
  border: 1px solid var(--line);
  padding: var(--s6);
  overflow: hidden;
}
.fo-notch-card--sky   { background:var(--sky-200); border-color:transparent; }
.fo-notch-card--slate { background:var(--slate); color:var(--surface); border-color:transparent; }
.fo-notch-card--amber { background:var(--amber-tint); border-color:var(--amber-tint-2); }

@media (max-width:767px) { .fo-notch-card { border-radius:30px 30px 0 30px; padding:var(--s5); } }
```

**Used exactly four times:** the hero file panel, the Studio pillar media, the economics figure card, and the final CTA. It stops being a signature if every card has it.

### 4.4 File panel

The product is a file, so the file is a first-class component. Used in the hero, the "what's inside" section, the File pillar, and the example modal.

```html
<div class="fo-file-panel fo-file-panel--hero" role="img"
     aria-label="Preview of AI_Implementation.md — the file FeatureOS produces">
  <div class="fo-file-panel__bar">
    <span class="fo-file-panel__dot"></span>
    <span class="fo-file-panel__dot"></span>
    <span class="fo-file-panel__dot"></span>
    <span class="fo-file-panel__name">AI_Implementation.md</span>
  </div>
  <pre class="fo-file-panel__body"><span class="fo-file-panel__sec">## 0. How to use this file</span>
You are a coding agent working inside a project
you have not seen before.

<span class="fo-file-panel__cmt">Do these in order. Do not skip step 1.</span>

<span class="fo-file-panel__sec">## 1. Analyse the project first</span>
Framework?   Database?   Components?   Auth?
<span class="fo-file-panel__cmt">→ then tell the user what you found.</span>

<span class="fo-file-panel__sec">## 2. What you are building</span>
…</pre>
</div>
```

```css
.fo-file-panel { background:var(--ink); border-radius:var(--r-card); overflow:hidden;
                 box-shadow:var(--shadow-panel); }
.fo-file-panel__bar { display:flex; align-items:center; gap:var(--s2);
                      padding:var(--s2) var(--s3); background:rgba(255,255,255,.06);
                      border-bottom:1px solid rgba(255,255,255,.08); }
.fo-file-panel__dot { width:9px; height:9px; border-radius:50%; background:rgba(255,255,255,.22); }
.fo-file-panel__name{ font-family:var(--font-mono); font-size:12px; color:rgba(255,255,255,.62);
                      margin-inline-start:var(--s2); }
.fo-file-panel__body{ margin:0; padding:var(--s4); overflow-x:auto;
                      font-family:var(--font-mono); font-size:var(--fs-code);
                      line-height:var(--lh-code); color:rgba(255,255,255,.80); }
.fo-file-panel__sec { color:#7FB2F5; font-weight:var(--fw-medium); }   /* azure, lightened for dark bg */
.fo-file-panel__cmt { color:#F0B45E; }                                  /* amber, lightened */
.fo-file-panel--hero { border-radius:var(--r-notch); }
.fo-file-panel--inline { box-shadow:var(--shadow-card); }
```

> The two highlight colours inside the panel are the **lightened** azure and amber. Never use the raw `--azure` / `--amber` tokens on the ink background — they fail contrast there.

### 4.5 Terminal panel

Used wherever the page shows the user's own machine. Always amber-accented.

```css
.fo-terminal { background:var(--ink); border-radius:var(--r-card); overflow:hidden;
               border:1px solid rgba(232,150,17,.32); }
.fo-terminal__bar  { padding:var(--s2) var(--s3); background:rgba(232,150,17,.10);
                     font-family:var(--font-mono); font-size:12px; color:var(--amber-fill);
                     border-bottom:1px solid rgba(232,150,17,.20); }
.fo-terminal__body { margin:0; padding:var(--s4); font-family:var(--font-mono);
                     font-size:var(--fs-code); line-height:var(--lh-code);
                     color:rgba(255,255,255,.82); overflow-x:auto; }
.fo-terminal__prompt { color:var(--amber-fill); }
.fo-terminal__out    { color:rgba(255,255,255,.60); }
```

### 4.6 Benefit list

Tick / cross / dash lists, colour-coded. Used in Before/After, the pillars, and pricing.

```html
<ul class="fo-benefits fo-benefits--positive">
  <li>Validation rules for every field</li>
</ul>
<ul class="fo-benefits fo-benefits--negative">
  <li>You remembered the happy path</li>
</ul>
```

```css
.fo-benefits { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:var(--s2); }
.fo-benefits li { display:flex; align-items:flex-start; gap:var(--s2);
                  font-size:var(--fs-body); color:var(--ink); }
.fo-benefits li::before {
  content:""; flex:0 0 auto; width:21px; height:21px; border-radius:50%; margin-top:3px;
  background-repeat:no-repeat; background-position:center; background-size:11px;
}
.fo-benefits--positive li::before {
  background-color:var(--sky-400);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2312293C' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E");
}
.fo-benefits--negative li::before {
  background-color:var(--danger-tint-2);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23B23A2B' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 6 6 18M6 6l12 12'/%3E%3C/svg%3E");
}
.fo-benefits--neutral li::before {
  background-color:var(--line);
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235C6B7A' stroke-width='3.2' stroke-linecap='round'%3E%3Cpath d='M5 12h14'/%3E%3C/svg%3E");
}
```

### 4.7 Chip

```css
.fo-chip { display:inline-flex; align-items:center; gap:var(--s1);
           padding:5px var(--s3); border-radius:var(--r-pill);
           background:var(--sky-300); color:var(--slate);
           font-family:var(--font-mono); font-size:13px; font-weight:var(--fw-medium); }
.fo-chip--stack  { background:var(--surface); border:1px solid var(--line); color:var(--muted-strong); }
.fo-chip--status { background:var(--sky-400); color:var(--slate); }
.fo-chip--new    { background:var(--amber-tint); color:var(--amber); }
.fo-chip__icon   { width:16px; height:16px; }
```

### 4.8 Icon card

The workhorse — nav panels, "who it's for" tiles, differentiator tiles.

```css
.fo-icon-card {
  display:flex; align-items:flex-start; gap:var(--s3);
  padding:var(--s4); border-radius:var(--r-card);
  background:var(--surface); border:1px solid var(--line);
  text-decoration:none; color:var(--ink);
  transition: transform var(--dur-hover) var(--ease),
              border-color var(--dur-hover) var(--ease),
              box-shadow var(--dur-hover) var(--ease);
}
.fo-icon-card:hover, .fo-icon-card:focus-within {
  transform: translateY(-3px); border-color:var(--azure); box-shadow:var(--shadow-card);
}
.fo-icon-card:focus-visible { outline:2px solid var(--azure); outline-offset:2px; }
.fo-icon-card__icon  { flex:0 0 auto; width:36px; height:36px; color:var(--azure); }
.fo-icon-card__body  { display:flex; flex-direction:column; gap:var(--s1); }
.fo-icon-card__title { font-size:var(--fs-title); font-weight:var(--fw-medium); }
.fo-icon-card__desc  { font-size:var(--fs-small); color:var(--muted); }
```

> **Departure from the reference.** Its icon cards hover with `scale(1.1)`, which on a grid makes cards visibly overlap their neighbours. We use a 3px lift plus a border colour change — same affordance, no collision.

### 4.9 Blueprint card

Used by the library grid and the blueprints carousel. Whole card is one click target via a stretched pseudo-element.

```html
<article class="fo-blueprint-card">
  <div class="fo-blueprint-card__head">
    <span class="fo-chip fo-chip--stack">Payments</span>
    <span class="fo-blueprint-card__meta">v7 · updated 2d ago</span>
  </div>
  <h3 class="fo-title">
    <a class="fo-blueprint-card__link" href="/library/razorpay-checkout">Razorpay checkout</a>
  </h3>
  <p class="fo-small fo-muted">Card and UPI, webhook confirmation, retry-safe.</p>
  <div class="fo-blueprint-card__rate">
    <span class="fo-mono">94%</span> worked · <span class="fo-mono">61</span> projects
  </div>
  <div class="fo-blueprint-card__bar"><span style="--pct:94%"></span></div>
</article>
```

```css
.fo-blueprint-card { position:relative; display:flex; flex-direction:column; gap:var(--s2);
                     padding:var(--s4); border-radius:var(--r-card);
                     background:var(--surface); border:1px solid var(--line);
                     transition: transform var(--dur-hover) var(--ease),
                                 border-color var(--dur-hover) var(--ease); }
.fo-blueprint-card:hover { transform:translateY(-3px); border-color:var(--azure); }
.fo-blueprint-card:focus-within { outline:2px solid var(--azure); outline-offset:3px; }
.fo-blueprint-card__head { display:flex; align-items:center; justify-content:space-between; gap:var(--s2); }
.fo-blueprint-card__meta { font-family:var(--font-mono); font-size:12px; color:var(--muted); }
.fo-blueprint-card__link { color:inherit; text-decoration:none; }
.fo-blueprint-card__link::after { content:""; position:absolute; inset:0; }   /* stretched hit area */
.fo-blueprint-card__rate { font-size:var(--fs-small); color:var(--muted-strong); }
.fo-blueprint-card__rate .fo-mono { color:var(--slate); font-weight:var(--fw-medium); }
.fo-blueprint-card__bar { height:4px; border-radius:2px; background:var(--line); overflow:hidden; }
.fo-blueprint-card__bar span { display:block; height:100%; width:var(--pct); background:var(--azure); }
```

### 4.10 Stat counter

```html
<div class="fo-stat">
  <span class="fo-stat__num" data-count-to="12400">0</span>
  <p class="fo-stat__label">files run in real projects</p>
</div>
```

```css
.fo-stat__num   { font-family:var(--font-mono); font-size:var(--fs-display-m);
                  font-weight:var(--fw-medium); letter-spacing:-1px; color:var(--azure);
                  font-variant-numeric:tabular-nums; }
.fo-stat__label { font-size:var(--fs-small); color:var(--muted); margin-top:var(--s1); max-width:22ch; }
```

```js
// Counts up once, on scroll into view. Respects reduced-motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const statIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target, to = +el.dataset.countTo, dur = 1600;
    statIO.unobserve(el);
    if (reduce) { el.textContent = to.toLocaleString(); continue; }
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}, { threshold: 0.5 });
document.querySelectorAll('[data-count-to]').forEach(el => statIO.observe(el));
```

---

## 5. Motion system

Deliberately narrow: **one entrance, one hover, one header transition.** Reuse them rather than inventing per-section effects.

### 5.1 The three primitives

| Primitive | Spec | Applied to |
|---|---|---|
| **Entrance** | `fadeInUp` — `opacity 0→1`, `translateY(20px)→0`, 600ms, on scroll into view | Section heads, cards, media |
| **Hover lift** | `translateY(-3px)` + border colour, 250ms | Cards, tiles, blueprint cards |
| **Header shift** | `all .4s` | The sticky bar's three states |

Stagger children with a **120ms step**, max four steps.

```css
@keyframes fo-fade-in-up {
  from { opacity:0; transform:translate3d(0,var(--reveal-shift),0); }
  to   { opacity:1; transform:none; }
}
.fo-reveal { opacity:0; }
.fo-reveal.is-visible { animation: fo-fade-in-up var(--dur-reveal) var(--ease) both; }
.fo-reveal[data-delay="1"].is-visible { animation-delay: calc(var(--stagger) * 1); }
.fo-reveal[data-delay="2"].is-visible { animation-delay: calc(var(--stagger) * 2); }
.fo-reveal[data-delay="3"].is-visible { animation-delay: calc(var(--stagger) * 3); }
.fo-reveal[data-delay="4"].is-visible { animation-delay: calc(var(--stagger) * 4); }

.fo-lift { transition: transform var(--dur-hover) var(--ease); }
.fo-lift:hover, .fo-lift:focus-visible { transform: translateY(-3px); }
```

```js
const revealIO = new IntersectionObserver((es) => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); revealIO.unobserve(e.target); } });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.fo-reveal').forEach(el => revealIO.observe(el));
```

### 5.2 The one scripted moment

The hero file panel auto-scrolls its own content once, slowly, on load — so a visitor sees it is a long, real file rather than a static screenshot. **This is the only autoplaying motion on the page.**

```css
.fo-file-panel--hero .fo-file-panel__body { max-height:340px; overflow:hidden; }
.fo-file-panel--hero.is-playing .fo-file-panel__body {
  animation: fo-file-scroll 14s linear 1.2s both;
}
@keyframes fo-file-scroll { from { transform:translateY(0); } to { transform:translateY(-45%); } }
```

Add `.is-playing` on load. Remove it on hover so a reader can stop it. Under reduced motion it never runs and the panel simply shows the top of the file.

### 5.3 Reduced motion — required

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
  .fo-reveal { opacity:1; animation:none; }
  .fo-lift:hover { transform:none; }
  .fo-file-panel--hero.is-playing .fo-file-panel__body { animation:none; }
}
```

Carousel autoplay is also disabled when reduced motion is requested.

### 5.4 Sticky header — three states

| Scroll | State | Behaviour |
|---|---|---|
| `0 – 60px` | **Transparent** | `position:absolute`, no background — the dark hero shows through, logo and links are white |
| `> 60px` | **Solid** | `position:fixed`, `--sky-300` background, ink text, vertical padding collapses |
| `> 500px`, scrolling **down** | **Hidden** | `transform:translateY(-110%)` |
| scrolling **up**, any position | **Solid** | slides back in |

```css
.fo-header { position:absolute; inset-inline:0; top:0; z-index:var(--z-header);
             background:transparent; padding-block:var(--s3); color:var(--surface);
             transition: background-color var(--dur-header) var(--ease),
                         padding var(--dur-header) var(--ease),
                         transform var(--dur-header) var(--ease),
                         color var(--dur-header) var(--ease); }
.fo-header.is-stuck  { position:fixed; background:var(--sky-300); color:var(--ink);
                       padding-block:var(--s2); box-shadow:0 1px 0 var(--line); }
.fo-header.is-hidden { transform: translateY(-110%); }
```

```js
let last = 0;
const header = document.querySelector('.fo-header');
addEventListener('scroll', () => {
  const y = scrollY;
  header.classList.toggle('is-stuck',  y > 60);
  header.classList.toggle('is-hidden', y > 500 && y > last);
  last = y;
}, { passive: true });
```

### 5.5 Carousel presets

Two configurations cover both carousels. Swiper-compatible.

```js
export const CAROUSELS = {
  // Outcome ticker in the trust bar — reads as motion, not as slides
  ticker: { slidesPerView:3.4, spaceBetween:24, speed:600, loop:true,
            autoplay:{ delay:3200, pauseOnMouseEnter:true, disableOnInteraction:true },
            breakpoints:{ 768:{slidesPerView:2.2}, 0:{slidesPerView:1.1} } },

  // Blueprint deck
  deck:   { slidesPerView:3, spaceBetween:24, speed:500, loop:true,
            autoplay:{ delay:4500, pauseOnMouseEnter:true, disableOnInteraction:true },
            breakpoints:{ 768:{slidesPerView:2}, 0:{slidesPerView:1} } },
};
```

```css
.fo-carousel__arrow { width:46px; height:46px; display:grid; place-items:center;
                      border-radius:50%; background:var(--surface); border:1px solid var(--line);
                      color:var(--azure); cursor:pointer; }
.fo-carousel__arrow:hover { border-color:var(--azure); }
.fo-carousel__arrow:focus-visible { outline:2px solid var(--azure); outline-offset:2px; }
.fo-carousel__dots { display:none; gap:var(--s2); justify-content:center; }
.fo-carousel__dots button { width:8px; height:8px; border-radius:50%; border:0;
                            background:var(--line); cursor:pointer; }
.fo-carousel__dots button[aria-current="true"] { background:var(--azure); width:22px; border-radius:4px; }

@media (max-width:767px) {
  .fo-carousel__arrow { display:none; }
  .fo-carousel__dots  { display:flex; }
}
```

> **Never render a single-slide carousel.** If a deck has one item, render it statically — no track, no arrows, no autoplay.

---

## 6. Accessibility baseline

Non-negotiable.

| # | Requirement |
|---|---|
| 1 | Modal sets `aria-modal="true"`, closes on **Esc** and on scrim click, traps focus, and returns focus to the trigger |
| 2 | Logo link has an accessible name — `aria-label="FeatureOS — home"` |
| 3 | Decorative icons `aria-hidden="true"`; meaningful images get real alt text |
| 4 | The stack switcher uses `role="tablist" / "tab" / "tabpanel"`, `aria-selected`, and Left/Right arrow-key navigation |
| 5 | All motion behind `prefers-reduced-motion` (§5.3) |
| 6 | Visible `:focus-visible` on every interactive element — 2px `--azure`, 3px offset |
| 7 | Carousels expose a pause control; dots replace arrows on mobile |
| 8 | Colour contrast — `--azure` on white is **4.6:1**, safe for body text. `--amber` on white is 4.7:1. `--amber-fill` is **fill only**, never text on white |
| 9 | Skip link to `#main`, visible on focus |
| 10 | One `<h1>` per page; heading levels never skip |
| 11 | The file panel is `role="img"` with an `aria-label` describing it — it is decorative code, not readable content |
| 12 | The accordion FAQ uses `<button aria-expanded>` + `aria-controls`, not `<details>` styled ad hoc |
| 13 | Every percentage bar has a text equivalent beside it, never colour alone |
| 14 | Autoplaying file-scroll pauses on hover and on focus within the panel |

> **On azure vs the reference's action colour.** The reference's green fails contrast on white (2.1:1) and its own spec has to forbid using it for text. `--azure` at 4.6:1 does not have that problem, so it can be used for links, small labels and eyebrows as well as fills. That is a deliberate improvement, not a stylistic difference.

---

## 7. Page blueprint — section by section

Fifteen sections. The arc: **promise → proof → pain → product → persona → compatibility → evidence → economics → trust → close.** Proof lands *before* the product; the economic argument is held until after qualification.

---

### 1 · Header & navigation

**Role:** persistent wayfinding plus the conversion pair. Three scroll states (§5.4).

```
DESKTOP (≥1025px) — transparent over the dark hero
+----------------------------------------------------------------------+
|  ◈ FeatureOS   Library   Product ▾   Docs   Pricing    Log in  [Start |
|                                                                free >]|
+----------------------------------------------------------------------+

Product ▾ panel (hover / focus, 640px wide, drops 10px below the bar)
+--------------------------------+---------------------------------+
| ▸ The Library                   | ▸ The File                      |
|   200 ready feature blueprints  |   What FeatureOS actually       |
|                                 |   hands you                     |
| ▸ The Studio                    | ▸ Stack support                 |
|   Edit before any code exists   |   Every mapping we ship         |
+--------------------------------+---------------------------------+
|  [file icon]  See a real example file  →                          |
+--------------------------------------------------------------------+

MOBILE (≤767px)
+------------------------------+
| ◈ FeatureOS            [≡]   |
+------------------------------+
  drawer, slides from right:
  Library
  Product          (accordion)
  Docs
  Pricing
  ────────────────
  Log in
  [ Start free  > ]
```

**Content**

| Slot | Text | Link |
|---|---|---|
| Logo accessible name | `FeatureOS — home` | `/` |
| Nav 1 | `Library` | `/library` |
| Nav 2 | `Product` | *(panel trigger)* |
| Nav 3 | `Docs` | `/docs` |
| Nav 4 | `Pricing` | `/pricing` |
| Panel item 1 | `The Library` / `200 ready feature blueprints` | `/library` |
| Panel item 2 | `The Studio` / `Edit before any code exists` | `/studio` |
| Panel item 3 | `The File` / `What FeatureOS actually hands you` | `/anatomy` |
| Panel item 4 | `Stack support` / `Every mapping we ship` | `/docs/stacks` |
| Panel promo | `See a real example file` | `/example` |
| Utility 1 | `Log in` | `/login` |
| Utility 2 (primary) | `Start free` | `/signup` |
| Mobile menu button label | `Open menu` / `Close menu` | — |

**Behaviour**

- One nav, one markup tree, responsive. Do **not** ship a duplicate hidden mobile menu.
- Panel opens on hover **and** on focus; closes on Esc, on blur out, and on outside click.
- Drawer traps focus and returns it to the menu button on close.
- Panel is a single `<div role="group">`, not a menu role — these are links, not menu commands.

---

### 2 · Hero

**Role:** the promise, the dual CTA, and the product itself — the file — visible immediately.

```
DESKTOP (≥1025px) — full-bleed --slate, faint 32px grid fading right
+----------------------------------------------------------------------+
|                                                                       |
|  [ chip: Works with Claude Code, Cursor & any coding AI ]             |
|                                                                       |
|  Stop explaining your                    +----------------------+    |
|  project to AI.                          | ● ● ●  AI_Implement… |    |
|  (58/64, max 15ch, two-tone)             +----------------------+    |
|                                          | ## 0. How to use     |    |
|  Design the feature once, on screen.     | You are a coding     |    |
|  Download one file. Paste it into        | agent working inside |    |
|  Claude Code — it reads your project     | a project you have   |    |
|  and builds it.                          | not seen before.     |    |
|  (20/31, max 46ch)                       |                      |    |
|                                          | ## 1. Analyse the    |    |
|  [ Browse 200 blueprints > ]             |     project first    |    |
|  See an example file                     | → tell the user      |    |
|                                          |   what you found.    |    |
|  ✓ No signup to browse                   +----------------------+    |
|  ✓ Works with any stack                   ^ notch card, auto-scrolls |
|  ✓ We never see your code                   once on load             |
+----------------------------------------------------------------------+

MOBILE (≤767px) — copy first, panel below, full width
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow chip | `Works with Claude Code, Cursor & any coding AI` |
| H1 | `Stop explaining your project to AI.` |
| H1 accent span | `to AI.` |
| Subhead | `Design the feature once, on screen. Download one file. Paste it into Claude Code — it reads your project and builds it.` |
| CTA 1 (primary, raised) | `Browse 200 blueprints` |
| CTA 2 (ghost, opens file modal) | `See an example file` |
| Assurance 1 | `No signup to browse` |
| Assurance 2 | `Works with any stack` |
| Assurance 3 | `We never see your code` |
| File panel accessible label | `Preview of AI_Implementation.md — the file FeatureOS produces` |
| File modal title | `AI_Implementation.md — Razorpay checkout` |
| Modal close label | `Close` |

**Notes**

- The hero is the page's **only** `<h1>`.
- The file panel uses `.fo-notch-card` geometry via `.fo-file-panel--hero`. This is signature use #1 of 4.
- Background grid: `linear-gradient` 1px lines at 32px, `rgba(255,255,255,.05)`, masked with `radial-gradient(ellipse 70% 100% at 8% 0%, #000, transparent 70%)`. Pointer-events none.
- Header sits transparent over this band for the first 60px — the hero's top padding must account for `--header-h`.

---

### 3 · Trust bar

**Role:** immediate credibility, from outcome data rather than logos.

```
+----------------------------------------------------------------------+
|  TRUST ROW — white, centred, pad 56/24                                |
|      [shield]  12,400 files run in real projects · 94% built clean    |
+----------------------------------------------------------------------+
|  OUTCOME TICKER — right edge bleeds off, 3.4 per view, 3.2s step     |
|  +----------------+ +----------------+ +----------------+ +-----      |
|  | ✓ Worked       | | ✓ Worked       | | Needed fixes   | | ✓ Wo      |
|  | Razorpay       | | Login + OTP    | | Report builder | | Adm       |
|  | Next.js·Prisma | | Vite·Drizzle   | | NestJS·raw SQL | | Nux       |
|  | "6 files, 0    | | "Nothing to    | | "2 imports to  | | "Sc       |
|  |  manual fixes" | |  fix."         | |  correct."     | |  co       |
|  +----------------+ +----------------+ +----------------+ +-----      |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Trust H2 | `12,400 files run in real projects. 94% built clean.` |
| Trust H2 accent 1 | `12,400` |
| Trust H2 accent 2 | `94%` |
| Trust sub | `Every number on this page comes from someone answering "did it work?" after they ran it.` |
| Carousel region label | `Recent outcomes` |
| Card 1 | `Worked` · `Razorpay checkout` · `Next.js · Prisma` · `"Six files, zero manual fixes."` |
| Card 2 | `Worked` · `Login + OTP` · `Vite · Drizzle` · `"Nothing to fix. First run."` |
| Card 3 | `Needed fixes` · `Report builder` · `NestJS · raw SQL` · `"Two imports to correct, otherwise clean."` |
| Card 4 | `Worked` · `Admin table with filters` · `Nuxt · Prisma` · `"Matched our existing components."` |
| Card 5 | `Worked` · `File upload to S3` · `Express · Mongoose` · `"Handled the retry case I forgot."` |

**Notes**

- Card 3 says **needed fixes** on purpose. A ticker where everything is perfect reads as fabricated; one honest amber card makes the other four credible.
- Status pill uses `.fo-chip--status` for *Worked* and `.fo-chip--new` (amber) for *Needed fixes*. **Never red** — a partial success is not a failure.
- Pause button sits at the row's right edge, `aria-label="Pause outcome ticker"`.

---

### 4 · Before / After

**Role:** names the pain. The only place `--danger` appears.

```
+----------------------------------------------------------------------+
| --sky-200 wash                                                        |
|  03 · THE PROBLEM                                                     |
|  You type the same paragraph every single time.                       |
|  And it still forgets the webhook.                                    |
|                                                                       |
|  +--------------------------------+ +-------------------------------+ |
|  | TYPING IT IN CHAT              | | A FEATUREOS FILE              | |
|  | (danger-tint bg, 14px radius)  | | (sky-400 bg, notch bottom-R)  | |
|  |                                | |                               | |
|  | ✕ You describe what you        | | ✓ Every screen, field and     | |
|  |   remember — the happy path    | |   endpoint, filled in         | |
|  | ✕ Validation? Usually skipped  | | ✓ Validation for every field  | |
|  | ✕ Security? Next sprint        | | ✓ Security rules, per endpoint| |
|  | ✕ Edge cases? After it ships   | | ✓ Edge cases, written down    | |
|  | ✕ It touches your auth file    | | ✓ A do-not-touch list         | |
|  | ✕ "Done" means the AI said so  | | ✓ Checks that prove it worked | |
|  |                                | |                               | |
|  | ~40 words you retype every     | | 300+ lines. Once.             | |
|  | single time                    | |                               | |
|  +--------------------------------+ +-------------------------------+ |
|                                                                       |
|             [ See what's in a file  > ]                               |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow | `03 · The problem` |
| H2 | `You type the same paragraph every single time.` |
| H2 accent | `every single time.` |
| Lead | `And it still forgets the webhook, the retry, and the edge case you only think of after it ships.` |
| Left column head | `Typing it in chat` |
| Left 1 | `You describe what you remember — the happy path` |
| Left 2 | `Validation? Usually skipped` |
| Left 3 | `Security? Next sprint` |
| Left 4 | `Edge cases? After it ships` |
| Left 5 | `It quietly rewrites your auth file` |
| Left 6 | `"Done" means the AI said so` |
| Left footer | `~40 words you retype every single time` |
| Right column head | `A FeatureOS file` |
| Right 1 | `Every screen, field and endpoint, filled in` |
| Right 2 | `Validation for every field` |
| Right 3 | `Security rules, per endpoint` |
| Right 4 | `Edge cases, written down` |
| Right 5 | `A do-not-touch list it must obey` |
| Right 6 | `Checks that prove it actually worked` |
| Right footer | `300+ lines. Written once.` |
| CTA | `See what's in a file` |

**Notes**

- Right column is `.fo-notch-card` — signature use #2 of 4.
- Left column is a plain 14px-radius card. The asymmetry is the point: the good option is the one with the brand shape.
- On mobile the **right column comes first**. Lead with the answer, not the problem.

---

### 5 · Manifesto

**Role:** one-line transition into the product. Short by design — a breath between pain and features.

```
+----------------------------------------------------------------------+
| white, centred, pad 96/0                                              |
|                                                                       |
|        Design it once.  Run it anywhere.  Improve it forever.         |
|                    (44/52, two-tone, max 20ch per line)               |
|                                                                       |
|     FeatureOS is not a code generator and not a prompt library.       |
|     It is a spec compiler: you describe a feature once, and it        |
|     compiles into one file any coding AI can execute in any project.  |
|                          (20/31, max 62ch)                            |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| H2 | `Design it once. Run it anywhere. Improve it forever.` |
| H2 accent | `Run it anywhere.` |
| Lead | `FeatureOS is not a code generator and not a prompt library. It is a spec compiler: you describe a feature once, and it compiles into one file any coding AI can execute in any project.` |

---

### 6 · Pillar 1 — The Library

**Role:** first product pillar. Split layout, media right.

```
+----------------------------------------------------------------------+
| white                                                                 |
|  +--------------------------------+ +-------------------------------+ |
|  | 05 · PILLAR ONE                | |  [ blueprint card grid,       | |
|  | Somebody already built it.     | |    3 cards, staggered reveal ]| |
|  |                                | |                               | |
|  | 200 feature blueprints, each   | |  Razorpay checkout      94%  | |
|  | one already run in real        | |  ███████████████████░  61    | |
|  | projects. Fork one, change     | |                               | |
|  | what you need, export.         | |  Login + OTP            97%  | |
|  |                                | |  ████████████████████  340   | |
|  | [chip] Auth   [chip] Payments  | |                               | |
|  | [chip] Dashboards [chip] CRUD  | |  Admin table            92%  | |
|  | [chip] Uploads  [chip] +19     | |  ██████████████████░░  128   | |
|  |                                | |                               | |
|  | [ Open the library  > ]        | |                               | |
|  +--------------------------------+ +-------------------------------+ |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow | `05 · Pillar one` |
| H2 | `Somebody already built it.` |
| Lead | `200 feature blueprints, each one already run in real projects. Fork one, change what you need, export. You are never starting from a blank prompt.` |
| Chips | `Auth` · `Payments` · `Dashboards` · `CRUD` · `Uploads` · `Notifications` · `+19 more` |
| Ranking note | `Ranked by whether the generated code actually built and passed tests — not by downloads.` |
| CTA | `Open the library` |
| Card 1 | `Razorpay checkout` · `94% worked` · `61 projects` |
| Card 2 | `Login + OTP` · `97% worked` · `340 projects` |
| Card 3 | `Admin table with filters` · `92% worked` · `128 projects` |

---

### 7 · Pillar 2 — The Studio

**Role:** second pillar. Split layout **reversed**, media left. This alternation is what produces the page's zig-zag.

```
+----------------------------------------------------------------------+
| --sky-100 wash                                                        |
|  +-------------------------------+ +--------------------------------+ |
|  | [ studio wireframe, notch card]| | 06 · PILLAR TWO               | |
|  |                                | | Fix it before it exists.      | |
|  | ┌────┬──────────────┬────────┐ | |                               | |
|  | │tree│   canvas     │ props  │ | | A live prototype in the       | |
|  | │    │ ┌──────────┐ │ label  │ | | browser. Change colours, add  | |
|  | │Page│ │ Card no. │ │ variant│ | | sections, edit database       | |
|  | │ Sum│ │ Expiry   │ │ size   │ | | fields — or just type what    | |
|  | │▸Pay│ │ ──────── │ │        │ | | you want.                     | |
|  | │ Btn│ │ [Pay now]│ │ theme  │ | |                               | |
|  | └────┴──────────────┴────────┘ | | No code exists yet, so every  | |
|  | ┌────────────────────────────┐ | | change is instant and costs   | |
|  | │ "add UPI above the card    │ | | almost nothing.               | |
|  | │  fields"        → 9 lines  │ | |                               | |
|  | └────────────────────────────┘ | | [ Try the studio  > ]         | |
|  +-------------------------------+ +--------------------------------+ |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow | `06 · Pillar two` |
| H2 | `Fix it before it exists.` |
| H2 accent | `before it exists.` |
| Lead | `A live prototype in the browser. Change colours, add sections, edit database fields — or just type what you want. No code exists yet, so every change is instant and costs almost nothing.` |
| Benefit 1 | `Click any element to edit it` |
| Benefit 2 | `A Data & Logic tab for tables, endpoints and rules` |
| Benefit 3 | `Plain-language editing: "add UPI above the card fields"` |
| Benefit 4 | `Full version history — restore anything, lose nothing` |
| CTA | `Try the studio` |
| Chat example input | `add UPI above the card fields` |
| Chat example output | `applied · 9 lines changed · undo` |

**Notes**

- Studio wireframe is `.fo-notch-card` — signature use #3 of 4.
- Do not use a real screenshot at launch. A clean wireframe reads better at this size and does not go stale.

---

### 8 · Pillar 3 — The File

**Role:** third pillar, on a **dark band**. The most important section on the page — it shows the thing a chat window cannot do.

```
+----------------------------------------------------------------------+
| --slate, full-bleed                                                   |
|  07 · PILLAR THREE                                                    |
|  The first thing the file says is: don't write any code yet.          |
|  (44/52, centred, max 22ch — accent on "don't write any code yet.")   |
|                                                                       |
|  +------------------------------------------------------------------+ |
|  | ● ● ●   AI_Implementation.md                                     | |
|  +------------------------------------------------------------------+ |
|  | ## 1. Analyse the project first                                  | |
|  |                                                                  | |
|  | | Find out            | Where to look                       |   | |
|  | | Framework           | package.json                        |   | |
|  | | Database and ORM    | schema.prisma, drizzle.config, …    |   | |
|  | | Existing components | components/ui, src/components       |   | |
|  | | Auth                | next-auth, Clerk, a custom helper   |   | |
|  |                                                                  | |
|  | Then stop and tell the user what you found.                      | |
|  +------------------------------------------------------------------+ |
|                                                                       |
|  Most AI failures are not wrong code. They are correct code in the    |
|  wrong place. So the file makes the AI look, and say what it saw,     |
|  before it touches anything.                                          |
|                                                                       |
|                    [ Read a full example  > ]  (light)                |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow | `07 · Pillar three` |
| H2 | `The first thing the file says is: don't write any code yet.` |
| H2 accent | `don't write any code yet.` |
| File panel content | *(as drawn — real markdown, real table, never paraphrased)* |
| Body | `Most AI failures are not wrong code. They are correct code in the wrong place. So the file makes the AI look, and say what it saw, before it touches anything.` |
| CTA | `Read a full example` |

**Notes**

- The markdown must be **verbatim from a real generated file**. If it is invented for the page it will read as invented.
- Section headings inside the panel highlight in lightened azure; the "then stop and tell the user" line in lightened amber.

---

### 9 · Who it's for

**Role:** persona qualification. Four tiles, `.fo-icon-card`.

```
+----------------------------------------------------------------------+
| white                                                                 |
|  08 · WHO IT'S FOR                                                    |
|  Built for anyone who ships features with AI.                         |
|                                                                       |
|  +-------------+ +-------------+ +-------------+ +-------------+      |
|  | [icon]      | | [icon]      | | [icon]      | | [icon]      |      |
|  | Solo        | | Product     | | Agencies    | | Platform    |      |
|  | developers  | | teams       | |             | | teams       |      |
|  |             | |             | |             | |             |      |
|  | Stop re-    | | Designer,   | | Ship the    | | Every squad |      |
|  | explaining  | | PM and eng  | | same        | | ships in    |      |
|  | your project| | edit the    | | feature to  | | the same    |      |
|  | every time. | | same thing. | | ten clients.| | shape.      |      |
|  +-------------+ +-------------+ +-------------+ +-------------+      |
|                                                                       |
|                     [ Start free  > ]                                 |
+----------------------------------------------------------------------+
```

**Content**

| Tile | Title | Body |
|---|---|---|
| 1 | `Solo developers` | `Stop re-explaining your project on every feature. Start from something that already worked for 60 other people.` |
| 2 | `Product teams` | `Designer, PM and engineer look at the same living prototype and edit the same object. The prototype is the handoff document.` |
| 3 | `Agencies` | `Build a feature once, ship it to ten clients — each in their own stack, without rewriting the spec.` |
| 4 | `Platform teams` | `Publish approved internal blueprints so every squad builds auth, uploads and audit logs the same way.` |

| Slot | Text |
|---|---|
| Eyebrow | `08 · Who it's for` |
| H2 | `Built for anyone who ships features with AI.` |
| CTA | `Start free` |

---

### 10 · Your stack

**Role:** removes the biggest objection — "does it work with what I use?" A six-tab switcher.

```
+----------------------------------------------------------------------+
| --sky-200 wash                                                        |
|  09 · COMPATIBILITY                                                   |
|  One file. Any stack.                                                 |
|  The file never says "Prisma". It says what to build, then how to     |
|  build it in whatever you already use.                                |
|                                                                       |
|  [ Next.js ] [ Vite ] [ Nuxt ] [ Express ] [ NestJS ] [ Something else]|
|   ^ active tab: azure underline, ink text                             |
|                                                                       |
|  +------------------------------------------------------------------+ |
|  | Add a Payment table with these fields:                           | |
|  | id · orderId · amount · status · createdAt                       | |
|  | ---------------------------------------------------------------- | |
|  |  If this project uses  |  Do this                                | |
|  |  Prisma                |  schema.prisma → prisma migrate dev     | |
|  |  Drizzle               |  schema file → drizzle-kit generate     | |
|  |  TypeORM               |  entity class → generate a migration    | |
|  |  Mongoose              |  schema + model file                    | |
|  |  Raw SQL               |  migration in the existing folder       | |
|  +------------------------------------------------------------------+ |
|                                                                       |
|  Prisma · Drizzle · TypeORM · Mongoose · raw SQL · Tailwind · CSS     |
|  Modules · styled-components · Zod · Yup · Joi · npm · pnpm · yarn·bun|
|                                                                       |
|  Something not listed? It still works — the file tells your AI to     |
|  follow whatever your project already does.     See all mappings →    |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow | `09 · Compatibility` |
| H2 | `One file. Any stack.` |
| H2 accent | `Any stack.` |
| Lead | `The file never says "Prisma". It says what to build, then how to build it in whatever you already use.` |
| Tabs | `Next.js` · `Vite` · `Nuxt` · `Express` · `NestJS` · `Something else` |
| Panel head | `Add a Payment table with these fields:` |
| Panel fields | `id · orderId · amount · status · createdAt` |
| Mapping rows | `Prisma → schema.prisma, then prisma migrate dev` · `Drizzle → schema file, then drizzle-kit generate` · `TypeORM → entity class, then generate a migration` · `Mongoose → schema and model file` · `Raw SQL → a migration in the existing folder` |
| Support strip | `Prisma · Drizzle · TypeORM · Mongoose · raw SQL · Tailwind · CSS Modules · styled-components · Zod · Yup · Joi · npm · pnpm · yarn · bun` |
| Fallback note | `Something not listed? It still works — the file tells your AI to follow whatever your project already does.` |
| CTA | `See all mappings` |

**Notes**

- **Text, not logos.** A logo wall reads as marketing; a mono text list reads as a spec — and it never goes stale when a framework rebrands.
- The `Something else` tab is not a joke tab. It shows the fallback instruction verbatim. That honesty is the point of the section.
- Tabs are real tabs (§6 #4): arrow-key navigable, `aria-selected`, one tabpanel visible.

---

### 11 · Blueprints

**Role:** evidence. Named, real, with honest numbers.

```
+----------------------------------------------------------------------+
| --sand wash                                                           |
|  10 · EVIDENCE                                                        |
|  Real features. Real numbers.                                         |
|                                                                       |
|  +-----------------+ +-----------------+ +-----------------+          |
|  | Payments   v7   | | Auth      v12   | | Admin      v4   |          |
|  | Razorpay        | | Login + OTP     | | Table with      |          |
|  | checkout        | |                 | | filters         |          |
|  | Card & UPI,     | | Email, phone    | | Server-side     |          |
|  | webhook confirm | | and magic link  | | sort and page   |          |
|  | 94% · 61 proj   | | 97% · 340 proj  | | 92% · 128 proj  |          |
|  | ███████████░    | | ████████████    | | ██████████░░    |          |
|  +-----------------+ +-----------------+ +-----------------+          |
|                                    < >   (deck, 3 per view)           |
|                                                                       |
|  Every percentage is people answering "did it work?" after they ran   |
|  it. Not downloads. Not stars.                                        |
|                                                                       |
|                  [ Browse all 200  > ]                                |
+----------------------------------------------------------------------+
```

**Content**

| # | Tag | Title | Description | Rate | Projects | Version |
|---|---|---|---|---|---|---|
| 1 | `Payments` | `Razorpay checkout` | `Card and UPI, webhook confirmation, retry-safe.` | 94% | 61 | v7 |
| 2 | `Auth` | `Login + OTP` | `Email, phone and magic link, with rate limiting.` | 97% | 340 | v12 |
| 3 | `Admin` | `Admin table with filters` | `Server-side sort, filter and pagination.` | 92% | 128 | v4 |
| 4 | `Uploads` | `File upload to S3` | `Presigned URLs, progress, virus-scan hook.` | 90% | 96 | v5 |
| 5 | `Billing` | `Stripe subscriptions` | `Plans, trials, webhooks, and the cancel flow.` | 93% | 214 | v9 |
| 6 | `Comms` | `Notification centre` | `In-app, email and digest, with read state.` | 89% | 74 | v3 |

| Slot | Text |
|---|---|
| Eyebrow | `10 · Evidence` |
| H2 | `Real features. Real numbers.` |
| Honesty note | `Every percentage is people answering "did it work?" after they ran it. Not downloads. Not stars.` |
| CTA | `Browse all 200` |

**Notes**

- No rate is 100%, and one is under 90%. Rounded, real-looking numbers are what make the section believable.
- The honesty note is load-bearing — without it these are just numbers. Do not cut it for space.

---

### 12 · Economics

**Role:** the money argument, held back until now.

```
+----------------------------------------------------------------------+
| white                                                                 |
|  11 · ECONOMICS                                                       |
|  What one feature costs.                                              |
|                                                                       |
|  +--------------------------------+ +-------------------------------+ |
|  | notch card, sky-200            | | Where it goes                 | |
|  |                                | |                               | |
|  |            $0.27               | | Understand the doc     $0.04  | |
|  |         (88/92, mono)          | | Thirty edits           $0.22  | |
|  |                                | | Generate the file      $0.01  | |
|  |  in AI, for one brand-new      | | ───────────────────────────── | |
|  |  feature, start to finish      | | Reused from library    $0.04  | |
|  |                                | |                               | |
|  |  A feature reused from the     | | Reading your codebase   —     | |
|  |  library: about $0.04          | | your AI does that, on your    | |
|  +--------------------------------+ | own bill                      | |
|                                     +-------------------------------+ |
|                                                                       |
|  Ten features a month is about $2.70. That is why the paid plan is    |
|  $29 and the free tier can exist.                                     |
|                                                                       |
|                     [ See pricing  > ]                                |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow | `11 · Economics` |
| H2 | `What one feature costs.` |
| Figure | `$0.27` |
| Figure caption | `in AI, for one brand-new feature, start to finish` |
| Figure sub | `A feature reused from the library: about $0.04` |
| Breakdown 1 | `Understand the document` — `$0.04` |
| Breakdown 2 | `Thirty edits in the studio` — `$0.22` |
| Breakdown 3 | `Generate the file` — `$0.01` |
| Breakdown 4 | `Reused from the library` — `$0.04` |
| Breakdown 5 (amber) | `Reading your codebase` — `—` · `your AI does that, on your own bill` |
| Closing line | `Ten features a month is about $2.70. That is why the paid plan is $29 and the free tier can exist.` |
| Footnote | `Estimates from published model prices. Your own AI's cost of running the file is separate and depends on your plan.` |
| CTA | `See pricing` |

**Notes**

- The figure card is `.fo-notch-card--sky` — signature use #4 of 4. That is the last one; do not add a fifth.
- `$0.27` is the only use of `--fs-display-xl` on the page. It should be the largest thing a visitor ever sees here.
- The amber row is the only amber in this section, and it is the honest one: we are telling them a cost we do not carry. That candour is why the rest of the numbers get believed.
- The footnote is required, not optional.

---

### 13 · Never reads your code

**Role:** removes the last objection. Dark band.

```
+----------------------------------------------------------------------+
| --slate, full-bleed                                                   |
|  12 · PRIVACY                                                         |
|  We never see your code.                                              |
|                                                                       |
|  No scanner. No GitHub integration. No repository access. No token     |
|  to grant. There is nothing to connect.                               |
|                                                                       |
|  +---------------------------+  ╎  +---------------------------+      |
|  | FeatureOS                 |  ╎  | Your machine              |      |
|  | library · studio · file   |  ╎  | your AI · your repository |      |
|  | (azure-tinted panel)      |  ╎  | (amber-tinted panel)      |      |
|  +---------------------------+  ╎  +---------------------------+      |
|              one .md file  ─────────────→                             |
|                                ╎                                      |
|                        dashed divider                                 |
|                                                                       |
|  You download a text file. Everything after that happens on your      |
|  machine, with your AI, under your account.                           |
|                                                                       |
|                 [ Read the privacy note  > ]  (light)                 |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Eyebrow | `12 · Privacy` |
| H2 | `We never see your code.` |
| Lead | `No scanner. No GitHub integration. No repository access. No token to grant. There is nothing to connect.` |
| Left panel | `FeatureOS` / `library · studio · file` |
| Divider label | `one .md file` |
| Right panel | `Your machine` / `your AI · your repository` |
| Body | `You download a text file. Everything after that happens on your machine, with your AI, under your account.` |
| CTA | `Read the privacy note` |

**Notes**

- This diagram is the payoff for the amber rule established in §1.1. By this point in the page a visitor has seen amber four times and has learned, without being told, that amber means *not us*. The diagram then only has to confirm it.
- Draw it as inline SVG, `currentColor` for the divider, `role="img"` with an `aria-label` restating the sentence above it.

---

### 14 · Credibility

**Role:** counters and reassurance before the close.

```
+----------------------------------------------------------------------+
| --sand wash                                                           |
|  +---------+ +---------+ +---------+ +---------+                      |
|  | 200     | | 12,400  | | 94%     | | 5       |                      |
|  | ready   | | files   | | built   | | stacks  |                      |
|  | features| | run     | | clean   | | mapped  |                      |
|  +---------+ +---------+ +---------+ +---------+                      |
|                                                                       |
|  +--------------------------------------------------------------+     |
|  | "It is the do-not-touch list that sold me. I have had         |     |
|  |  agents helpfully rewrite my auth middleware twice."          |     |
|  |                                                               |     |
|  |  — Placeholder until a real, attributed quote exists          |     |
|  +--------------------------------------------------------------+     |
|                                                                       |
|            [ Start free  > ]      Read an example file first          |
+----------------------------------------------------------------------+
```

**Content**

| Slot | Text |
|---|---|
| Stat 1 | `200` · `ready-made features` |
| Stat 2 | `12,400` · `files run in real projects` |
| Stat 3 | `94%` · `built clean on the first run` |
| Stat 4 | `5` · `framework families mapped` |
| Final H2 | `See a real one before you sign up.` |
| CTA 1 (primary raised) | `Start free` |
| CTA 2 (ghost) | `Read an example file first` |

**Notes**

- **Do not ship a fabricated testimonial.** Either use a real attributed quote or leave the quote block out entirely until you have one. A made-up quote is the fastest way to lose a developer audience.
- No email capture here. The example file converts better than a form.
- Stat 4 says `5` deliberately — a small honest number reads as more credible than an inflated one.

---

### 15 · Footer

**Role:** sitemap, legal, and the last CTA.

```
+----------------------------------------------------------------------+
| --ink, reversed logo                                                  |
|                                                                       |
|  ◈ FeatureOS          Product      Library     Resources    Company   |
|  Design a feature      Studio      Auth        Docs         About     |
|  once. Run it          The File    Payments    Example file Blog      |
|  anywhere.             Pricing     Dashboards  Changelog    Careers   |
|                        Stacks      CRUD        Status       Contact   |
|  [ Start free  > ]                 Uploads                            |
|                                    Browse all                         |
|  ──────────────────────────────────────────────────────────────────   |
|  © 2026 FeatureOS      Privacy · Terms · Security                     |
|  FeatureOS never reads or connects to your code.        [X] [GH] [in] |
+----------------------------------------------------------------------+
```

**Content**

| Column | Items |
|---|---|
| Brand | `Design a feature once. Run it anywhere.` + `Start free` CTA |
| Product | `The Studio` · `The File` · `Pricing` · `Supported stacks` |
| Library | `Auth` · `Payments` · `Dashboards` · `CRUD` · `Uploads` · `Browse all 200` |
| Resources | `Docs` · `Example file` · `Changelog` · `Status` |
| Company | `About` · `Blog` · `Careers` · `Contact` |
| Legal row | `© 2026 FeatureOS` · `Privacy` · `Terms` · `Security` |
| Standing line | `FeatureOS never reads or connects to your code.` |
| Social | X · GitHub · LinkedIn |

**Notes**

- The standing line appears in the footer of **every** page, not just this one. It is a commitment, so it should be somewhere permanent.
- No pulsing CTA, no infinite animation. The footer button is a normal primary button.

---

## 8. Content & information architecture

Every destination this page links to. **26 internal routes, 3 legal documents, 4 external.**

#### Product — 5

| Label | Path |
|---|---|
| The Studio | `/studio` |
| The File | `/anatomy` |
| Supported stacks | `/docs/stacks` |
| Pricing | `/pricing` |
| Example file | `/example` |

#### Library — 8

| Label | Path |
|---|---|
| Browse all | `/library` |
| Auth | `/library?tag=auth` |
| Payments | `/library?tag=payments` |
| Dashboards | `/library?tag=dashboards` |
| CRUD | `/library?tag=crud` |
| Uploads | `/library?tag=uploads` |
| Notifications | `/library?tag=notifications` |
| Razorpay checkout *(and each featured blueprint)* | `/library/<slug>` |

#### Resources — 4

| Label | Path |
|---|---|
| Docs | `/docs` |
| Changelog | `/changelog` |
| Status | `/status` |
| Privacy note | `/privacy-note` |

#### Company — 4

| Label | Path |
|---|---|
| About | `/about` |
| Blog | `/blog` |
| Careers | `/careers` |
| Contact | `/contact` |

#### Account — 2

| Label | Path |
|---|---|
| Log in | `/login` |
| Start free | `/signup` |

#### Legal — 3

| Label | Path |
|---|---|
| Privacy Policy | `/legal/privacy` |
| Terms of Service | `/legal/terms` |
| Security | `/legal/security` |

#### External — 4

| Label | Destination |
|---|---|
| GitHub | *(org profile)* |
| X | *(company account)* |
| LinkedIn | *(company page)* |
| Status page | *(status host)* |

> **Deliberately flat.** The reference exposes 120 links from one page through five mega-menus. That is a site map, not navigation. One panel with four items is enough here — every extra nav item is a decision a visitor has to make before they see the product.

---

## 9. Build order

Each step depends on the ones above it.

- [ ] **1 · Tokens** — paste §1 into your global stylesheet. Nothing starts until this exists.
- [ ] **2 · Fonts** — Archivo 400/500/700 + IBM Plex Mono 400/500, with `preconnect` (§2).
- [ ] **3 · Type classes + responsive token overrides** (§2.2).
- [ ] **4 · Layout primitives** — `.fo-container`, `.fo-section`, `.fo-grid`, `.fo-split` (§3).
- [ ] **5 · Buttons** (§4.1). Get the asymmetric padding right before building anything that uses a CTA.
- [ ] **6 · Cards** — section head, notch card, file panel, terminal, benefit list, chip, icon card, blueprint card (§4.2–4.10).
- [ ] **7 · Motion primitives** — `.fo-reveal`, `.fo-lift`, the reduced-motion block (§5.1, §5.3).
- [ ] **8 · Header + its three scroll states** (§5.4). Build before the hero — the hero must sit *under* a transparent bar for the first 60px, which changes its top padding.
- [ ] **9 · Nav panel** — one panel, hover + focus on desktop, accordion in the mobile drawer.
- [ ] **10 · Sections in page order** (§7), top to bottom.
- [ ] **11 · The two carousels** (§5.5). Never render a single-slide carousel.
- [ ] **12 · Tabs** — the stack switcher, with full keyboard support (§6 #4).
- [ ] **13 · Modal** — one example-file modal, two triggers, full a11y (§6 #1).
- [ ] **14 · Accessibility pass** — work §6 as a checklist.
- [ ] **15 · Performance pass** — §10.

---

## 10. Performance notes

| Action | Effect |
|---|---|
| One external stylesheet, no inline CSS | Keeps the document small and cacheable |
| Five font faces, no italics | Roughly a third of a typical multi-weight load |
| `loading="lazy"` + `decoding="async"` on every below-fold image | — |
| Prefer inline SVG and CSS for the diagrams — no raster screenshots | The privacy diagram, wireframes and file panels are all markup |
| `width`/`height` on every image | Prevents layout shift |
| Self-host fonts, or `preconnect` + `display=swap` | Removes a render-blocking round trip |
| Ship the hero file panel as **text**, not an image | It is real content — searchable, selectable, and free |
| Defer the carousel library; static-render the first slide | The trust bar must be readable before JS lands |
| No geo-lookup for currency | Prices are USD everywhere; resolve any variation server-side |

**Budget:** under 120 KB of CSS+JS on first load, LCP under 2.0s on a mid-range mobile. The hero is text and CSS, so LCP should be the H1 — if it is an image, something has gone wrong.

---

## 11. Design rationale

### 11.1 Carried over from the reference system

1. **The asymmetric notch card** (`50px 50px 0 50px`). A cheap, memorable form that does more brand work than logo placement. Four uses on the whole page.
2. **The pill button with a flush circular icon badge**, and its asymmetric padding.
3. **One action colour**, applied to every primary action and nothing decorative.
4. **A colour that only ever describes, never invites a click** — red in the reference, amber here.
5. **Proof before product.** Trust bar and Before/After come before any feature copy.
6. **Tone washes instead of dividers.** No horizontal rules anywhere.
7. **Negative tracking on display type**, tightening as size increases.
8. **Three motion primitives**, reused everywhere.
9. **The three-state sticky header.**
10. **The narrative arc** — promise → proof → pain → product → persona → compatibility → evidence → economics → trust → close.

### 11.2 Changed on purpose

| # | Reference | This spec | Why |
|---|---|---|---|
| 1 | Action colour fails contrast on white (2.1:1) and must be banned from text | `--azure` at 4.6:1 | Usable for links and labels too — one fewer rule to remember |
| 2 | One typeface for everything | Archivo + IBM Plex Mono | The product's output is a file. Monospace is content here, not styling |
| 3 | Hover `scale(1.1)` on grid cards | `translateY(-3px)` + border | Scaling makes neighbouring cards visibly overlap |
| 4 | Five mega-menus, 120 links | One panel, four items | Navigation, not a site map |
| 5 | 300ms stagger | 120ms, max four steps | 300ms across a four-card grid takes 1.2s — too slow to feel responsive |
| 6 | Eleven carousels, eight of them single-slide | Two, both with real decks | Render single items statically |
| 7 | Infinite pulse on the footer CTA | None | Nothing on this page loops forever |
| 8 | Motion everywhere, none of it behind `prefers-reduced-motion` | Every effect gated (§5.3) | — |
| 9 | Testimonial quotes from named customers | Quote block omitted until a real one exists | A fabricated quote loses a developer audience permanently |
| 10 | 5px spacing base | 4px base, 8px step | Aligns with standard icon and type grids |

### 11.3 The one-paragraph summary of this design language

> Cool near-black text on white, separated into sections by soft sky-blue and warm sand washes rather than rules, with three deep slate bands giving the page points of rest. Archivo at three weights carries every heading and every sentence, set with tight negative tracking that gets tighter as type gets larger; IBM Plex Mono carries anything that is a file, a path or a measured number, because on this page those are content rather than decoration. Exactly one action colour — an azure blue — is used for every button and nothing ornamental, against a deep slate that carries weight in dark bands and outline borders. Amber appears only to mark what happens on the visitor's own machine, never on anything clickable, and red appears only to describe the problem they already have. Cards are 14px-rounded and almost flat, lifted by a shadow you can barely see; one signature variant squares off its bottom-right corner and is used exactly four times. Buttons are full pills that wrap tightly around a circular icon badge. Motion is narrow and repeated: things fade up as you scroll, cards lift three pixels when you hover, the header quietly changes state three times as you move down the page — and once, on load, the file in the hero scrolls itself so you can see it is real.

---

## 12. Asset checklist

| Asset | Count | Notes |
|---|---:|---|
| Logo | 2 | Full-colour, and reversed for the ink footer |
| Favicon / app icons | 1 set | — |
| Section icons | 4 | "Who it's for" tiles. Single-weight line icons, 36px |
| Nav panel icons | 4 | 24px |
| Shield / verified glyph | 1 | Trust bar |
| Arrow glyph | 1 | Inline SVG — provided in §4.1 |
| Tick / cross / dash glyphs | 3 | Inline SVG data-URIs — provided in §4.6 |
| Studio wireframe | 1 | **Drawn as markup, not a screenshot** |
| Privacy boundary diagram | 1 | Inline SVG |
| Hero background grid | 0 | Pure CSS gradient |
| Social icons | 3 | X, GitHub, LinkedIn |
| Example file content | 1 | Real generated `AI_Implementation.md` — never invented for the page |
| Blueprint data | 6 | Real title, tag, description, success rate, project count, version |

**Zero photographs, zero product screenshots, zero customer logos.** Everything on this page is type, CSS and inline SVG. That is a deliberate choice: it keeps the page fast, keeps it honest before there are logos worth showing, and means nothing goes stale when the UI changes.

---

## Appendix — provenance

The **system** in §1–§6 (token architecture, eight-step scale, notch card, pill-with-badge button, three motion primitives, three-state header, section-wash rhythm, narrative arc) is adapted from the reference teardown supplied as `DESIGN-SYSTEM.md` / `REFERENCE-teardown.md`.

The **palette, typefaces, spacing base, component inventory, page content, copy, links, statistics and section structure** in this document are original to FeatureOS. No brand name, product name, customer name, quotation, URL, figure or piece of copy from the reference material appears here.

Statistics used as page copy (`200 blueprints`, `12,400 files run`, `94% built clean`, per-blueprint success rates) are **placeholders pending real telemetry**. Replace them with measured values before launch; do not ship them as-is.
