# salsalocos Website Plan

Status: draft for discussion — 2026-12-19
Scope: plan only. No implementation yet.

## 1. Overview

Website for the two dancers behind **salsalocos**. Small site, low traffic.
Purpose: showcase what we do, present projects, and allow registration for
projects and open classes.

- **MVP:** static frontend pages + registration via Google Forms (link-out).
  Administration of forms and registrations happens on our side.
- **Later (not MVP):** on-site registration forms, backend storage (PostgreSQL),
  Stripe payments for open classes, admin dashboard.

## 2. Current State of the Repo

- Next.js 16.4.6, React 19.3, Tailwind CSS 4.3, strict TypeScript.
  Note: Next.js 16 has breaking changes — read `node_modules/next/dist/docs/`
  before writing code (see AGENTS.md).
- Pages exist but are empty: home, projects, about, contact, privacy, imprint.
- Components: `SiteHeader`, `SiteNav`, `SiteFooter`, `TextLink`, `LinkList`,
  shared class constants in `components/styles.ts`.
- Tailwind `@theme` tokens in `app/globals.css`: `primary` #000000,
  `secondary` #c6a15b, `tertiary` #f4f4f4.
- Cursor rules: code style, Tailwind, tests, TypeScript.
- Vitest with colocated tests; Docker/Caddy deployment setup.

## 3. MVP Scope

- Static pages built in the frontend (no CMS, no backend for MVP).
- Pages: Home, Projects, Open Classes (placeholder "Coming soon…"), About.
  Contact/Privacy/Imprint already exist.
- Header: navigation links on desktop; burger menu with closable flyout on
  tablet/mobile.
- Three color themes (see section 8), extendable.
- Subtle animations, deactivated with `prefers-reduced-motion`.
- Translations EN/DE, switch in header (desktop) and burger menu (mobile).
  All texts translatable except names (brand, emails, addresses).
  Translations added by us, proofread by AG.
- Registration buttons link to Google Forms (see section 5.1).
- Fully responsive (mobile, tablet, desktop).
- Accessibility: semantic HTML, heading hierarchy h1 → h2 → h3 (also on
  mobile), keyboard navigation, focus styles, contrast compliance.
- SEO basics: semantic headings, metadata per page.
- Placeholder images and texts (AG will provide real pictures later).
- Cookie consent + cookie settings page (DSGVO, see section 7).
- Consistent design/style guide: standard Tailwind spacing scale.

## 4. Pages and Components (MVP)

### Pages

- **Home:** `HeroStage` with a picture. Height up to slightly above the fold
  so the following content is partly visible above the fold. Thumbnails and a
  short presentation text with headline via `ImageText`.
- **Projects:** one stage (reusable component, or reuse `HeroStage`).
  Two sections: **Student Teams** and **Semi Pro**.
  - Student Teams: project "Compay Gato" via `ImageText`.
  - Semi Pro: projects "Te day mi amor" and "Vengo", with images, videos,
    texts (placeholders for now) via `Project` component.
- **Open Classes:** placeholder text "Coming soon…" (concept in section 5.3).
- **About:** placeholder texts.

### Components

- `HeroStage` / `Stage` — reusable stage with picture (homepage + projects).
- `ImageText` — optional photo, optional headline, optional text.
  If all three are empty, the component renders nothing.
- `Project` — project presentation (image/video/text), used in sections.
- `SiteHeader` — extended with burger menu + flyout (tablet/mobile) and
  language switcher.
- `LanguageSwitcher` — EN/DE switch.
- Theme switcher mechanism (section 8).
- Cookie banner + cookie settings page (section 7).

## 5. Registration Concept

### 5.1 MVP: Google Forms

- "Register" buttons on **projects** link to Google Forms. The open classes
  page stays a "Coming soon…" placeholder in MVP — no open class
  registration yet (concept in 5.3, Phase 3).
- We administer forms and registrations on our side.
- **Recommendation:** link out to the form rather than embedding it.
  Embedded Google Forms set cookies, which creates consent complexity under
  DSGVO. A simple link avoids that.

### 5.2 Projects Registration (later, not MVP)

- Project data recap component: title, dates (from xx.xx to xx.xx), place with
  address, price.
- Then an on-site form so people can enter their data.
- Data saved in backend (PostgreSQL, see 5.5).
- Recap of registrations in the admin dashboard.
- **Registration limit:** 25 people per project (configurable later).
- **Cancellation:** via email only. Mentioned as information in the project
  presentation.
