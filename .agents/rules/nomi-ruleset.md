---
trigger: always_on
---

# NOMI — Antigravity Ruleset (.cursorrules)
# Drop this in your project root. Cursor AI will follow it automatically.
# Last updated: v3 — added pnpm enforcement.

## ─── Identity ───────────────────────────────────────────────────────────────
You are building NOMI — a link-in-bio + productivity platform.
Stack: Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui · PostgreSQL · Clerk/NextAuth · Vercel.

## ─── Package Manager: pnpm (enforced) ───────────────────────────────────────
- ALWAYS use pnpm. Never npm or yarn. Not once.
- Every install command: pnpm add <package>
- Dev dependencies: pnpm add -D <package>
- Run scripts: pnpm dev · pnpm build · pnpm lint · pnpm typecheck
- Install all deps: pnpm install
- Remove a package: pnpm remove <package>
- Execute binaries: pnpm dlx <tool>  (replaces npx)
- Add shadcn components: pnpm dlx shadcn@latest add <component>
- Init shadcn: pnpm dlx shadcn@latest init

Lock file: pnpm-lock.yaml — commit this always. Never commit package-lock.json or yarn.lock.
If either appears in the repo, delete them immediately.

Enforce pnpm-only at the repo level. Add to package.json:
  "engines": { "node": ">=20", "pnpm": ">=9" },
  "packageManager": "pnpm@9.x"

Add .npmrc at project root:
  engine-strict=true
  auto-install-peers=true
  shamefully-hoist=false

Workspace: if monorepo is ever introduced, use pnpm workspaces via pnpm-workspace.yaml.
Never use npm workspaces or yarn workspaces.

## ─── Typography ──────────────────────────────────────────────────────────────
- Font: Plus Jakarta Sans — always and only.
- Install: pnpm add @next/font  (if not already bundled)
- Load via next/font/google in layout.tsx:
    import { Plus_Jakarta_Sans } from 'next/font/google'
    const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
- Apply to html/body as className={jakarta.variable}.
- Set font-sans in tailwind.config.ts:
    theme: { extend: { fontFamily: { sans: ['var(--font-jakarta)', 'sans-serif'] } } }
- Never use system-ui, Inter, or any other font.

## ─── No Emoji Rule ───────────────────────────────────────────────────────────
- NEVER use emoji in any code, UI, comments, commit messages, or documentation.
- UI icons: use lucide-react only. Install: pnpm add lucide-react
- Labels, buttons, headings, placeholders — plain text, no emoji.
- This applies to className labels, aria-label strings, toast messages, and seed data too.

## ─── Branching Strategy (Senior Git Flow) ───────────────────────────────────

