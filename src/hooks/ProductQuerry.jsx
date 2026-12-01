import { useState } from "react";
import { RefreshCcw } from "lucide-react";
import { useProducts } from "./useProducts";
import { useDeleteProduct } from "./useProductMutations";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";
import ProductsPage from "../components/ProductsPage";
import Pagination from "../components/Pagination";

export const ProductQuerry = () => {
    const [page, setPage] = useState(1)
    const { data, isPending, isError, error, isFetching, isPlaceholderData, refetch, totalPages } = useProducts(page)
    const deleteMutation = useDeleteProduct()

    const changePage = (p) => {
        setPage(p)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    if (isPending) return <LoadingPage layout="products" title="Loading Products">
        Please wait while we are Loading the products.
    </LoadingPage>
    if (isError) return <ErrorPage error={error} refresh={refetch} />

    return (
        <>
        {isFetching && <RefreshCcw />}
        <div className={isPlaceholderData ? "opacity-60 transition-opacity" : "transition-opacity"}>
            <ProductsPage products={data} onDelete={(id) => deleteMutation.mutate(id)} />
        </div>
        <Pagination page={page} totalPages={totalPages} onPageChange={changePage} disabled={isPlaceholderData} />
        </>
    )
}