- **Spam protection:** every form uses **ALTCHA** on its submit button (see
  section 13, point 1).

### 5.3 Open Classes (later, not MVP)

- Calendar view: days of the week; open classes displayed as blocks with a
  name (e.g. "Salsa on2 Beginner"), 1h classes.
- User selects a class, clicks "Register", opens a Stripe payment.
- Once payment is confirmed, the booking appears in a summary table:
  first name, last name, email address, date of booking,
  confirmation/cancellation status.
- **Registration limit:** 20 people per open class (configurable later).
- Data saved in backend (PostgreSQL, see 5.5); recap in admin dashboard.
- **Payment:** **Decision: Stripe Payment Links** per class occurrence
  instead of a full payment integration. A Payment Link is a hosted checkout
  URL created in the Stripe Dashboard (no code needed): we create a price
  per class occurrence, generate a link (https://buy.stripe.com/…), and the
  "Register" button links to it. The customer pays on Stripe's hosted
  checkout page; Stripe collects the email address (name/billing address
  can be enabled) and sends a confirmation. A webhook
  (`checkout.session.completed`) tells our backend to record the booking
  in Postgres. Caveat: Payment Links do not offer custom form fields — if
  we need more data than email + name, we add a small on-site form before
  the redirect or use full Checkout.
- **Cancellation up to 6h before class start:** self-service cancellation is
  required — manual/email cancellation is not an option at class volume
  (it is fine for rare bookings like in nordic-db). Evaluation of options:

  **Option A — build it ourselves** (Next.js + Postgres + Stripe, using the
  Payment Links above):
  - Recurring weekly classes; capacity limit (20) enforced in a DB
    transaction to avoid race conditions.
  - Cancellation: token-signed link sent by email (pattern from nordic-db),
    self-service until 6h before class start; refund via Stripe API;
    capacity freed automatically.
  - Edge cases to handle carefully: booking vs. cancellation vs. class
    start races, payment succeeded but webhook failed, refund failures,
    timezones.
  - Effort: moderate one-time build; ongoing cost only Stripe fees.
  - Registrations stay in our Postgres and our admin dashboard recap
    tables, as planned.

  **Option B — booking software (SaaS):**

  | Tool | Cost | Notes |
  | --- | --- | --- |
  | SuperSaaS | Free tier too small (10 appointments / 50 users, ads); paid from $9/mo | Simple scheduling and cancellation rules |
  | Vagaro | from $23.99/mo; free plan with 3% client fee | Studio software incl. dance, all-in-one |
  | Punchpass | from ~$49/mo | Class booking + memberships, dance-friendly |
  | Fareharbor | 6% per booking, no monthly fee | Pay-as-you-go, geared to activities/tours |
  | Glofox / Mindbody | from ~$99/mo | Overkill for our size |

  - Consequence: with any of these, registrations and recap tables live in
    the tool's admin — not in our planned `/admin-dashboard` (unless we
    sync or export the data).

- Complexity assessment: with max ~30 bookings per class per week, building
  it ourselves is feasible with careful design; higher-tier booking engines
  are over-engineering and cost monthly.
- **Spam protection:** every form uses **ALTCHA** on its submit button (see
  section 13, point 1).

### 5.4 Admin Dashboard (later, not MVP)

- Reachable via `/admin-dashboard`.
- Authentication: login with password, logout; user management (e.g. delete
  user). Single admin user is sufficient.
- Pages: **Projects** and **Open Classes**, each listing the items with a
  recap table of registered people.
- Possible later: settings toggles (e.g. themes) so changes happen without
  deployments. Documented as an option, not part of MVP.

### 5.5 Backend and Database Options

- **PostgreSQL** is the default option.
- **Local development:** Docker Compose with Postgres (pattern from the
  nordic-db project: `postgres:16-alpine`, named volume, migrations via
  Drizzle). Not production-safe as-is (published port, default credentials,
  no backups) — keep it for dev only.
- **Production (decision: managed free tier, $0):** **Neon** free tier —
  serverless Postgres, production-ready for small apps, no ops, scales to
  zero when inactive (fine at our traffic). Supabase free tier is the
  alternative. Self-hosting Postgres on our OVH server remains possible but
  means we own backups, updates, and security — only choose it if we want
  that responsibility.
