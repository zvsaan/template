"use client";

import Label from "@/components/form/Label";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import Combobox from "@/components/ui/combobox/Combobox";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/context/ToastContext";
import {
  projectCategories,
  projects as initialProjects,
  projectStatuses,
  type Project,
  type ProjectStatus,
} from "@/data/projects";
import { cn } from "@/utils";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import Pagination from "./Pagination";

type SortKey = "name" | "project" | "status" | "budget" | "deadline";
type FormState = Omit<Project, "id" | "image" | "budget"> & { budget: string };

const PAGE_SIZES = [5, 10, 20];
const statusColor = {
  Active: "success",
  Pending: "warning",
  Cancel: "error",
} as const;
const emptyForm: FormState = {
  name: "",
  role: "",
  project: "",
  category: projectCategories[0],
  status: "Active",
  budget: "",
  deadline: "2026-12-31",
};

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const inputClass =
  "h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90";

/**
 * Tabel lengkap: cari, filter, urutkan, pilih banyak baris, hapus massal,
 * tambah/ubah lewat modal, export CSV, dan pagination.
 * Pintasan: "/" fokus ke pencarian, "N" tambah data.
 */
export default function DataTable() {
  const toast = useToast();
  const searchParams = useSearchParams();
  const searchRef = useRef<HTMLInputElement>(null);

  const [rows, setRows] = useState<Project[]>(initialProjects);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({
    key: "deadline",
    dir: 1,
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [editing, setEditing] = useState<Project | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [confirmIds, setConfirmIds] = useState<number[] | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter(
        (r) =>
          (status === "all" || r.status === status) &&
          (category === "all" || r.category === category) &&
          `${r.name} ${r.role} ${r.project}`.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        const x = a[sort.key];
        const y = b[sort.key];
        return (x < y ? -1 : x > y ? 1 : 0) * sort.dir;
      });
  }, [rows, query, status, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);
  const allVisibleSelected =
    visible.length > 0 && visible.every((r) => selected.has(r.id));

  const openForm = (row: Project | "new") => {
    setEditing(row);
    setForm(row === "new" ? emptyForm : { ...row, budget: String(row.budget) });
  };

  // Pintasan keyboard + buka form dari command palette (?new=1).
  useEffect(() => {
    if (searchParams.get("new")) openForm("new");
    const onKey = (e: KeyboardEvent) => {
      const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(
        (e.target as HTMLElement).tagName,
      );
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        openForm("new");
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchParams]);

  const toggleSort = (key: SortKey) =>
    setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : 1 }));

  const toggleRow = (id: number) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAll = () =>
    setSelected((s) => {
      const next = new Set(s);
      visible.forEach((r) =>
        allVisibleSelected ? next.delete(r.id) : next.add(r.id),
      );
      return next;
    });

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const budget = Number(form.budget) || 0;
    if (editing === "new") {
      const id = Math.max(0, ...rows.map((r) => r.id)) + 1;
      setRows((r) => [
        { ...form, budget, id, image: "/images/user/user-17.jpg" },
        ...r,
      ]);
      toast(`"${form.project}" added`);
    } else if (editing) {
      setRows((r) =>
        r.map((row) =>
          row.id === editing.id ? { ...row, ...form, budget } : row,
        ),
      );
      toast(`"${form.project}" updated`);
    }
    setEditing(null);
  };

  const remove = () => {
    if (!confirmIds) return;
    setRows((r) => r.filter((row) => !confirmIds.includes(row.id)));
    setSelected(new Set());
    toast(`${confirmIds.length} project(s) deleted`, "error");
    setConfirmIds(null);
  };

  const exportCsv = () => {
    const head = [
      "Name",
      "Role",
      "Project",
      "Category",
      "Status",
      "Budget",
      "Deadline",
    ];
    const lines = filtered.map((r) =>
      [r.name, r.role, r.project, r.category, r.status, r.budget, r.deadline]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([[head.join(","), ...lines].join("\n")], {
      type: "text/csv",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "projects.csv";
    a.click();
    URL.revokeObjectURL(a.href);
    toast(`${filtered.length} rows exported`, "info");
  };

  const SortHeader = ({ label, k }: { label: string; k: SortKey }) => (
    <th className="px-4 py-3 text-start">
      <button
        onClick={() => toggleSort(k)}
        className="inline-flex items-center gap-1 text-theme-xs font-medium text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white/90"
      >
        {label}
        <span className={cn("text-[10px]", sort.key !== k && "opacity-30")}>
          {sort.key === k && sort.dir === -1 ? "▼" : "▲"}
        </span>
      </button>
    </th>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center lg:justify-between dark:border-gray-800">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <div className="relative sm:w-72">
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search projects..."
              aria-label="Search projects"
              className={cn(inputClass, "pe-10")}
            />
            <kbd className="absolute inset-e-3 top-1/2 -translate-y-1/2 rounded border border-gray-200 px-1.5 text-theme-xs text-gray-400 dark:border-gray-700">
              /
            </kbd>
          </div>
          <Combobox
            className="sm:w-44"
            value={status}
            onChange={(v) => {
              setStatus(v);
              setPage(1);
            }}
            searchPlaceholder="Search status..."
            options={[
              { value: "all", label: "All status" },
              ...projectStatuses.map((s) => ({ value: s, label: s })),
            ]}
          />
          <Combobox
            className="sm:w-48"
            value={category}
            onChange={(v) => {
              setCategory(v);
              setPage(1);
            }}
            searchPlaceholder="Search category..."
            options={[
              { value: "all", label: "All categories" },
              ...projectCategories.map((c) => ({ value: c, label: c })),
            ]}
          />
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={exportCsv}>
            Export CSV
          </Button>
          <Button size="sm" onClick={() => openForm("new")}>
            + Add project
            <kbd className="rounded bg-white/20 px-1.5 text-theme-xs">N</kbd>
          </Button>
        </div>
      </div>

      {/* Aksi massal */}
      {selected.size > 0 && (
        <div className="flex animate-pop-in items-center justify-between gap-3 border-b border-gray-100 bg-brand-25 px-4 py-2.5 text-sm dark:border-gray-800 dark:bg-brand-500/10">
          <span className="font-medium text-gray-800 dark:text-white/90">
            {selected.size} selected
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setSelected(new Set())}
              className="rounded-lg px-3 py-1.5 text-gray-600 hover:bg-white dark:text-gray-300 dark:hover:bg-white/5"
            >
              Clear
            </button>
            <button
              onClick={() => setConfirmIds([...selected])}
              className="rounded-lg bg-error-500 px-3 py-1.5 font-medium text-white hover:bg-error-600"
            >
              Delete selected
            </button>
          </div>
        </div>
      )}

      {/* Tabel */}
      <div className="max-w-full overflow-x-auto">
        <table className="min-w-full whitespace-nowrap">
          <thead className="border-b border-gray-100 dark:border-gray-800">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={toggleAll}
                  aria-label="Select all on page"
                  className="h-4 w-4 rounded accent-brand-500"
                />
              </th>
              <SortHeader label="User" k="name" />
              <SortHeader label="Project" k="project" />
              <SortHeader label="Status" k="status" />
              <SortHeader label="Budget" k="budget" />
              <SortHeader label="Deadline" k="deadline" />
              <th className="px-4 py-3 text-end text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {visible.map((r) => (
              <tr
                key={r.id}
                className={cn(
                  "transition-colors hover:bg-gray-50 dark:hover:bg-white/2",
                  selected.has(r.id) && "bg-brand-25/60 dark:bg-brand-500/5",
                )}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(r.id)}
                    onChange={() => toggleRow(r.id)}
                    aria-label={`Select ${r.project}`}
                    className="h-4 w-4 rounded accent-brand-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex min-w-max items-center gap-3">
                    <Image
                      width={36}
                      height={36}
                      src={r.image}
                      alt={r.name}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                    <div>
                      <span className="block text-theme-sm font-medium text-gray-800 dark:text-white/90">
                        {r.name}
                      </span>
                      <span className="block text-theme-xs text-gray-500 dark:text-gray-400">
                        {r.role}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="block text-theme-sm text-gray-800 dark:text-white/90">
                    {r.project}
                  </span>
                  <span className="block text-theme-xs text-gray-500 dark:text-gray-400">
                    {r.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Badge size="sm" color={statusColor[r.status]}>
                    {r.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-theme-sm text-gray-700 tabular-nums dark:text-gray-300">
                  {money(r.budget)}
                </td>
                <td className="px-4 py-3 text-theme-sm text-gray-500 tabular-nums dark:text-gray-400">
                  {r.deadline}
                </td>
                <td className="px-4 py-3 text-end whitespace-nowrap">
                  <button
                    onClick={() => openForm(r)}
                    className="rounded-lg px-2.5 py-1.5 text-theme-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setConfirmIds([r.id])}
                    className="rounded-lg px-2.5 py-1.5 text-theme-sm text-error-500 hover:bg-error-50 dark:hover:bg-error-500/10"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!visible.length && (
          <div className="px-4 py-16 text-center">
            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
              No projects found
            </p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try another keyword or reset the filters.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setStatus("all");
                setCategory("all");
              }}
              className="mt-4 text-sm font-medium text-brand-500 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-4 py-3 sm:flex-row dark:border-gray-800">
        <div className="flex items-center gap-2 text-theme-sm text-gray-500 dark:text-gray-400">
          <span>Rows</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="h-8 rounded-lg border border-gray-200 bg-transparent px-2 dark:border-gray-700 dark:bg-gray-900"
          >
            {PAGE_SIZES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <span>
            {filtered.length ? (current - 1) * pageSize + 1 : 0}–
            {Math.min(current * pageSize, filtered.length)} of {filtered.length}
          </span>
        </div>
        <Pagination
          currentPage={current}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

      {/* Form tambah / ubah */}
      <Modal
        isOpen={editing !== null}
        onClose={() => setEditing(null)}
        className="m-4 max-w-xl"
      >
        <form onSubmit={save} className="p-6 sm:p-8">
          <h4 className="text-xl font-semibold text-gray-800 dark:text-white/90">
            {editing === "new" ? "Add project" : "Edit project"}
          </h4>
          <p className="mt-1 mb-6 text-sm text-gray-500 dark:text-gray-400">
            Fill in the details below, then save.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Name</Label>
              <input
                required
                autoFocus
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <Label>Role</Label>
              <input
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Project</Label>
              <input
                required
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <Label>Category</Label>
              <Combobox
                value={form.category}
                onChange={(v) => setForm({ ...form, category: v })}
                options={projectCategories.map((c) => ({ value: c, label: c }))}
              />
            </div>
            <div>
              <Label>Status</Label>
              <Combobox
                value={form.status}
                onChange={(v) =>
                  setForm({ ...form, status: v as ProjectStatus })
                }
                options={projectStatuses.map((s) => ({ value: s, label: s }))}
              />
            </div>
            <div>
              <Label>Budget ($)</Label>
              <input
                required
                type="number"
                min={0}
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <Label>Deadline</Label>
              <input
                required
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-3">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setEditing(null)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save
            </Button>
          </div>
        </form>
      </Modal>

      {/* Konfirmasi hapus */}
      <Modal
        isOpen={confirmIds !== null}
        onClose={() => setConfirmIds(null)}
        showCloseButton={false}
        className="m-4 max-w-md"
      >
        <div className="p-6 text-center sm:p-8">
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Delete{" "}
            {confirmIds?.length === 1
              ? "this project"
              : `${confirmIds?.length} projects`}
            ?
          </h4>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            This action can&apos;t be undone.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setConfirmIds(null)}
            >
              Cancel
            </Button>
            <button
              autoFocus
              onClick={remove}
              className="rounded-lg bg-error-500 px-4 py-3 text-sm font-medium text-white hover:bg-error-600"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
