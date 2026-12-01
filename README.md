# Week 9 Workshop 2: Refactor a Fetch Component to React Query

An e-commerce product catalog (DummyJSON API) refactored from `useEffect` + `useState` fetching to React Query.

## Features
- Product list with **pagination** (12 per page, with ellipses)
- **Prefetch** of the next page, so Next feels instant
- Previous page stays visible while the next loads (`keepPreviousData`)
- Product details page and categories page with search
- Add product and delete product with `useMutation`
- **Optimistic updates** with rollback on error
- Loading skeletons and error states with Retry

## Tech stack
- React + Vite
- Tailwind CSS
- TanStack React Query (with Devtools)
- React Router
- Axios

## Getting started

```bash
npm install
npm run dev
```

Then open the local address printed in the terminal (usually http://localhost:5173).

## Project structure

```
src/
  api/          axios client and API functions
  components/   ProductsPage, Pagination, Form, PageDetails, skeletons
  hooks/        useProducts, useProductMutations, useFetchCategories, ...
  pages/        HomePage, Details, PageCategories, AddProduct, ErrorPage
```

## What changed in the refactor
See [REFACTOR.md](./REFACTOR.md) for the problems found, the changes, and the results.

## Note about DummyJSON
DummyJSON does not save POST or DELETE changes. The app updates the React Query cache directly (optimistic update) and rolls back on error, instead of refetching after each mutation.