# AGENTS.md - SPA 

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

- You are not allowed to open any browser to validate work.
- Do not ever commit to `main` unless explicitly instructed.
- You are not allowed to put emojis anywhere in your code, comments, documentation, or chat responses.

---

## 1. Project Architecture & Reference Directory Structure

This folder structure is a temporary organizational reference and may evolve as project requirements become clearer. Domain-specific folders are examples only and should be created when needed.

```text
SPA/
│
├── app/                                      # Next.js Routing Only (Pages & Layouts)
│   │
│   ├── [local]/                              # Public Routes (i18n)
│   │   ├── page.tsx                          # Homepage
│   │   ├── programs/
│   │   │   ├── page.tsx                      # Programs Listing
│   │   │   └── [slug]/page.tsx               # Program Details
│   │   ├── packages/
│   │   │   ├── page.tsx                      # Packages Listing
│   │   │   └── [slug]/page.tsx               # Package Details
│   │   ├── gallery/page.tsx                  # Gallery Page
│   │   ├── blogs/
│   │   │   ├── page.tsx                      # Blogs Listing
│   │   │   └── [slug]/page.tsx               # Blog Details
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── layout.tsx
│   │
│   ├── admin/
│   │   ├── login/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── admins/page.tsx
│   │   ├── programs/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── packages/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── blogs/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── bookings/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── hero-images/page.tsx
│   │   ├── reviews/page.tsx
│   │   ├── faqs/page.tsx
│   │   ├── settings/page.tsx
│   │   └── layout.tsx
│   │
│   ├── globals.css
│   └── layout.tsx
│
├── components/                               # UI Components
│   │
│   ├── UserComp/
│   │   ├── Common/
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   └── LanguageSwitcher/
│   │   ├── Home/
│   │   │   ├── Hero/
│   │   │   ├── Treatments/
│   │   │   ├── PopularTreatments/
│   │   │   ├── WhyChooseUs/
│   │   │   ├── Gallery/
│   │   │   ├── Blogs/
│   │   │   └── FAQ/
│   │   ├── Programs/
│   │   │   ├── ProgramCard/
│   │   │   ├── ProgramList/
│   │   │   └── ProgramDetails/
│   │   ├── Packages/
│   │   │   ├── PackageCard/
│   │   │   ├── PackageList/
│   │   │   └── PackageDetails/
│   │   ├── Booking/
│   │   │   └── BookingForm/
│   │   ├── Gallery/
│   │   │   └── GalleryGrid/
│   │   ├── Blogs/
│   │   │   ├── BlogCard/
│   │   │   └── BlogDetails/
│   │   ├── About/
│   │   └── Contact/
│   │
│   └── adminComp/
│       ├── Common/
│       │   ├── Sidebar/
│       │   ├── Header/
│       │   └── Navigation/
│       ├── Dashboard/
│       ├── Admins/
│       │   ├── AdminsTable/
│       │   └── AdminForm/
│       ├── Programs/
│       │   ├── ProgramsTable/
│       │   ├── ProgramForm/
│       │   ├── ProgramImages/
│       │   └── ProgramFAQs/
│       ├── Packages/
│       │   ├── PackagesTable/
│       │   ├── PackageForm/
│       │   ├── PackageImages/
│       │   └── PackageFAQs/
│       ├── Blogs/
│       │   ├── BlogsTable/
│       │   ├── BlogForm/
│       │   └── BlogSections/
│       ├── Bookings/
│       │   ├── BookingsTable/
│       │   └── BookingDetails/
│       ├── Gallery/
│       │   ├── GalleryGrid/
│       │   └── GalleryForm/
│       ├── HeroImage/
│       │   ├── HeroImagesList/
│       │   └── HeroImageForm/
│       ├── Reviews/
│       │   ├── ReviewsTable/
│       │   └── ReviewStatus/
│       ├── FAQs/
│       │   ├── FAQsTable/
│       │   └── FAQForm/
│       └── Settings/
│           ├── SettingsList/
│           └── SettingsForm/
│
├── clientApi/
│   └── apiConfig.ts                          # Axios Configuration
│
├── features/                                 # API Services & Hooks
│   │
│   ├── auth/
│   │   ├── services/
│   │   │   └── authService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── admins/
│   │   ├── services/
│   │   │   └── adminsService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── programs/
│   │   ├── services/
│   │   │   ├── programsService.ts
│   │   │   ├── programFAQsService.ts
│   │   │   └── programImagesService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── packages/
│   │   ├── services/
│   │   │   ├── packagesService.ts
│   │   │   ├── packageFAQsService.ts
│   │   │   └── packageImagesService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── blogs/
│   │   ├── services/
│   │   │   └── blogsService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── bookings/
│   │   ├── services/
│   │   │   └── bookingsService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── gallery/
│   │   ├── services/
│   │   │   └── galleryService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── hero-images/
│   │   ├── services/
│   │   │   └── heroImagesService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── reviews/
│   │   ├── services/
│   │   │   ├── reviewProgramsService.ts
│   │   │   ├── reviewPackagesService.ts
│   │   │   └── reviewsProjectService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── faqs/
│   │   ├── services/
│   │   │   └── websiteFAQsService.ts
│   │   ├── hooks/
│   │   └── types/
│   │
│   └── settings/
│       ├── services/
│       │   └── settingsService.ts
│       ├── hooks/
│       └── types/
│
├── models/
│   └── common/
│
└── shared/
    ├── providers/
    └── utils/
```
---

