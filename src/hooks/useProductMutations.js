import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createProduct, deleteProduct } from "../api/product"
import { PAGE_SIZE } from "./useProducts"

const LIST_KEY = ["products", "list"]

function rollback(queryClient, context) {
  context?.previous.forEach(([key, data]) => queryClient.setQueryData(key, data))
}

export function useAddProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createProduct,
    onMutate: async (newProduct) => {
      await queryClient.cancelQueries({ queryKey: LIST_KEY })
      const previous = queryClient.getQueriesData({ queryKey: LIST_KEY })
      queryClient.setQueryData([...LIST_KEY, { page: 1 }], (old) =>
        old && {
          ...old,
          total: old.total + 1,
          products: [{ id: `temp-${Date.now()}`, ...newProduct }, ...old.products].slice(0, PAGE_SIZE),
        },
      )
      return { previous }
    },
    onError: (_err, _vars, context) => rollback(queryClient, context),
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    // products added in this session have a fake "temp-" id, so skip the server call for them
    mutationFn: (id) => (String(id).startsWith("temp-") ? Promise.resolve({ id }) : deleteProduct(id)),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: LIST_KEY })
      const previous = queryClient.getQueriesData({ queryKey: LIST_KEY })
      queryClient.setQueriesData({ queryKey: LIST_KEY }, (old) => {
        if (!old || !old.products.some((p) => p.id === id)) return old
        return { ...old, total: old.total - 1, products: old.products.filter((p) => p.id !== id) }
      })
      return { previous }
    },
    onError: (_err, _vars, context) => rollback(queryClient, context),
  })
}