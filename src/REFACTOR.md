# Refactor: Fetch components to React Query

## Problems found (before)
- `useProducts`, `useProductsById` and `useFetchCategories` fetched with `useEffect` + `useState` and kept manual loading/error state.
- No caching: every visit refetched the data.
- No pagination, only the first 12 products were shown.
- `Form.jsx` called a state setter during render and handled the POST manually.
- `ErrorPage` received the wrong props, so the error message was empty and Retry did nothing.
- `PageCategories` checked for `"loading"`, but React Query uses `"pending"`.
- `useProductsById` re-ran its effect whenever a new `ids` array was passed.

## What I changed
- `useProducts`, `useProductsById`, `useFetchCategories` now use `useQuery`.
- Pagination with `placeholderData: keepPreviousData`, and prefetch of the next page.
- Add and Delete use `useMutation` with optimistic updates and rollback.
- Fixed the `ErrorPage` props and the `"pending"` status check.

## Note about DummyJSON
DummyJSON does not save POST/DELETE changes. If I called `invalidateQueries` after a mutation, the list would reload the original data. So I update the cache directly and roll back on error. With a real backend I would add `invalidateQueries` in `onSettled`.

## Results (after)
- Lines of code: before ___ , after ___
- Revisiting a page already loaded: 0 requests in the Network tab
- Next page loads instantly because of prefetch
- Bugs fixed: stale state, wrong error props, loading status check, effect re-running