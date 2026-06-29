import { ProductCard } from "../components/product-card";
import { useGetListProducts } from "../hooks/use-products";

export function ProductsPage() {
  const { products, isLoading, error } = useGetListProducts();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Produk</h1>
        <p className="text-muted-foreground">Contoh fitur list + detail bergaya feature-based.</p>
      </div>

      {isLoading && <p className="text-muted-foreground">Memuat produk...</p>}
      {error && <p className="text-destructive">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
