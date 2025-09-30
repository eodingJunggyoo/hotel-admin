Of course. Here is the refined Technical Requirements Document (TRD), rewritten to be lean, focused, and directly aligned with the MVP goals of the PRD. It eliminates over-engineering in favor of clarity and rapid implementation.

---

# **TRD: Hotel Website Builder (MVP)**

## 1. Guiding Principles

This document outlines the technical specification for the MVP. Our primary goal is speed of delivery and stability. We will adhere to the following principles:

*   **Simplicity Over Complexity:** Choose the simplest, most direct solution that meets the PRD requirements. Avoid premature optimization and abstraction.
*   **MVP First:** All technical decisions must directly support the P0 and P1 features defined in the PRD. Post-MVP features will not be architected for at this stage.
*   **Leverage Platform Strengths:** Fully utilize the capabilities of Next.js, Vercel, Supabase, and Clerk to minimize custom code and infrastructure management.

## 2. Core Architecture

The system will be a single, monolithic web application. A monorepo is not required for the MVP.

*   **Application Framework:** **Next.js 15 (App Router)**
    *   A single application will serve both the public-facing marketing pages (e.g., landing page) and the authenticated user dashboard.
    *   Server Components will be used for data fetching and rendering. Client Components will be used for interactive UI.
*   **Database:** **Supabase (Postgres)**
    *   We will use the Supabase JS client (`@supabase/supabase-js`) for all database interactions via Next.js Route Handlers.
    *   **Prisma is out of scope for the MVP** to reduce complexity. We will rely on Supabase's auto-generated types.
*   **Authentication:** **Clerk**
    *   Clerk will manage all user sign-up, sign-in, and session management. We will use Clerk's Next.js SDK for middleware and UI components.
*   **Deployment & Hosting:** **Vercel**
    *   The Next.js application will be deployed to Vercel.
    *   Vercel's Domains API will be used for programmatic subdomain and custom domain provisioning.
*   **API Layer:** **Next.js Route Handlers**
    *   All backend logic (e.g., saving content, processing Excel files) will be implemented as Route Handlers within the Next.js app.
    *   **tRPC is out of scope for the MVP.**

## 3. Data Model (Supabase Schema)

The database schema will be kept minimal to support core functionality.

**`sites`**
*   `id`: `uuid` (Primary Key)
*   `user_id`: `text` (Foreign Key to Clerk User ID)
*   `name`: `text` (e.g., "Grand Hyatt Seoul")
*   `subdomain`: `text` (Unique, e.g., "grandhyattseoul")
*   `custom_domain`: `text` (Nullable, e.g., "www.grandhyattseoul.com")
*   `template_id`: `text` (e.g., "signature" or "modern")
*   `created_at`: `timestamp`

**`site_content`**
*   `id`: `uuid` (Primary Key)
*   `site_id`: `uuid` (Foreign Key to `sites.id`)
*   `page_slug`: `text` (e.g., "home", "rooms", "contact")
*   `content`: `jsonb` (Stores all text, image URLs, lists for a given page)
*   `updated_at`: `timestamp`

*Note: Using a `jsonb` `content` field provides maximum flexibility for different templates without requiring schema migrations for every new content field.*

**`global_settings`**
*   `site_id`: `uuid` (Primary Key, Foreign Key to `sites.id`)
*   `header_config`: `jsonb` (e.g., `{ "logoUrl": "...", "navLinks": [...] }`)
*   `footer_config`: `jsonb`
*   `popup_config`: `jsonb` (e.g., `{ "imageUrl": "...", "targetUrl": "...", "isActive": true }`)
*   `scripts`: `text` (Stores raw HTML/JS snippets like GA tags)

## 4. Key Technical Flows

**Flow 1: Content Management (Excel Upload & Form Edit)**

1.  **Excel Upload:**
    *   User uploads an `.xlsx` file from the dashboard.
    *   The file is sent to a Route Handler (`/api/sites/[siteId]/upload`).
    *   The server uses a library (e.g., `xlsx`) to parse the file into a structured JSON object.
    *   The handler validates the JSON against the expected template schema.
    *   On success, the data is saved to the `content` field in the `site_content` table.
2.  **Form Edit & Real-time Preview:**
    *   The editor page (`/editor/[siteId]`) displays form inputs on the left and an `<iframe>` with the live site preview on the right.
    *   Form inputs are mapped to the `site_content.content` JSON object.
    *   On input change, the component's local state is updated.
    *   A **debounced** `PATCH` request is sent to a Route Handler (`/api/sites/[siteId]/content`) to save the updated JSON to the database.
    *   Simultaneously, the parent window uses `iframe.contentWindow.postMessage()` to send the updated content JSON directly to the `<iframe>`. The preview site listens for this message and re-renders *instantly* with the new data, creating a seamless real-time effect without waiting for the database write.

**Flow 2: Site & Domain Provisioning**

1.  **Subdomain:**
    *   When a user creates a site, a unique `subdomain` is generated and saved.
    *   A wildcard DNS record (`* CNAME your-vercel-project.vercel.app`) must be configured for the primary domain of the builder service.
    *   The application middleware will read the host header (e.g., `grandhyattseoul.ourbuilder.com`), find the corresponding `site_id`, and render the correct site content and template.
2.  **Custom Domain:**
    *   User enters their custom domain in the dashboard settings.
    *   A server action calls the Vercel API (`POST /v9/projects/{projectId}/domains`) to add the domain.
    *   The API response contains the required DNS configuration details (e.g., A or CNAME records).
    *   These details are displayed to the user with instructions.

## 5. Simplified Directory Structure (Single Next.js App)

```
/
├── public/                     # Static assets (images, fonts)
├── src/
│   ├── app/
│   │   ├── (marketing)/        # Routes for the public landing site
│   │   │   ├── page.tsx        # Homepage
│   │   │   └── layout.tsx
│   │   ├── (dashboard)/        # Routes protected by auth middleware
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── editor/[siteId]/page.tsx
│   │   │   └── layout.tsx
│   │   ├── [domain]/           # Dynamic route for rendering hotel sites
│   │   │   └── [[...slug]]/page.tsx
│   │   ├── api/                # Route Handlers
│   │   │   ├── sites/[siteId]/...
│   │   │   └── webhooks/
│   │   │       ├── clerk/route.ts
│   │   │       └── lemonsqueezy/route.ts
│   │   ├── layout.tsx          # Root layout
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 # Reusable UI components (shadcn)
│   │   ├── editor/             # Components specific to the editor UI
│   │   └── common/             # Shared components (Header, Footer, etc.)
│   ├── lib/
│   │   ├── supabase.ts         # Supabase client initialization
│   │   ├── utils.ts            # General utility functions
│   │   └── validators.ts       # Zod schemas for validation
│   ├── templates/              # React components for the hotel site templates
│   │   ├── SignatureTemplate.tsx
│   │   └── ModernTemplate.tsx
│   └── middleware.ts           # Handles auth (Clerk) and site routing
├── next.config.mjs
└── package.json
```