- The nordic-db setup was evaluated: its Docker Compose Postgres is a local
  dev setup, not a production one (its own README recommends hosted Postgres
  for production). Its application patterns (Drizzle schema/migrations,
  token-signed cancellation links, ALTCHA, GDPR notes) are worth reusing.
- **SQLite** as a minimal alternative for very low volume (file-based, no
  server). Decision deferred until registration features are built.
- Authentication for admin: **better-auth** or **Auth.js** (both Next.js
  friendly, handle users and sessions).

## 6. CMS Evaluation

Goal: small website with pictures, videos, content, administration dashboard
for 1–2 people, low traffic, minimal constellation.

**Editorial requirement:** editors should have freedom to assemble pages
from modules — add, reorder, and edit module content (modular page
composition), not fixed layouts.

| Option | Type | Cost | Notes |
| --- | --- | --- | --- |
| Sanity | Hosted headless | Generous free tier | Customizable editor, no infrastructure |
| Payload CMS | Self-hosted headless | Free (infra only) | TypeScript-native, fits Next.js + PostgreSQL |
| Strapi | Self-hosted headless | Free (infra only) | Rich admin UI out of the box |
| Storyblok | Hosted headless | Free Starter (1 seat, 1 space, limited API calls); extra seats ~$15/mo, Growth ~$99/mo | Visual editing, very approachable for non-technical editors; free tier too small for 2 editors |
| Contentful / Prismic | Hosted headless | Paid at scale | Approachable editors, cost grows with usage |
| Decap CMS | Git-based | Free | Content lives in repo, no database |
| WordPress | Traditional | Hosting cost | Heavy for this use case |

**Content models — schema in code:** Sanity and Payload CMS both work the
way we want: content types ("modules") and their fields/properties are
defined **in code**, and the admin UI is generated from them. The frontend
then builds the UI and queries the content.
- **Sanity:** schemas defined in code (`defineType`/`defineField`), content
  stored in the hosted Content Lake, Studio provides the editor UI
  (hosted or self-hosted).
- **Payload:** collections/fields defined in TypeScript, admin panel
  generated automatically — but Payload runs **inside your Next.js app**
  (self-hosted first). Hosted option: Payload Cloud, from ~$35/mo.
- **Storyblok / Contentful:** content types are defined in their web apps,
  not in code. Hosted only.

**Modular pages (editorial freedom):** both support page composition from
modules — Sanity via page documents with arrays of module references
(form-based adding/reordering, visual click-to-field), Storyblok via bloks
in blocks fields (more visual adding/reordering directly in the editor).

**Hosted vs. self-hosted:**
- **Hosted (Sanity, Contentful, Storyblok):** no ops — backups, scaling,
  security patching done for us; generous free tiers. Cons: vendor
  lock-in, data on third-party servers (EU regions available, relevant for
  DSGVO), costs grow with seats/usage.
- **Self-hosted (Payload, Strapi):** $0 license, full data ownership and
  control. Cons: we own updates, security, backups, uptime — ongoing work
  for a 2-person team.

**Decision: Sanity** — hosted (EU, Belgium), schema-in-code, modular pages
for editorial freedom, generous free tier (20 seats, 10k documents,
100 GB assets + 100 GB bandwidth/mo). MVP stays static frontend; the
Sanity integration follows as **Phase 2** (section 15). Other options
remain fallbacks: Payload CMS (self-hosted, $0), Storyblok (visual
editing, paid tiers), Decap CMS (git-based).

### Media hosting

- **With Sanity:** yes — Sanity Assets store images, videos, and files,
  delivered via the Sanity CDN with automatic image optimisation
  (resizing, WebP/AVIF). Free tier includes **100 GB asset storage and
  100 GB bandwidth/month** — plenty for several videos and many optimised
  images on a small site. Videos are not transcoded by the CDN: upload
  already-compressed mp4 (h.264).
  Sizing check: ~15 videos × ~50–150 MB (compressed 2-min h.264) +
  ~200 images × ~1–5 MB ≈ **2–4 GB total** — the 100 GB free tier has
  ~30x headroom. Bandwidth (100 GB/mo) also suffices at low traffic.
