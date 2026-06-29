import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  description: z.string(),
});

export const productListSchema = z.array(productSchema);

export type Product = z.infer<typeof productSchema>;
