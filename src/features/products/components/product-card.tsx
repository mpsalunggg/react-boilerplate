import { Link } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

import type { Product } from "../schemas/product.schema";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.id}`} className="block">
      <Card className="hover:border-primary h-full transition-colors">
        <CardHeader>
          <CardTitle className="text-base">{product.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-muted-foreground line-clamp-2 text-sm">{product.description}</p>
          <p className="font-semibold">{formatCurrency(product.price)}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
