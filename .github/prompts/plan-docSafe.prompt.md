# Plan: DocSafe Document Tools Platform Frontend

Build a trust-first, security-conscious document tools platform (PDF compress, merge, split, convert) using Next.js 16, TypeScript strict mode, and Tailwind CSS v4. The platform emphasizes user control, transparency about file handling, and zero data retention—visually and functionally.

## Steps

1. **Create foundational types and security utilities** in `src/types/` and `src/lib/` — define `FileItem`, `ToolConfig`, `ProcessingStatus` types; build file validation (MIME type + magic bytes), input sanitization, and secure ID generation utilities.

2. **Configure security headers and SEO metadata** in `next.config.ts` and `src/app/layout.tsx` — add strict CSP, X-Frame-Options, Referrer-Policy headers; implement base metadata template with OpenGraph support.

3. **Build core UI component library** in `src/components/` — create `FileDropzone` (drag/drop with validation), `FileCard` (with status + countdown timer), `TrustBadge`, `DeleteButton`, `ProcessingIndicator`, `CountdownTimer`, and layout components (`Header`, `Footer`).

4. **Implement file lifecycle state management** — build a custom hook (`useFileManager`) with local component state only; handle upload → processing → ready → deleted states; implement auto-delete countdown (10 min default) with manual delete; ensure proper cleanup on unmount/refresh.

5. **Create tool page template and individual routes** at `/pdf-compress`, `/pdf-merge`, `/pdf-split`, `/pdf-convert` — each with SSR, unique H1/meta, trust messaging section, "How it works" steps, FAQ schema markup, and internal tool links.

6. **Build landing page and static pages** — home page with tool cards grid, `/privacy`, `/terms`, `/about` pages; generate `sitemap.xml` and `robots.txt`; ensure all pages are accessible and fast (<2s load).

## Security & Threat-Aware Frontend Rules

- Treat all user input and files as untrusted
- Do not rely on client-side validation as security
- Never expose internal IDs, stack traces, or error details
- Prevent XSS, clickjacking, and DOM-based attacks
- Avoid any pattern that could leak file data via memory, logs, or UI
- All delete operations must be irreversible and idempotent

## File Lifecycle Edge Cases (Must Handle)

- Page refresh during processing
- Tab close or browser crash
- Multiple uploads in same session
- Rapid manual delete clicks
- Auto-delete firing during processing
- Network failure mid-operation
- Duplicate file uploads

## Accessibility & Trust UX Requirements

- All interactive elements must be keyboard accessible
- Status changes must have text labels (not icons only)
- Countdown timers must be readable and announced to screen readers
- Buttons must clearly state irreversible actions (e.g. "Delete permanently")
- No dark patterns, no forced actions

## Performance Budget (SEO-Critical)

- First Contentful Paint < 1.8s
- Total JS per page < 200 KB (gzipped)
- Avoid unnecessary client-side hydration
- Lazy-load non-critical components
- Prefer server components where possible

## Content & Messaging Rules

- Do not use exaggerated security claims ("military-grade", "100% hack-proof")
- Do not mention backend/server implementation details to users
- Use calm, honest, non-technical language
- Prefer transparency over marketing

## PDF Processing Strategy (Initial)

- Default: Secure backend processing with zero-retention
- Frontend treats processing as a black box
- UI must never imply long-term storage
- Future enhancement: client-side processing for lightweight tools where feasible

## Error Handling Policy

- Show generic, user-safe error messages
- Never expose system, library, or stack information
- Errors should not reveal file existence or state
- After any error, offer clear recovery or delete option

## Further Considerations

1. **PDF processing approach?** Client-side only via `pdf-lib` (maximum privacy, no upload) / Hybrid with secure backend (more features, requires API) / Progressive enhancement (client-first, fallback to server)?

2. **Icon library preference?** Lucide React (lightweight, consistent) / Heroicons (Tailwind ecosystem) / Custom SVG icons?

3. **Should we add error monitoring?** Anonymous client-side error tracking (Sentry with PII scrubbing) / No external monitoring (maximum privacy) / Self-hosted solution?
