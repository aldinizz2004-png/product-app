# Product Management App

A multi-page product catalog built with React 19, React Router, Vite and TypeScript (strict mode). It was built for Week 4 (Days 3 to 5) of the ProGineer frontend training.

You can list, search, filter and sort products, open a details page, and add, edit or delete products. Data is loaded from a JSON file on first start and then kept in `localStorage`, so changes survive a reload.

## Requirements

- Node.js 20 or newer
- npm

## Run it

```bash
npm install
npm run dev
```

Open the address that Vite prints, usually http://localhost:5173.

Other commands:

```bash
npm run build     # type-check with tsc, then create the production build in dist/
npm run preview   # serve the production build locally
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Redirects to `/products` |
| `/products` | Catalog with search, category filter and sorting |
| `/products/new` | Add product form |
| `/products/:id` | Product details |
| `/products/:id/edit` | Edit product form |
| `*` | 404 page |

## Project structure

```
src/
  main.tsx                 Entry point, StrictMode and BrowserRouter
  App.tsx                  Route table and the shared product state
  types.ts                 Interfaces and union types
  hooks/useProducts.ts     Fetch, localStorage persistence, add, update, delete
  lib/                     Pure helpers: guards, formatting, filtering, validation
  components/              Reusable UI: Layout, ProductCard, ProductForm, Field, SearchBar, ...
  pages/                   One component per route
  styles.css               Design tokens and component styles
public/products.json       Seed data
```

## How the main topics are used

- **Props and interfaces**: every component declares a props interface in TypeScript, and `children` is typed as `ReactNode`.
- **State and lifting state up**: `App` owns the product list through `useProducts` and passes data and handlers down to the pages.
- **Controlled forms**: `ProductForm` keeps every field in state and validates on submit, with an error message under each invalid field.
- **useEffect**: the seed data is fetched once with an `AbortController` that is cleaned up on unmount. Changes are saved to `localStorage` in a second effect.
- **React Router**: nested routes with a layout route and `Outlet`, `NavLink`, `Link`, `useParams`, `useNavigate`, a redirect and a 404 route.
- **useRef**: focuses the search field with the `/` key and controls the native confirm dialog.
- **useMemo and useCallback**: the filtered list is memoized and the handlers passed down are stable.
- **Conditional rendering and lists**: loading, error and empty states, stock badges, and `map` with stable `key` values.

## Validation rules

| Field | Rule |
| --- | --- |
| Name | 2 to 60 characters |
| Price | Greater than 0 and at most 1,000,000 |
| Stock | Whole number from 0 to 100,000 |
| Description | Optional, up to 300 characters |

## Notes

- "Reset demo data" at the bottom of the catalog clears `localStorage` and loads the seed file again.
- Press `/` anywhere on the catalog to jump to the search field.
