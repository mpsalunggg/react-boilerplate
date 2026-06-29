import { Link, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

import { useGetDetailProduct } from "../hooks/use-products";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { product, isLoading, error } = useGetDetailProduct(id ?? "");

  return (
    <div className="space-y-4">
      <Button asChild variant="ghost" size="sm">
        <Link to="/products">← Kembali ke daftar</Link>
      </Button>

      {isLoading && <p className="text-muted-foreground">Memuat produk...</p>}
      {error && <p className="text-destructive">{error}</p>}

      {product && (
        <Card>
          <CardHeader>
            <CardTitle>{product.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground">{product.description}</p>
            <p className="text-xl font-semibold">{formatCurrency(product.price)}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
