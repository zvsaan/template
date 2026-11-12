import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function SidebarWidget() {
  return (
    <div className="mx-auto mb-4 w-full max-w-60 rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/3">
      <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">{siteConfig.name}</h3>
      <p className="mb-4 text-theme-sm text-gray-500 dark:text-gray-400">{siteConfig.tagline}</p>
      <Link
        href="/design-system"
        className="block rounded-lg bg-(--color-primary) p-3 text-theme-sm font-medium text-white transition-colors hover:bg-(--color-primary-hover)"
      >
        Lihat Design System
      </Link>
    </div>
  );
}