## 2. Critical Placement & Behavioral Rules

1. **`app/` — Routing Only:**
   - Use `app/` only for Next.js routing and official special files.
   - No UI components or business logic.
   - Import components from the appropriate component directories.

2. **Components Division**:
   - Client/public facing UI belongs in `components/UserComp/<FeatureName>/`.
   - Admin facing UI belongs in `components/adminComp/<FeatureName>/`.

3. **API & Config**:
   - All network requests must flow through `clientApi/` using the centralized configuration in `clientApi/apiConfig.ts`. Never hardcode raw endpoint URLs in components or hooks.

4. **Data Models**:
   - All backend data structures, DTOs, and schema interfaces belong in `models/`.

5. **Features & Shared**:
   - Encapsulate TanStack Query queries/mutations and Zustand stores inside `features/`.
   - Place cross-cutting providers (e.g. `QueryClientProvider`) and common utilities in `shared/`.

6. **Code Hygiene**:
   - Keep all code files under 300 lines. Split components into smaller focused sub-components when approaching this limit.
   - Run `node ./node_modules/typescript/bin/tsc --noEmit` to verify type safety after changes.

7. **Strict Constraints**:
   - Never use emojis anywhere in your code, comments, documentation, or chat responses.
   - Never open a browser to validate work.
   - Never commit to `main` unless explicitly instructed.
   - This is a frontend-only project. Never create or modify backend code, APIs, database schemas, server logic, or backend configurations.
   - Existing frontend API clients may only be used for integration. Do not modify them without explicit approval.
   - Do not invent mock data, API endpoints, or backend functionality.
   - Admin Add/Edit forms must open in a side drawer, not a centered modal. Keep the Admin Sidebar visible. The drawer must not close on outside clicks; close only through its explicit Close or Cancel action.
   - Show errors in centered top Sonner toasts with clear, specific messages. Use backend error messages when available. If an error is unclear or unsupported, report it instead of guessing.

---

## 3. Tech Stack Reference

- **Framework**: Next.js 16 (App Router) + React 19
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **State & Server Cache**: TanStack Query v5 (`@tanstack/react-query`) + Zustand v5 (`zustand`)
- **Networking**: Axios v1 (`axios`) with centralized `baseURL` configuration and interceptors
- **Animation**: Framer Motion (`framer-motion`)
- **Icons**: React Icons (`react-icons`)
- **Notifications**: Sonner (`sonner`)
- **Type Checking**: TypeScript v5 (Strict mode)
- **Package Manager**: Bun (`bun.cmd`) or npm (`npm.cmd`)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
