# AI_Implementation.md — TEMPLATE

The blank shape of the file FeatureOS produces. Also the build spec for the Contract Generator.

**Key design fact:** FeatureOS never sees the user's project. The file is written stack-neutral, and the coding AI does the discovery when it runs. So the file has three jobs, in this order:

| Part | Sections | Job |
|---|---|---|
| **Look first** | 0–1 | Make the AI inspect the project and report back before writing anything |
| **The feature** | 2–12 | Describe the feature completely, without naming any framework |
| **Check** | 13–14 | Prove it worked, and report to the user |

---

## What fills each section

`TEMPLATE` = plain code from the Structured Model. Free.
`FIXED` = the same text in every file. Free.
`AI` = written by a model. Costs money.

| § | Section | Filled by | Rule |
|---|---|---|---|
| 0 | How to use this file | `FIXED` | Identical every time. The ordering instruction lives here. |
| 1 | Analyse the project first | `FIXED` | Identical every time. A checklist of what to detect and where to look. |
| 2 | What you are building | `AI` | Two or three sentences. No feature list, no selling. |
| 3 | Do not touch | `FIXED` + `TEMPLATE` | Fixed list (auth, middleware, old migrations, app shell, real `.env`) plus anything feature-specific. |
| 4 | Reuse, do not recreate | `TEMPLATE` | Generic component names. The AI maps them to what it found. |
| 5 | Data | `TEMPLATE` | Field table + the **how to add it** mapping table. |
| 6 | API | `TEMPLATE` | Method, path, auth, in, out, errors. Path style noted as a suggestion. |
| 7 | Screens | `TEMPLATE` | Component tree with generic names. Behaviour as bullets. |
| 8 | Styling | `TEMPLATE` | Describes intent, never hex values. Always says "use this project's theme". |
| 9 | Rules | `TEMPLATE` | Numbered, plain language, stack-neutral by nature. |
| 10 | Validation | `TEMPLATE` | Field, rule, message. Library left to the project. |
| 11 | Security | `TEMPLATE` | Hard requirements + env var names + dependency. |
| 12 | Edge cases | `TEMPLATE` | Case, what should happen. |
| 13 | Check your work | `FIXED` + `TEMPLATE` | Placeholder commands the AI fills from `package.json` scripts, plus a manual checklist. |
| 14 | When you are done | `FIXED` | Identical every time. |

**Only section 2 uses AI.** Everything else is templates and fixed text. That is why the file costs about a cent to produce.

---

## The two fixed sections

These never change. Copy them into every file exactly.

### Section 0

```markdown
## 0. How to use this file

You are a coding agent working inside a project you have not seen before.
This file describes a feature completely, but it does **not** know this project.
Your job is to find out how this project works, then fit the feature into it.

**Do these in order. Do not skip step 1.**

1. Read this whole file.
2. Do the analysis in section 1. **Write no code yet.**
3. Tell the user what you found, in a short list.
4. Build the feature using sections 3 to 12, following this project's own conventions.
5. Run the checks in section 13 and report the result.

**Rules:**

- Match this project's existing style. Do not introduce a new pattern.
- Reuse what already exists. Never create a second Button, a second db client,
  a second auth helper.
- If something here does not fit this project, say so before writing code.
  Do not force it.
- If a rule in section 9 conflicts with this project's conventions,
  follow the rule and explain why.
```

### Section 1

```markdown
## 1. Analyse the project first

Find each of these and note the answer. Most take one file read.

| Find out | Where to look |
|---|---|
| Framework and version | `package.json` dependencies |
| Language | Is there a `tsconfig.json`? Is `strict` on? |
| Package manager | Which lockfile exists |
| Routing style | `app/` folder, `pages/` folder, router config, or a server file |
| Source root | Is code in `src/` or at the root? |
| Path alias | `tsconfig.json` → `compilerOptions.paths` |
| Database and ORM | `schema.prisma`, `drizzle.config.*`, TypeORM entities, Mongoose models, SQL migrations |
| Styling | `tailwind.config.*`, CSS modules, styled-components, plain CSS |
| Existing UI components | `components/ui`, `components`, `src/components` — list what is there |
| Auth | next-auth, Clerk, Supabase, or a custom session helper |
| Where API routes live | Route handlers, `pages/api`, an Express router |
| Existing env var names | `.env.example` |
| How tests and builds run | `package.json` scripts |

**Then stop and tell the user, in about six lines:**

> I found: [framework], [language], [database + ORM], [styling], [auth].
> Code lives in [folder]. You already have these components: [list].
> I will follow these conventions. Building now.

If you cannot find something, say so and say what you will assume instead.
```

---

## The rule that makes stack-neutral writing work

Every instruction is written as **what**, plus a mapping table for **how**.

Wrong — assumes a stack:

```
Add the Payment model to prisma/schema.prisma and run prisma migrate dev.
```

Right — describes the goal, then maps:

```
Add a Payment table with these fields: [table]

| If this project uses | Do this |
|---|---|
| Prisma | Add the model to schema.prisma, then prisma migrate dev |
| Drizzle | Add the table to the schema file, then drizzle-kit generate |
| TypeORM | Create an entity class, then generate a migration |
| Mongoose | Create a schema and model file |
| Raw SQL | Add a migration file in the existing folder, matching its naming |
| No database found | Stop. Tell the user this feature needs one. |
```

Apply the same shape to routing, styling, validation and testing. The Structured Model stores the **what**; the mapping tables are fixed lookup data we maintain once, not per blueprint.

### Mapping tables we maintain

| Area | Options we cover |
|---|---|
| Database | Prisma · Drizzle · TypeORM · Mongoose · raw SQL · none |
| Routing | Next App Router · Next Pages Router · Express · Fastify · NestJS · Vite SPA |
| Styling | Tailwind · CSS Modules · styled-components · plain CSS |
| Validation | Zod · Yup · Joi · manual |
| Public env prefix | `NEXT_PUBLIC_` · `VITE_` · `REACT_APP_` · `PUBLIC_` |

Adding a new option is a data change, not a code change.

---

## Writing rules

For section 2, the only AI-written part — and for every template string:

- Every line is a fact or an instruction. If it is neither, delete it.
- Never name a framework unless it is inside a mapping table.
- Never write an exact file path. Describe where it belongs, in this project's terms.
- Never give a hex colour. Say "this project's primary".
- Never write "you may want to" or "consider". Say do or do not.
- Prefer a table whenever content repeats in shape.
- Keep section 2 to three sentences.

---

## Size targets

| Sections | Typical lines |
|---|---|
| 0–4 (look first, guardrails) | 90–120 |
| 5–8 (data, API, screens, styling) | 110–180 |
| 9–12 (rules, validation, security, edge cases) | 60–100 |
| 13–14 (check and report) | 30–40 |
| **Total** | **290–440** |

Past 600 lines the feature is too big. Split it into two blueprints and tell the user at export time, rather than producing a file no AI will follow properly.

---

## What we give up, and what we get

**Give up:** the file cannot name exact file paths or the user's real component names, because we never see their project. Discovery quality now depends on the coding AI.

**Get:** no CLI to build or maintain, no npm package, no privacy question, no setup step, works with any stack including ones we never planned for, and the user can use the file offline or share it with anyone.

**What protects quality instead:** section 1 forces the AI to look before it writes, section 3 stops it damaging things, section 4 stops it duplicating what exists, and section 13 makes it prove the result.
