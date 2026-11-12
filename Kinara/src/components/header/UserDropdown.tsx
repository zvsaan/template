"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleHelp, LogOut, Settings, UserRound } from "lucide-react";
import { Dropdown } from "@/components/ui/dropdown/Dropdown";
import Avatar from "@/components/ui/avatar/Avatar";
import { siteConfig } from "@/config/site";

const menu = [
  { label: "Edit profil", href: "/profile", icon: UserRound },
  { label: "Pengaturan akun", href: "/profile", icon: Settings },
  { label: "Bantuan", href: "/blank", icon: CircleHelp },
];

export default function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = siteConfig;
  const close = () => setIsOpen(false);

  return (
    <div className="relative">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((v) => !v);
        }}
        className="dropdown-toggle flex items-center gap-3 rounded-lg border border-gray-200 bg-white/80 px-3 py-2 text-sm font-medium text-gray-700 shadow-theme-xs transition-colors hover:border-(--color-primary) hover:bg-(--color-primary-light) dark:border-(--color-primary)/15 dark:bg-white/4 dark:text-gray-300 dark:hover:border-(--color-primary)/30 dark:hover:bg-(--color-primary)/10"
      >
        <Avatar src={user.avatar} name={user.name} size="sm" status="online" />
        <span className="hidden text-left md:block">
          <span className="block text-sm font-medium text-gray-900 dark:text-white">{user.name}</span>
          <span className="block text-xs text-gray-500 dark:text-gray-400">{user.role}</span>
        </span>
        <svg className="h-4 w-4 text-(--color-primary)" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
        </svg>
      </button>

      <Dropdown
        isOpen={isOpen}
        onClose={close}
        className="absolute right-0 mt-2 w-[280px] max-w-[calc(100vw-1.5rem)] rounded-xl border border-(--color-primary-light) bg-white shadow-theme-lg dark:border-(--color-primary)/15 dark:bg-gray-dark"
      >
        <div className="border-b border-gray-200 p-4 dark:border-gray-800">
          <p className="font-semibold text-gray-900 dark:text-white">{user.name}</p>
          <p className="mt-1 truncate text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
          <span className="mt-3 inline-flex rounded-full bg-(--color-primary-light) px-2.5 py-1 text-xs font-semibold text-(--color-primary)">
            {user.role}
          </span>
        </div>
        <div className="space-y-1 border-b border-gray-200 p-2 dark:border-gray-800">
          {menu.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              onClick={close}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
            >
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </div>
        <div className="p-2">
          <Link
            href="/signin"
            onClick={close}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
          >
            <LogOut className="h-4 w-4" /> Keluar
          </Link>
        </div>
      </Dropdown>
    </div>
  );
}