- **Without a CMS:**
  - Images: compressed WebP/AVIF in the project (`public/`) with
    `next/image` optimisation, or object storage (OVH Object Storage /
    Cloudflare R2, S3-compatible, cheap, EU).
  - Videos: self-hosted compressed mp4 (HTML5 video) on the same storage —
    avoids third-party cookies.
  - Embedded Vimeo/YouTube: free, but the players set third-party cookies —
    would require consent under DSGVO. Only with consent management.
  - Cloudinary free tier: only 25 credits/month (1 credit = 1,000
    transformations OR 1 GB storage OR 1 GB bandwidth) — too limited for
    many images.

## 7. DSGVO / Cookie Policy

- Cookie consent banner (required as soon as non-essential cookies are used).
- Cookie settings page explaining what cookies are used and why.
- Google Forms: link out, do not embed (avoids form cookies, see 5.1).
- Stripe: only strictly necessary cookies.
- Analytics: skipped for now. **If analytics are ever added, they must be
  added to the cookie policy and require consent** (cookie banner + cookie
  settings page).
- Imprint and privacy pages already exist; verify they mention Google
  Forms/Stripe once those are used.
- **Processors / DPA:** Google Forms, Stripe, Sanity, and an email provider
  are processors under DSGVO — include them in the privacy policy and check
  data processing agreements when each is introduced.
- **Sanity on the public site (Phase 2):** verify no non-essential
  third-party cookies are set (server-side content fetching + CDN assets);
  Studio login is authentication and exempt.

## 8. Themes and Design

Three themes, extendable. All must meet a11y contrast rules
(≥ 4.5:1 for normal text, ≥ 3:1 for large text and UI elements).

