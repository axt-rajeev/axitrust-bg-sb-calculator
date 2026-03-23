---
name: axiTrust Micro-SaaS Design System
description: Visual design system for all axiTrust micro-SaaS tools — colors, fonts, components, layout patterns, footer/header templates. Apply this when building any axiTrust-branded web tool.
---

# axiTrust Micro-SaaS Design System

Use this specification when building any micro-SaaS tool under the axiTrust brand. Every tool should feel like a natural extension of axitrust.com.

## Brand Identity

- **Logo**: Always use the actual axiTrust logo image (`/logo.jpg` or `/public/logo.jpg`). NEVER recreate as SVG or CSS.
- **Logo link**: The logo always links to `https://axitrust.com` (target="_blank")
- **Tagline**: "Trust Made Simple."
- **Positioning**: Technology & Advisory company — consulting and technology, not an insurer
- **Legal tone**: "axiTrust helps you discover..." (never "we sell" or "we provide insurance")

## Color Palette

### Primary
- **Gold** `--gold: 48 96% 53%` (#F5C518) — ALL CTAs, primary actions, accent headings
- **Navy** `--navy: 210 45% 15%` (#1A2637) — All body text, headings

### Secondary Accents (data viz, card differentiation)
- **Coral** `--coral: 3 85% 70%` (#FF8B8B) — Accent 1
- **Periwinkle** `--periwinkle: 226 72% 68%` (#7B92FF) — Accent 2
- **Mint** `--mint: 165 60% 60%` (#5FD0B8) — Accent 3, success states

### Backgrounds
- **Page**: `#FAFBFC` or `from-[#F5F7FA] via-white to-[#F0F4FF]`
- **Cards**: White (`#FFFFFF`) with subtle borders
- **Footer**: Very dark `#0D1117`

### Gold Usage Rule — CRITICAL
Gold is used **ONLY for CTA buttons** (action elements). Everything else uses mint, navy, or white.
- CTA buttons: `bg-gold text-navy` (Calculate, Submit, Save, Get Quote)
- Badge icons, section labels, step indicators: Use mint or navy — NOT gold
- Footer headings: `text-white/60` — NOT gold
- Link hovers: `hover:text-white` or `hover:text-mint` — NOT gold
- Toggle switches: `bg-mint` — NOT gold

### Contrast Rules
- Gold background → **always dark text** (`text-navy`), never white
- Navy background → white text (subtle: white/50, white/60)
- Card backgrounds → navy text

## Typography

### Fonts
- **Body**: `'Avenir Next', 'Avenir', 'Nunito Sans', -apple-system, BlinkMacSystemFont, sans-serif`
- **Headings**: Same as body but weight 800 + `letter-spacing: -0.02em` (no Impact — too jarring)
- **Mono**: `'Fira Code', 'SF Mono', monospace`

### Web Font Import
```css
@import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;500;600;700;800&display=swap');
```
Avenir is a system font on macOS. Nunito Sans is the web fallback.

### Scale
- Hero heading: `text-4xl md:text-6xl lg:text-7xl`
- Section heading: `text-3xl md:text-5xl`
- Sub-heading: `text-lg md:text-xl`
- Body: `text-sm` to `text-base`
- Labels/badges: `text-xs`

## Component Patterns

### Buttons
```
Primary CTA:   bg-gold hover:bg-gold/90 text-navy font-semibold rounded-xl shadow-soft
Secondary CTA:  border-navy/20 text-navy hover:bg-navy/5 rounded-xl (outline variant)
Small CTA:      bg-gold hover:bg-gold/90 text-navy font-semibold rounded-full px-4 (header)
```

### Cards
```
Standard:    bg-white rounded-2xl p-6 border border-white/80 shadow-soft hover:shadow-medium
Glass:       glass rounded-2xl p-5 border border-white/60 shadow-soft (for overlays)
Stat card:   bg-gradient-to-br from-[color]/10 to-[color]/5 rounded-2xl p-6 border border-[color]/20
```

### Badges / Chips
```
Section badge:  glass border border-gold/30 rounded-full text-sm px-5 py-2.5 shadow-soft
Tag:            px-2.5 py-1 text-xs bg-white/8 border border-white/10 rounded-full
```

### Form Inputs
```
Light bg:  border border-navy/10 rounded-lg px-3 py-2 text-sm focus:border-gold/50
Dark bg:   bg-white/5 border border-white/10 rounded-lg text-white focus:border-gold/50
```

## Layout System

### Container
- Standard: `container mx-auto px-4`
- Narrow (forms): `max-w-4xl mx-auto`
- Wide (dashboards): `max-w-7xl mx-auto`

### Section Spacing
- Major sections: `py-16 md:py-20`
- Minor sections: `py-10 md:py-12`
- Between elements: `mb-8` to `mb-16`

### Grids
- Stats: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`
- Steps: `grid md:grid-cols-3 gap-6`
- Footer: `grid grid-cols-1 md:grid-cols-3 gap-10`

## Header Template

```
[Fixed, transparent → glass on scroll]
LEFT: axiTrust logo (img) → links to axitrust.com
RIGHT: Nav links (Home, Help) + gold CTA button on scroll
```
- Background: transparent initially, `glass backdrop-blur-xl` on scroll
- Gold floating CTA appears after 80px scroll

## Footer Template (matches axiTrust.com)

```
[bg-[#0D1117]]

3-column layout:
  LEFT:    Logo + "Trust Made Simple." + "Technology | Advisory" + description
  CENTER:  Contact (addresses, phone) | Quick Links (About, Terms, Privacy, etc.)
  RIGHT:   "Let's Talk" form (email + phone + gold Submit button)

Social icons row (LinkedIn, Twitter/X)
Collapsible legal disclaimers
Copyright bar: "© YYYY by axiTrust. All rights reserved."
```

- Section headings in footer: `text-gold uppercase tracking-widest text-xs font-bold`
- Link hover: `hover:text-white`
- Submit button: `bg-gold text-navy font-semibold rounded-lg`

## Animation Guidelines

### Framer Motion Defaults
- Entry: `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}`
- Scroll reveal: `whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}`
- Duration: 0.3s–0.6s
- Stagger: `delay: index * 0.15`

### Shadows
- `shadow-soft`: `0 2px 12px rgba(16, 24, 40, 0.06)` — default cards
- `shadow-medium`: `0 4px 20px rgba(16, 24, 40, 0.10)` — hover state
- `shadow-strong`: `0 8px 32px rgba(16, 24, 40, 0.15)` — elevated elements

## Admin Config Architecture

Every micro-SaaS tool should use this pattern for admin-editable content:

1. **`src/config/types.ts`** — TypeScript interfaces for all editable fields
2. **`src/config/defaults.ts`** — `DEFAULT_CONFIG` with all default values
3. **`src/config/AdminConfigContext.tsx`** — React Context + localStorage auto-save (1s debounce) + deep merge on load
4. **`src/pages/AdminPage.tsx`** — Tabbed admin panel at `/admin` (no auth for prototypes)
5. **All components** read from `useAdminConfig()` hook — never hardcode text

### Config Pattern
```typescript
const { config } = useAdminConfig()
const { hero } = config
// Use hero.heading, hero.subheading, etc.
```

## Legal / Compliance Patterns

- Consent banner: Fixed bottom, auto-dismiss on scroll, stores in localStorage
- Footer disclaimers: Collapsible section, subtle by default
- Language: "Educational tool", "indicative estimates", "not financial advice"
- Regulatory: "IRDAI Regulated", "RBI Guidelines"
- Terms/Privacy: Link to `axitrust.com/terms` and `axitrust.com/privacy`

## Tech Stack

- React 19 + TypeScript + Vite 7
- Tailwind CSS 3 + tailwindcss-animate
- Shadcn/ui (Radix primitives)
- Framer Motion for animations
- Lucide React for icons
- React Router for navigation
- CSS variables (HSL) for theming

## PSU / Government Logos

Store locally in `/public/logos/` to avoid CORS. Use `<img>` with `onError` fallback to text badge.
Supported orgs: NHAI, GeM, IOCL, NTPC, PowerGrid, BPCL, SAIL, BHEL, ONGC.
