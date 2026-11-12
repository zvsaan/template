import Link from "next/link";
import { siteConfig } from "@/config/site";

/** Logo teks + lettermark. Warna mengikuti palet aktif (--color-primary). */
export default function Logo({ collapsed }: { collapsed?: boolean }) {
  return (
    <Link
      href="/"
      className={`flex min-w-0 items-center ${collapsed ? "justify-center" : "gap-2.5"}`}
      aria-label={siteConfig.name}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--color-primary) text-lg font-extrabold text-white shadow-theme-xs">
        {siteConfig.name.charAt(0)}
      </span>
      {!collapsed && (
        <span className="min-w-0 truncate text-[20px] font-extrabold leading-none text-(--text-heading)">
          {siteConfig.name}
        </span>
      )}
    </Link>
  );
}
