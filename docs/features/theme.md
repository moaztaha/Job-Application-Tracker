# Theme Feature

## Requirements

- Support Light and Dark themes across marketing, authentication, and dashboard routes.
- Preserve the existing Light Mode palette and component styling.
- Use the supplied Job Tracker design references for Dark Mode: deep navy page background, layered navy surfaces, indigo primary, muted slate text, and the existing Red Hat Text, Instrument Sans, and Spline Sans Mono typography.
- Persist the selected theme across reloads without changing job data, statuses, or feature behavior.

## Implementation

- `src/app/globals.css` owns the semantic theme tokens and Dark Mode mappings for existing light utility classes. The mappings are scoped to `html.dark`; light styles retain their existing component classes.
- `src/components/providers/theme-provider.tsx` manages the `light`/`dark` selection and stores it in `localStorage` under `job-tracker-theme`.
- The root layout restores the stored dark class before rendering the page to avoid a light-theme flash. The provider defaults to Light Mode when no saved value exists.
- `src/components/ui/theme-toggle.tsx` is the single reusable mode switch. It appears beside the account actions in the marketing navbar, beside Add Job in the Board header, and in the shared top-right dashboard header on other dashboard routes.
- `src/components/providers/theme-provider.tsx` is mounted once in the root layout, so all route groups share one theme state. The public and dashboard layouts do not create separate theme stores.
- The board retains the existing `Applied`, `Interview`, `Offer`, and `Rejected` statuses.

## Verification status

- ESLint passed for the changed layouts, toggle, provider, and Board view.
- The full TypeScript check remains blocked by generated `.next` validator references to the empty dashboard Stats page and missing root `src/app/page.tsx`.
- Browser visual comparison and persisted-preference interaction have not been run in this environment. The current repository has no Settings route; the dashboard header is ready to display its title and toggle if that route is added.
