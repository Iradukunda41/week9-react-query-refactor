import { useQuery } from "@tanstack/react-query";
import LoadingPage from "../pages/LoadingPage";
import { fetchProduct } from "../api/product";
import ErrorPage from "../pages/ErrorPage";
import { RefreshCcw } from "lucide-react";
import PageDetails from "../components/PageDetails";

export default function ProductQuerryId({ id }) {
  const {
    data: product,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["products", "detail", id],
    queryFn: ({ signal }) => fetchProduct(id, { signal }),
  });

  if (isPending) return <LoadingPage layout="details" title="Loading Products">
        Please wait while we are Loading the products.
      </LoadingPage>

  if (isError) return <ErrorPage error={error} refresh={refetch} />;

  return (
    <>
    {isFetching && <RefreshCcw />}
    <PageDetails product={product} />
    </>
  )
}