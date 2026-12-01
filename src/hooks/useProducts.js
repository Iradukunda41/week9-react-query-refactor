import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"
import { fetchProducts } from "../api/product"

export const PAGE_SIZE = 12

export function useProducts(page) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ["products", "list", { page }],
    queryFn: ({ signal }) =>
      fetchProducts({ limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, signal }),
    placeholderData: keepPreviousData,
  })

  const totalPages = query.data ? Math.ceil(query.data.total / PAGE_SIZE) : 0

  // prefetch the next page
  useEffect(() => {
    if (page < totalPages) {
      queryClient.prefetchQuery({
        queryKey: ["products", "list", { page: page + 1 }],
        queryFn: ({ signal }) =>
          fetchProducts({ limit: PAGE_SIZE, skip: page * PAGE_SIZE, signal }),
      })
    }
  }, [page, totalPages, queryClient])

  return { ...query, totalPages }
}