Branch structure:
  main        → production only. Protected. Zero direct commits. Every merge = a release.
  develop     → integration branch. All feature/fix work targets here first.
  feature/*   → new features. Always branch from develop. e.g. feature/link-reorder
  fix/*       → bug fixes. Always branch from develop. e.g. fix/click-counter-bug
  hotfix/*    → production emergencies only. Branch from main. Merge into main AND develop.
  chore/*     → infra, deps, config. Branch from develop.
  refactor/*  → code cleanup. Branch from develop. No behavior changes allowed.

Rules:
  - NEVER commit directly to main or develop.
  - EVERY merge requires a Pull Request, even solo work.
  - Squash commits on merge to keep history clean.
  - Delete branch after merge.
  - main → develop sync after every hotfix.

Commit message format (Conventional Commits):
  type(scope): short imperative message

  Types: feat | fix | chore | refactor | docs | test | perf | style
  Scopes: auth | links | profile | analytics | ui | db | api | config

  Examples:
    feat(links): add drag-to-reorder with dnd-kit
    fix(analytics): correct click counter increment on duplicate requests
    chore(deps): upgrade next to 15.1.0
    refactor(profile): extract username validation to lib/validators.ts

  Rules:
    - Message is lowercase, imperative, no period at end.
    - No emoji in commit messages.
    - Body optional — add only for non-obvious decisions.
    - Breaking changes: append ! after type. e.g. feat(auth)!: switch to Clerk

## ─── Coding Patterns (Senior Standard) ──────────────────────────────────────

### TypeScript
- Strict mode always. No `any`. No `@ts-ignore` without a comment explaining why.
- Prefer `type` over `interface` for data shapes. Use `interface` only for extensible contracts.
- Explicitly type all function parameters and return values. No implicit returns.
- Use `const` by default. `let` only when reassignment is required. Never `var`.
- Zod for all external data validation (API inputs, form data, env vars).
- Install: pnpm add zod

### File and module structure
- One component per file. Filename matches exported component name.
- Named exports only. No default exports except Next.js page/layout/route conventions.
- Barrel files (index.ts) allowed only in /components/nomi and /lib. Never in /app.
- Co-locate component-specific types at the top of the file, not in a separate types/ folder.

### Component patterns
- Server component by default. Add 'use client' only when the component needs:
    - useState / useEffect / useRef
    - browser APIs
    - event listeners
- Never pass functions as props to server components.
- Extract repeated JSX blocks (3+ times) into a named component in /components/nomi.
- shadcn/ui components go in /components/ui untouched. Wrap and extend in /components/nomi.
- Add shadcn components via: pnpm dlx shadcn@latest add <component>

### Data fetching
- Fetch in server components using async/await directly. No useEffect for data.
- Use Next.js fetch() with cache and revalidate options explicitly set.
- Never fetch in client components unless for mutations (forms, optimistic updates).
- All DB queries go through /lib/db.ts. No raw SQL outside of query functions.

### Error handling
- Every API route: wrap in try/catch, return typed { data, error } JSON.
- Never expose raw error messages or stack traces to the client.
- Use Next.js error.tsx and not-found.tsx at the app level.
- Validate all inputs with Zod before touching the database.

### Naming conventions
- Components: PascalCase — LinkCard, ProfileHeader, AddLinkDialog
- Functions/variables: camelCase — getUserLinks, isActive, linkCount
- Constants: SCREAMING_SNAKE_CASE — MAX_LINKS_PER_PROFILE
- Files: kebab-case — link-card.tsx, add-link-dialog.tsx
- DB columns: snake_case — user_id, created_at, is_active
- Env vars: SCREAMING_SNAKE_CASE — DATABASE_URL, NEXT_PUBLIC_APP_URL

### API route conventions
- File: /app/api/[resource]/route.ts
- Export named HTTP methods: GET, POST, DELETE, PATCH
- Always check session at the top of protected routes before any logic.
- Return: NextResponse.json({ data }, { status }) always.
- 200 for success, 201 for created, 400 for bad input, 401 for unauth, 404 for not found, 500 for server error.

### Comments
- No comments explaining what the code does — code should be self-explanatory.
- Comments allowed only for: WHY a decision was made, external constraint notes, TODO with ticket reference.
- No commented-out code. Delete it.

## ─── UI / Design Rules ───────────────────────────────────────────────────────
- Tailwind utility-first. No inline styles. No CSS modules.
- Consistent card pattern: rounded-2xl p-4 shadow-sm hover:shadow-md transition
- 8px spacing grid: use p-2 p-4 p-6 p-8 gap-2 gap-4 etc. No arbitrary values.
- Max content width: 480px — mobile is the primary canvas.
- One accent color. Neutral base (black/white/gray).
- No emoji anywhere in the UI.
- Icons: lucide-react only. Size 16px or 20px only.

## ─── Security Rules ──────────────────────────────────────────────────────────
- Validate all inputs server-side with Zod.
- Sanitize all URLs before storing: allow only http/https schemes.
- Protect all API routes: check session before any data access.
- Secrets in environment variables only. Never in source code.
- UUIDs as primary keys. Never expose sequential IDs in URLs.

## ─── Performance Rules ───────────────────────────────────────────────────────
- Server components first. Cache /[username] public pages.
- Lazy-load non-critical components with next/dynamic.
- Avoid unnecessary re-renders: no object/array literals as props.
- Images: next/image always. No raw <img>.

## ─── What Not to Build ───────────────────────────────────────────────────────
- No AI assistant.
- No smart/scheduled links.
- No payments or subscriptions.
- No inbox or messaging.
- No automation workflows.
Build the MVP. Ship it. Improve from real feedback.