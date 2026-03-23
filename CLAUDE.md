# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

axiTrust BG vs Surety Bond Comparison Tool — a React SPA that helps Indian contractors compare Bank Guarantee and Surety Bond costs for government tenders. Features an interactive calculator, admin configuration panel, educational content, PDF report generation, and lead capture.

## Commands

```bash
npm run dev          # Start dev server on port 3000
npm run build        # Production build (vite build)
npm run lint         # Full lint: types + js + css + css-vars + css-classes
npm run lint:types   # TypeScript type check (tsc --noEmit)
npm run lint:js      # ESLint
npm run lint:css     # Stylelint with autofix
npm run preview      # Preview production build
```

**Special path issue:** The original project path contains `BG:SB` (colon + spaces) which causes Node EPERM errors. The working copy lives at `/tmp/axitrust-project/`. Use `.claude/launch.json` for preview_start (configured with cwd override). Always rsync changes back to the original path after modifications.

## Architecture

### Routing (App.tsx)
- `/` → HomePage (Hero → TrustIndicators → LogoMarquee → EducationalContent → Calculator)
- `/help` → HelpPage (4-tab help/glossary/formulas reference)
- `/admin` → AdminPage (8-tab config editor, no auth)
- All routes wrapped in `AdminConfigProvider` context

### Admin Config System
The entire app is config-driven via React Context + localStorage:
- **`config/types.ts`** — TypeScript interfaces: `AdminConfig` with nested `HeroConfig`, `TrustConfig`, `EducationConfig`, `CalculatorConfig`, `ResultsConfig`, `HelpConfig`, `FooterConfig`
- **`config/defaults.ts`** — `DEFAULT_CONFIG` constant with all default values (40+ calculator params, 4 credit rating groups, 11 PSU logos, education steps, FAQs, all UI copy)
- **`config/AdminConfigContext.tsx`** — Provider with `useAdminConfig()` hook, section-level updaters, 1s debounced auto-save to localStorage, deep-merge on load for schema evolution, logo array union for new defaults
- **`config/configToAssumptions.ts`** — Maps `AdminConfig.calculator.params` → flat `CalculationAssumptions` object consumed by the calculator engine

### Calculator Engine (lib/calculator.ts)
- Pure function: `calculateComparison(inputs, assumptions) → ComparisonResults`
- Risk score interpolation: `Applied Rate = Min + (Max - Min) × RiskScore`
- Three BG scenarios: available-credit, external-borrowing, cash-collateral
- Each `AssumptionParam` has value, label, description, unit, min/max/step, userEditable flag

### PDF Report (components/ReportDocument.tsx)
- Uses `@react-pdf/renderer` (not jsPDF)
- 9-page branded report with axiTrust colors (navy, coral, periwinkle, mint, gold)
- Props: `{ companyName, email, phone, inputs: CalculatorInputs, results: ComparisonResults }`
- Consumed by `LeadCaptureDialog.tsx` via `PDFViewer` and `PDFDownloadLink`

### Key Types (types/calculator.ts)
- `CalculatorInputs` — guaranteeAmount, tenureMonths, industry, creditRating, bankingRelationship, bondType, bgScenario
- `ComparisonResults` — bg/sb cost breakdowns, savings, savingsPercentage, workingCapitalFreed, issuanceTime
- `BankGuaranteeCosts` / `SuretyBondCosts` — itemized cost structures

## Styling

- Tailwind CSS with custom HSL variables defined in `src/index.css`
- Brand colors: `--coral`, `--periwinkle`, `--mint`, `--gold`, `--navy` (use with Tailwind opacity modifiers e.g. `bg-coral/10`)
- **Critical:** `tailwind.config.cjs` must use `hsl(var(--color) / <alpha-value>)` format for opacity modifiers to work
- Fonts: `--font-heading` (Avenir/Nunito Sans 800), `--font-sans` (Avenir/Nunito Sans 400)
- 60+ shadcn/ui components in `components/ui/`
- Custom animations: fade-in, fade-in-up, scale-in, slide-in-right

## Logo Assets (public/)

- `axT_logo_coloured_variant_transparent_bg.png` — Full wordmark, light backgrounds (875×875 square)
- `axT_logo_white_variant_transparent_bg.png` — White variant, dark backgrounds (750×750 square)
- `axT_logo_black_variant_transparent_bg.png` — Monochrome, light backgrounds
- `axT_favicon_coloured_variant_transparent_bg.png` — Favicon/icon mark
- All logos are square with whitespace — use negative margins to compensate (see Header.tsx pattern)
- **Never recreate logos as SVG** — always use these PNG files directly

## Path Alias

`@/*` → `./src/*` (configured in tsconfig.json and vite.config.ts)
