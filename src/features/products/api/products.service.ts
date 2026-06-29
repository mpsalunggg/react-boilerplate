import { api } from "@/lib/api";
import { env } from "@/lib/env";

import { mockProducts } from "./products.mock";
import { productListSchema, productSchema, type Product } from "../schemas/product.schema";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const productsService = {
  getProducts: async (): Promise<Product[]> => {
    if (env.useMock) {
      await delay(400);
      return mockProducts;
    }
    const { data } = await api.get("/products");
    return productListSchema.parse(data);
  },

  getProduct: async (id: string): Promise<Product> => {
    if (env.useMock) {
      await delay(400);
      const product = mockProducts.find((p) => p.id === id);
      if (!product) throw new Error("Produk tidak ditemukan");
      return product;
    }
    const { data } = await api.get(`/products/${id}`);
    return productSchema.parse(data);
  },
};
