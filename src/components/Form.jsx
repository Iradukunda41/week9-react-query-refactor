import { useAddProduct } from "../hooks/useProductMutations"

export default function Form() {
  const mutation = useAddProduct()

  function handleSubmit(e) {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget))
    mutation.mutate({ ...values, price: Number(values.price) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 backdrop:blur-sm bg-white/30 p-4 rounded-md shadow-md gap-4">
      <input className="border space-y-4" name="title" placeholder="Title" required />
      <input className="border space-y-4" name="price" type="number" placeholder="Price" required />
      <button type="submit" disabled={mutation.isPending}>Add product</button>
      {mutation.isError && <p role="alert" className="text-red-600">{mutation.error.message}</p>}
      {mutation.isSuccess && <p role="status" className="text-green-700">Added “{mutation.data.title}”</p>}
    </form>
  )
}