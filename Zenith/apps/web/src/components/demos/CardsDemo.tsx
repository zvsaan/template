import { FolderKanban, ShoppingBag, Users, Wallet } from "lucide-react"

import { StatCard, StatGrid } from "@/components/common/StatCard"
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CollapsibleCard, StatTile } from "@/components/ui"

export function CardsDemo() {
  return (
    <div className="space-y-5">
      <StatGrid>
        <StatCard icon={Wallet} tone="emerald" label="Pendapatan" value="Rp 416 jt" caption="+22% dari bulan lalu" />
        <StatCard icon={ShoppingBag} label="Pesanan" value="11" caption="bulan ini" />
        <StatCard icon={Users} tone="violet" label="Klien" value="12" caption="11 aktif" />
        <StatCard icon={FolderKanban} tone="amber" label="Proyek" value="5/10" caption="berjalan" />
      </StatGrid>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Pengunjung" value="7.880" icon={Users} color="blue" trend={{ value: "+8%", direction: "up" }} sparkline={[40, 52, 48, 61, 58, 70, 78]} />
        <StatTile label="Konversi" value="3,4%" icon={ShoppingBag} color="emerald" trend={{ value: "+0,6%", direction: "up" }} sparkline={[2.1, 2.4, 2.8, 2.6, 3.0, 3.2, 3.4]} />
        <StatTile label="Refund" value="2" icon={Wallet} color="rose" trend={{ value: "-1", direction: "down" }} sparkline={[5, 4, 4, 3, 3, 2, 2]} />
        <StatTile label="Tiket Terbuka" value="9" icon={FolderKanban} color="amber" sparkline={[12, 10, 11, 9, 10, 8, 9]} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Card variant="panel" padding="lg">
          <CardHeader>
            <CardTitle>Kartu Standar</CardTitle>
            <CardDescription>Judul, isi, dan footer.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-fg-secondary">Gunakan untuk mengelompokkan konten yang berhubungan.</p>
          </CardContent>
          <CardFooter>
            <Button size="sm">Aksi</Button>
          </CardFooter>
        </Card>
        <Card variant="glass" padding="lg" hoverable>
          <CardHeader>
            <CardTitle>Kartu Glass</CardTitle>
            <CardDescription>Latar transparan dengan efek blur.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-fg-secondary">Arahkan kursor untuk efek hover.</p>
          </CardContent>
        </Card>
        <CollapsibleCard title="Kartu Lipat" description="Klik judul untuk membuka/menutup.">
          <p className="text-sm text-slate-600 dark:text-fg-secondary">Konten tambahan yang tidak selalu perlu terlihat.</p>
        </CollapsibleCard>
      </div>
    </div>
  )
}
