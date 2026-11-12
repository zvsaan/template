"use client";

import { navItems, othersItems } from "@/data/navigation";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/utils";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

type Command = {
  id: string;
  label: string;
  group: string;
  run: () => void;
};

/** Ctrl/⌘ + K: lompat ke halaman mana pun atau jalankan aksi cepat. */
export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("sidebar");
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const commands = useMemo<Command[]>(() => {
    const pages = [...navItems, ...othersItems].flatMap((nav) =>
      nav.subItems
        ? nav.subItems.map((sub) => ({
            id: sub.path,
            label: `${t(`items.${nav.key}`)} / ${t(`items.${sub.key}`)}`,
            path: sub.path,
          }))
        : [{ id: nav.path!, label: t(`items.${nav.key}`), path: nav.path! }],
    );
    return [
      ...pages.map((p) => ({
        id: p.id,
        label: p.label,
        group: "Pages",
        run: () => router.push(p.path),
      })),
      {
        id: "theme",
        label: "Toggle dark mode",
        group: "Actions",
        run: toggleTheme,
      },
      {
        id: "add",
        label: "Add new project",
        group: "Actions",
        run: () => router.push("/data-tables?new=1"),
      },
    ];
  }, [t, router, toggleTheme]);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  if (!open) return null;

  const run = (c: Command) => {
    onClose();
    c.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[active]) {
      run(filtered[active]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-999999 flex items-start justify-center px-4 pt-[12vh]">
      <div
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-label="Command palette"
        className="relative w-full max-w-xl animate-pop-in overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-theme-xl dark:border-gray-800 dark:bg-gray-900"
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Type a page or action..."
          className="h-14 w-full border-b border-gray-100 bg-transparent px-5 text-sm text-gray-800 outline-hidden placeholder:text-gray-400 dark:border-gray-800 dark:text-white/90"
        />
        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.map((c, i) => (
            <li key={c.id}>
              {(i === 0 || filtered[i - 1].group !== c.group) && (
                <p className="px-3 pt-2 pb-1 text-theme-xs font-medium text-gray-400 uppercase">
                  {c.group}
                </p>
              )}
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => run(c)}
                className={cn(
                  "w-full rounded-lg px-3 py-2.5 text-start text-sm text-gray-700 dark:text-gray-300",
                  i === active && "bg-gray-100 dark:bg-white/5",
                )}
              >
                {c.label}
              </button>
            </li>
          ))}
          {!filtered.length && (
            <li className="px-3 py-8 text-center text-sm text-gray-400">
              No results found
            </li>
          )}
        </ul>
        <div className="flex gap-4 border-t border-gray-100 px-5 py-2.5 text-theme-xs text-gray-400 dark:border-gray-800">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
