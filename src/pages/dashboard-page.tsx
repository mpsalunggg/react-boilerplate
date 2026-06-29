import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/features/auth";

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground">Halaman terproteksi — hanya untuk yang sudah login.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Selamat datang{user ? `, ${user.name}` : ""}</CardTitle>
          <CardDescription>Data pengguna dari store auth.</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="bg-muted overflow-x-auto rounded-md p-4 text-sm">
            {JSON.stringify(user, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
