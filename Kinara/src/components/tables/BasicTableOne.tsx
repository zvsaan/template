import Avatar, { AvatarGroup } from "@/components/ui/avatar/Avatar";
import Badge from "@/components/ui/badge/Badge";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import { pengguna, type StatusPengguna } from "@/data/users";
import { formatRupiah } from "@/lib/format";

const warnaStatus: Record<StatusPengguna, "success" | "warning" | "error"> = {
  Aktif: "success",
  Pending: "warning",
  Nonaktif: "error",
};

const kolom = ["Pengguna", "Proyek", "Tim", "Status", "Anggaran"];

export default function BasicTableOne() {
  return (
    <div className="overflow-hidden rounded-xl border border-(--border-default)">
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-(--border-light)">
            <TableRow>
              {kolom.map((k) => (
                <TableCell key={k} isHeader className="px-5 py-3 text-start text-theme-xs font-medium text-(--text-caption)">
                  {k}
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-(--border-light)">
            {pengguna.slice(0, 5).map((u) => (
              <TableRow key={u.id}>
                <TableCell className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar src={u.avatar} name={u.nama} />
                    <div>
                      <p className="text-theme-sm font-medium text-(--text-heading)">{u.nama}</p>
                      <span className="text-theme-xs text-(--text-caption)">{u.peran}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-5 py-4 text-theme-sm text-(--text-body)">{u.proyek}</TableCell>
                <TableCell className="px-5 py-4">
                  <AvatarGroup size="xs" avatars={u.tim.map((name) => ({ name }))} />
                </TableCell>
                <TableCell className="px-5 py-4">
                  <Badge size="sm" color={warnaStatus[u.status]}>{u.status}</Badge>
                </TableCell>
                <TableCell className="px-5 py-4 text-theme-sm tabular-nums text-(--text-body)">{formatRupiah(u.anggaran)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
