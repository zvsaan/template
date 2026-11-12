import { Section } from "@/components/common/Panel"
import { Avatar, Badge, Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "@/components/ui"
import { rupiah } from "@/lib/format"
import { VARIAN_PENGGUNA, VARIAN_PROYEK } from "@/lib/status"
import { listProjects } from "@/services/projects"
import { listUsers } from "@/services/users"

export async function TableBasicDemo() {
  const [users, projects] = await Promise.all([listUsers(), listProjects()])

  return (
    <div className="space-y-5">
      <Section title="Tabel dengan Avatar">
        <TableContainer className="rounded-none border-0 shadow-none">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pengguna</TableHead>
                <TableHead>Peran</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.slice(0, 5).map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar name={u.nama} size="sm" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-fg">{u.nama}</p>
                        <p className="text-[11px] text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{u.role.nama}</TableCell>
                  <TableCell><Badge variant={VARIAN_PENGGUNA[u.status]} size="sm">{u.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Section>

      <Section title="Tabel Bergaris (striped) & Total">
        <div className="overflow-x-auto rounded-xl border border-slate-200/70 dark:border-line">
          <table className="w-full text-sm">
            <thead className="bg-[var(--accent-50)] text-[11px] font-bold uppercase text-slate-600 dark:bg-surface-hover dark:text-fg-secondary">
              <tr>
                <th className="px-4 py-3 text-left">Proyek</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-right">Anggaran</th>
                <th className="px-4 py-3 text-right">Terpakai</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr key={p.id} className={i % 2 ? "bg-slate-50/70 dark:bg-white/[0.02]" : ""}>
                  <td className="px-4 py-2.5 font-medium text-slate-800 dark:text-fg">{p.nama}</td>
                  <td className="px-4 py-2.5"><Badge variant={VARIAN_PROYEK[p.status]} size="sm">{p.status}</Badge></td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{rupiah(p.anggaran)}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums">{rupiah(p.terpakai)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t-2 border-slate-200 font-bold dark:border-line">
              <tr>
                <td className="px-4 py-3" colSpan={2}>Total</td>
                <td className="px-4 py-3 text-right tabular-nums">{rupiah(projects.reduce((t, p) => t + p.anggaran, 0))}</td>
                <td className="px-4 py-3 text-right tabular-nums">{rupiah(projects.reduce((t, p) => t + p.terpakai, 0))}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Section>
    </div>
  )
}