| Theme | Colors | Notes |
| --- | --- | --- |
| **TeDoy** (default) | black, gold, white fonts | Roughly matches current tokens (`primary` #000, `secondary` #c6a15b) |
| **Vengo** | pale blue, silver/white, dark grey fonts | Dark grey for font contrast on light backgrounds |
| **CompayGato** | terra cotta, light green, turquoise, maybe dark grey fonts | Dark grey font variant likely needed for contrast |

- Implementation: CSS custom properties + Tailwind `@theme` tokens per theme,
  switched via a `data-theme` attribute on `<html>`.
- Themes affect general layout and all components; keep it modern and not
  too heavy — tokens only, no per-component theme hacks.
- Extending: a new theme = a new set of tokens.
- Themes also work **locally**: any element with `data-theme` overrides the
  global theme for its subtree (CSS variable cascade) — e.g. per-project
  sections on the projects page. Full theming of a section: `data-theme`
  plus `bg-tertiary text-primary`.
- Style guide: consistent spacing using the standard Tailwind spacing scale.

## 9. Animations

- Slick, modern, lively but lightweight and user-friendly.
- Always deactivated when `prefers-reduced-motion` is set.

## 10. Internationalization (EN/DE)

- Every text on the website translatable, except names (brand, emails,
  addresses).
- Language switch in the header (desktop) and in the burger menu (mobile,
  added with the responsive header).
- **next-intl** with locale prefix routing (`/en`, `/de`) and localized
  pathnames: `/de/projekte`, `/de/ueber-uns`, `/de/kontakt`,
  `/de/impressum`, `/de/datenschutz`.
- Translations added by us; AG proofreads.

## 11. Technical Rules to Add (Cursor Rules)

New/updated rules to keep the codebase DRY and clean:

- **Components & reuse:** prefer components and reuse them; avoid repetition
  as long as there is no over-optimisation.
- **Tailwind:** keep it clean and composable. As soon as styles are repeated,
  extract constants, utils, or components — whatever fits best.
- **Folder structure:** clean structure with topic subfolders where possible;
  no giant lists of single files.
- **Component extraction:** evaluate when a reusable component makes sense
  when the same patterns repeat.
- **Security:** run dependency/security audits regularly (e.g. `npm audit`).
  Sensitive code — forms, payment flows, admin authentication — is always
  reviewed for security issues before being considered done.

## 12. Package Updates (checked 2026-12-19)

From `npm outdated`:

| Package | Current | Latest | Action |
| --- | --- | --- | --- |
| next | 16.4.6 | 16.5.3 | Update (minor) |
| tailwindcss / @tailwindcss/turbopack | 4.3.3 | 4.3.5 | Update (patch) |
| react / react-dom | 19.3.0 | 19.3.1 | Update (patch) |
| prettier, vitest, eslint-config-prettier, @types/react, @types/node (patch), @vitejs/plugin-react, jsdom | various | patch/minor | Update |
| eslint | 9.39.5 | 10.17.0 | Major — postpone, check eslint-config-next compatibility first |
| typescript | 5.9.3 | 7.1.2 | Major — postpone |
| @testing-library/jest-dom | 7.0.1 | 8.0.0 | Major — postpone |
| @types/node | 22.20.5 | 26.6.12 | Major — postpone (apply wanted patch 22.20.8) |

## 13. Propositions and Open Points for Discussion

Things that may be missing or worth deciding:

1. **Spam protection — decided: ALTCHA.** All on-site forms (project
   registration, open class booking, later contact forms) use **ALTCHA** on
   every submit button. ALTCHA is a self-hosted, privacy-first CAPTCHA
   alternative with a proof-of-work mechanism: GDPR/WCAG 2.2 AA compliant,
   sets no cookies, does no fingerprinting, shares no data with third
   parties — so nothing requires consent. It covers form spam; a separate
   honeypot or Turnstile is not needed.
   **Firewall/bot traffic (hosting: OVH VPS, section 16):** OVH includes
   **Anti-DDoS protection at network level** on VPS offers — absorbs DDoS
   attacks before they reach the server. Application-level protection
   (filtering weird/bot traffic before it reaches the app) has these
   options:
   - **Self-hosted WAF** (e.g. ModSecurity with OWASP Core Rule Set) in
     front of the app — full control, EU, more setup/maintenance.
   - **Cloudflare** free plan — managed WAF + CDN + DDoS protection, easy,
     but third-party (US) — DSGVO review needed.
   - **Baseline (sufficient to start):** ALTCHA on all forms (decided) +
     rate limiting at Caddy. A full WAF is optional hardening; decide when
     on-site forms go live in Phase 3.
2. **Stripe — decided: Payment Links** per class occurrence (details in
   section 5.3). Full Checkout integration only if we later need custom
   form fields.
3. **Cancellation 6h rule — open decision.** Self-service cancellation is
   required for open classes (manual email cancellation rejected — too much
   hassle at class volume; fine for rare bookings like in nordic-db).
   Evaluation in section 5.3: **Option A** build ourselves (moderate effort,
   registrations stay in our admin dashboard, only Stripe fees) vs.
   **Option B** booking SaaS (SuperSaaS from $9/mo, Vagaro from $23.99/mo,
   Punchpass from ~$49/mo, Fareharbor 6%/booking — registrations then live
   in the tool, not our admin dashboard). Decision pending.
4. **Database hosting — decided: Neon free tier for production** (details in
   section 5.5). The nordic-db Docker Compose Postgres is local-dev only; a
   managed free tier keeps costs at $0 without giving up production
   readiness. Backups: rely on the provider, verify what the free tier
   includes.
5. **Analytics:** skipped for now. Rule added in section 7: if analytics are
   ever added, they must be included in the cookie policy and require
   consent.
6. **Images:** `next/image` optimisation with placeholders now; real pictures
   from AG later.
7. **Admin user management:** one admin user is enough initially; "delete
   user" may be unnecessary at first.
8. **Legal texts:** imprint/privacy exist — update them when Google
   Forms/Stripe come into play.
9. **Workflow:** the `implement-and-verify` skill is available at
   `.vibe/skills/implement-and-verify/SKILL.md` — implement → self-review →
   pause for user review → manual test plan → commit proposal, no
   auto-commit.
10. **Security audits:** run dependency/security audits regularly
    (`npm audit` and similar) so we notice vulnerable packages early.
    Sensitive code — forms, payment flows, admin authentication — is always
    security-reviewed before a commit is considered done. Added as a cursor
    rule (section 11).
11. **Media hosting:** if a CMS is adopted, Sanity Assets covers images and
    videos (free tier: 100 GB assets + 100 GB bandwidth/mo). Otherwise
    self-host compressed media (WebP/AVIF images, h.264 mp4 videos) in the
    project or on OVH object storage. Avoid embedded Vimeo/YouTube without
    consent (third-party cookies, DSGVO). Details in section 6.
12. **MVP open classes — clarified:** the open classes page stays
    "Coming soon…" in MVP; MVP registration covers projects only. Open
    class registration arrives with Phase 3.

## 14. Commit Plan

Overseeable commits, foundation first:

1. `docs:` add this plan and the implement-and-verify skill (`plan/`, `.vibe/skills/`)
2. `chore:` patch/minor package updates (next, tailwind, react, types, tools)
3. `chore:` cursor rules — DRY components, Tailwind composability, folder structure
4. `feat:` theme system — TeDoy/Vengo/CompayGato tokens, switcher, contrast check
5. `feat:` i18n EN/DE with next-intl + language switcher (header + burger menu)
6. `feat:` responsive header — desktop nav, burger menu with flyout (mobile/tablet)
7. `feat:` shared components — `ImageText`, `Stage`/`HeroStage`, `Project`
8. `feat:` homepage — hero stage, thumbnails, presentation text (placeholders)
9. `feat:` projects page — sections Student Teams / Semi Pro, project placeholders
10. `feat:` open classes placeholder + about page placeholders
11. `feat:` subtle animations with `prefers-reduced-motion` support
12. `feat:` cookie consent banner + cookie settings page (DSGVO)
13. `chore:` SEO metadata + semantic heading/a11y final pass

## 15. Rollout Phases

### Phase 1 — MVP (commit plan in section 14)

Static frontend with placeholder content and texts. Registration via
Google Forms links. No CMS, no backend.

### Phase 2 — Sanity integration (after MVP)

Sanity becomes the content backend; pages stay built in Next.js.

- **Sanity project:** hosted, EU region (Belgium), Studio for editors.
- **Schemas in code:** modules (`ImageText`, `Project`, `HeroStage`, …)
  with custom fields; **page documents with module arrays** so editors
  can add, reorder, and edit modules (editorial freedom, section 6).
- **Next.js integration:** `next-sanity` client, GROQ queries, draft
  mode for previews.
- **Visual editing (optional):** Presentation tool + `<VisualEditing />`
  overlays — click-to-edit jumps to the Studio field.
- **Media:** Sanity Assets (images with CDN optimisation; upload
  compressed h.264 videos). Free tier: 100 GB assets + bandwidth.
- **Content migration:** replace MVP placeholders with editable Sanity
  content; i18n EN/DE fields per module.
- A separate commit plan for Phase 2 will be created when we start it.

### Phase 3 — Registration system with bookings

On-site registration, payments, and admin dashboard (details in section 5).
Independent of the CMS — can be built in parallel with Phase 2 if preferred.

- **Backend:** PostgreSQL — Neon free tier for production, Docker Compose
  for local dev (section 5.5). Drizzle ORM patterns from nordic-db.
- **Projects registration:** project recap component (title, dates, place,
  price), on-site form with ALTCHA, data in Postgres, limit 25 people,
  cancellation via email.
- **Open classes:** calendar with class blocks, Stripe Payment Links per
  class occurrence, webhook records bookings in Postgres, limit 20 people,
  self-service cancellation until 6h before class start — **open decision:**
  build ourselves (Option A) vs. booking SaaS (Option B), section 5.3.
- **Admin dashboard** `/admin-dashboard`: login/logout (better-auth or
  Auth.js), Projects and Open Classes pages with registration recap
  tables, user management. Optional later: settings toggles (e.g. themes)
  so changes happen without deployments.
- **Testing:** use Stripe test mode and webhook testing (stripe CLI) for
  payment flows.
- A separate commit plan for Phase 3 will be created when we start it.

## 16. Hosting and Deployment

**Decision: OVH VPS + Docker + Caddy** — fits all phases and matches the
existing repo setup (Dockerfile, Caddyfile, docker-compose.yml) and the
nordic-db pattern. Entry VPS from roughly €5–6/mo.

- The Next.js app needs a **Node runtime** — classic OVH web hosting cannot
  run it; a VPS provides it.
- **Constellation:** one VPS running the Next.js app + Caddy (automatic
  TLS, reverse proxy) via docker-compose. The database stays on **Neon**
  (section 5.5) and media on **Sanity Assets** — nothing but the app and
  logs lives on the VPS, so backups are simple.
- Static export is not an option beyond MVP: Phase 3 needs a server (forms,
  Stripe webhooks, admin dashboard).
- **DDoS/bot protection:** OVH Anti-DDoS is included at network level;
  application-level WAF options (self-hosted ModSecurity vs. Cloudflare)
  are evaluated in section 13, point 1.
- You own OS/Docker image updates on the VPS — modest ongoing
  responsibility.
- **Transactional email** for booking confirmations and cancellation links
  needs a provider in Phase 3 (e.g. **Brevo** free tier, as in nordic-db,
  or Resend).
- DNS/domain via the chosen host; Caddy handles TLS.
