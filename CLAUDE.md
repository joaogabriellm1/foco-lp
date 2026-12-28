# CLAUDE.md

## Commands

```bash
npm run dev      # start development server on localhost:3000
npm run build    # production build (clean + next build)
npm run lint     # run ESLint
npm run format   # run Prettier
```

No tests in this project.

## Stack

- **Next.js 16** (Pages Router) with React 19 and TypeScript strict mode
- **Chakra UI v3** (`@chakra-ui/react@^3`) — wraps the app in `_app.tsx` via `<ChakraProvider value={defaultSystem}>`. Breaking API vs v2.
- **React Compiler** enabled (`reactCompiler: true` in `next.config.ts`) — do not manually memoize.
- **Poppins** (Google Font) loaded via `next/font/google` in `_app.tsx`.
- **react-icons** for all icons; no custom SVGs.

## Path alias

`@/*` maps to `./src/*` (configured in `tsconfig.json`).

## Architecture

Single-page marketing site (landing page). All sections are on `/` (`src/pages/index.tsx`):

```
Hero → ForWho → Courses → HowItWorks → SocialProof → FAQ → CTAFinal
```

`Header` and `Footer` are rendered globally in `_app.tsx`.

## Component layout

```
src/components/
  Layout/
    Header/     # sticky nav with mobile hamburger
    Footer/     # 3-column: logo+desc, quick links, social icons
  Home/
    Hero/          # navy hero with animated tags, title, 2 CTAs
    ForWho/        # audience + differentials (2 cards)
    Courses/       # 9 course cards grid, expandable
    HowItWorks/    # 6-step journey cards
    SocialProof/   # testimonial carousel + About section
    FAQ/           # accordion, 2-col desktop layout
    CTAFinal/      # dark navy CTA section
```

## Design tokens (`src/styles/theme.ts`)

| Token      | Hex       | Usage                            |
| ---------- | --------- | -------------------------------- |
| Navy       | `#1B3252` | Primary bg, text, dark sections  |
| Teal       | `#2DC08A` | Accent, CTAs, highlights         |
| Teal Dark  | `#1E8A62` | Hover state for teal buttons     |
| Teal Light | `#EBF8F3` | Section backgrounds, badge fills |
| Light Bg   | `#F4F7F9` | Alternate section background     |

Responsive: use `base` for mobile, `md` for tablet, `lg`/`xl` for desktop.

## WhatsApp

All WA links use `site.whatsappBase` from `src/styles/theme.ts`.
**Update the phone number** (`5564999999999` → real number) in `theme.ts` before launch.

## Animations

`src/hooks/useInView.ts` exports `useInView`, `fadeUp`, `fadeLeft`, `fadeRight`, `fadeScale`.
Apply via `style={fadeUp(visible, delayMs)}` on elements inside a `ref={ref}` container.
