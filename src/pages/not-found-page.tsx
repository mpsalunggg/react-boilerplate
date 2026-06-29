import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="bg-background flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">Halaman yang Anda cari tidak ditemukan.</p>
      <Button asChild>
        <Link to="/dashboard">Kembali ke Dashboard</Link>
      </Button>
    </div>
  );
}
