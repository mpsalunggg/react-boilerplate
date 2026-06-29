import { useQuery } from "@tanstack/react-query";

import { productsService } from "../api/products.service";

const productKeys = {
  all: ["products"] as const,
  detail: (id: string) => ["products", id] as const,
};

export function useGetListProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: productKeys.all,
    queryFn: productsService.getProducts,
  });

  return {
    products: data ?? [],
    isLoading,
    error: error instanceof Error ? error.message : null,
  };
}

export function useGetDetailProduct(id: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productsService.getProduct(id),
    enabled: !!id,
  });

  return {
    product: data ?? null,
    isLoading,
    error: error instanceof Error ? error.message : null,
  };
}
