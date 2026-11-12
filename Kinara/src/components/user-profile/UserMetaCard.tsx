"use client";

import { Pencil } from "lucide-react";
import Avatar from "@/components/ui/avatar/Avatar";
import Button from "@/components/ui/button/Button";
import { siteConfig } from "@/config/site";

const sosial = ["Facebook", "X", "LinkedIn", "Instagram"];

export default function UserMetaCard({ onEdit }: { onEdit: () => void }) {
  const { user } = siteConfig;

  return (
    <div className="rounded-2xl border border-(--border-default) p-5 lg:p-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex w-full flex-col items-center gap-6 xl:flex-row">
          <Avatar src={user.avatar} name={user.name} size="xl" status="online" />
          <div className="text-center xl:text-left">
            <h4 className="mb-2 text-lg font-semibold text-(--text-heading)">{user.name}</h4>
            <div className="flex flex-col items-center gap-1 text-sm text-(--text-caption) xl:flex-row xl:gap-3">
              <span>{user.role}</span>
              <span className="hidden h-3.5 w-px bg-(--border-strong) xl:block" />
              <span>Jakarta, Indonesia</span>
            </div>
          </div>
          <div className="flex items-center gap-2 xl:ml-auto">
            {sosial.map((s) => (
              <span
                key={s}
                className="flex h-11 items-center justify-center rounded-full border border-(--border-default) px-4 text-xs font-medium text-(--text-body)"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <Button variant="outline" size="sm" startIcon={<Pencil className="h-4 w-4" />} onClick={onEdit}>
          Edit
        </Button>
      </div>
    </div>
  );
}
