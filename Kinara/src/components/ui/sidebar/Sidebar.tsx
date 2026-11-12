"use client";

import React, { useState, ReactNode } from "react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

export type SidebarChild = {
  label: string;
  href?: string;
  badge?: string | number;
  disabled?: boolean;
  disabledReason?: string;
  children?: SidebarChild[]; // grandchild
};

export type SidebarItem = {
  label: string;
  href?: string;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
  disabledReason?: string;
  children?: SidebarChild[];
};

export type SidebarGroup = {
  title?: string;
  items: SidebarItem[];
  /** render the group as a collapsible accordion (LAINNYA pattern) */
  collapsible?: boolean;
  /** initial open state for a collapsible group */
  defaultOpen?: boolean;
};

interface SidebarProps {
  groups: SidebarGroup[];
  activePath?: string;
  collapsed?: boolean;
  logo?: ReactNode;
  footer?: ReactNode;
  onNavigate?: (href: string) => void;
  className?: string;
}

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg className={`h-5 w-5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

function isActive(path = "", href?: string, activeHref?: string) {
  if (!href) return false;
  if (activeHref) return href === activeHref;
  if (href === "/") return path === "/";
  return path === href || path.startsWith(href + "/");
}

function collectHrefs(groups: SidebarGroup[]) {
  const hrefs: string[] = [];
  const visitChildren = (children?: SidebarChild[]) => {
    children?.forEach((child) => {
      if (!child.disabled && child.href) hrefs.push(child.href);
      visitChildren(child.children);
    });
  };
  groups.forEach((group) => group.items.forEach((item) => {
    if (!item.disabled && item.href) hrefs.push(item.href);
    visitChildren(item.children);
  }));
  return hrefs;
}

function resolveActiveHref(path: string, groups: SidebarGroup[]) {
  return collectHrefs(groups)
    .filter((href) => href === "/" ? path === "/" : path === href || path.startsWith(href + "/"))
    .sort((a, b) => b.length - a.length)[0];
}

function hasActiveDescendant(path: string, children?: SidebarChild[], activeHref?: string): boolean {
  if (!children) return false;
  return children.some((c) => (!c.disabled && isActive(path, c.href, activeHref)) || hasActiveDescendant(path, c.children, activeHref));
}

function itemHasActive(path: string, item: SidebarItem, activeHref?: string): boolean {
  return (!item.disabled && isActive(path, item.href, activeHref)) || hasActiveDescendant(path, item.children, activeHref);
}

function groupHasActive(path: string, items: SidebarItem[], activeHref?: string): boolean {
  return items.some((i) => itemHasActive(path, i, activeHref));
}

function activeItemKey(path: string, groups: SidebarGroup[], activeHref?: string) {
  for (let groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
    const group = groups[groupIndex];
    for (let itemIndex = 0; itemIndex < group.items.length; itemIndex += 1) {
      const item = group.items[itemIndex];
      if (item.children?.length && itemHasActive(path, item, activeHref)) {
        return `${groupIndex}-${itemIndex}`;
      }
    }
  }
  return null;
}

// ── Badge kecil ──
const MiniBadge = ({ value }: { value: string | number }) => (
  <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-(--color-primary-light) px-1.5 text-[10px] font-semibold text-(--color-primary)">
    {value === "soon" ? "Nanti" : value}
  </span>
);

// ── Grandchild / Child renderer ──
const ChildNode: React.FC<{
  node: SidebarChild;
  path: string;
  depth: number;
  activeHref?: string;
  onNavigate?: (href: string) => void;
}> = ({ node, path, depth, activeHref, onNavigate }) => {
  const active = !node.disabled && isActive(path, node.href, activeHref);
  const hasKids = !!node.children?.length;
  const [open, setOpen] = useState(hasActiveDescendant(path, node.children, activeHref));

  if (hasKids) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="menu-dropdown-item menu-dropdown-item-inactive group w-full"
        >
          <span className="truncate">{node.label}</span>
          <span className="menu-item-arrow menu-item-arrow-inactive ml-auto">
            <ChevronIcon open={open} />
          </span>
        </button>
        {open && (
          <div className="mt-1 space-y-1 pl-4">
            {node.children!.map((c, i) => (
              <ChildNode key={i} node={c} path={path} depth={depth + 1} activeHref={activeHref} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </div>
    );
  }

  if (node.disabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={node.disabledReason ?? `${node.label} belum aktif`}
        className="menu-dropdown-item w-full cursor-not-allowed text-left opacity-55 text-gray-500 dark:text-gray-500"
      >
        <span className="truncate">{node.label}</span>
        <MiniBadge value={node.badge ?? "Nanti"} />
      </button>
    );
  }

  return (
    <Link
      href={node.href || "#"}
      onClick={() => node.href && onNavigate?.(node.href)}
      className={[
        "menu-dropdown-item group",
        active ? "menu-dropdown-item-active" : "menu-dropdown-item-inactive",
      ].join(" ")}
    >
      <span className="truncate">{node.label}</span>
      {node.badge !== undefined && <MiniBadge value={node.badge} />}
    </Link>
  );
};

// ── Top-level item ──
const ItemNode: React.FC<{
  item: SidebarItem;
  path: string;
  collapsed: boolean;
  itemKey: string;
  openKey: string | null;
  activeHref?: string;
  onToggle: (key: string) => void;
  onNavigate?: (href: string) => void;
  hideIcon?: boolean;
}> = ({ item, path, collapsed, itemKey, openKey, activeHref, onToggle, onNavigate, hideIcon = false }) => {
  const hasKids = !!item.children?.length;
  const active = (!item.disabled && isActive(path, item.href, activeHref)) || hasActiveDescendant(path, item.children, activeHref);
  const open = openKey === itemKey;

  const baseRow = "menu-item group";

  if (hasKids && !collapsed) {
    return (
      <div>
        <button
          type="button"
          onClick={() => onToggle(itemKey)}
          className={[
            baseRow,
            active ? "menu-item-active" : "menu-item-inactive",
          ].join(" ")}
        >
          {!hideIcon && item.icon && <span className="shrink-0">{item.icon}</span>}
          <span className="truncate">{item.label}</span>
          {item.badge !== undefined && <MiniBadge value={item.badge} />}
          <span
            className={[
              "menu-item-arrow",
              active ? "menu-item-arrow-active" : "menu-item-arrow-inactive",
              item.badge !== undefined ? "ml-1" : "ml-auto",
            ].join(" ")}
          >
            <ChevronIcon open={open} />
          </span>
        </button>
        {open && (
          <div className="mt-2 space-y-1 pl-4">
            {item.children!.map((c, i) => (
              <ChildNode key={i} node={c} path={path} depth={1} activeHref={activeHref} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </div>
    );
  }

  if (item.disabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={collapsed ? item.label : item.disabledReason ?? `${item.label} belum aktif`}
        className={[
          baseRow,
        collapsed ? "justify-center" : "",
        "cursor-not-allowed opacity-55 text-gray-500 dark:text-gray-500",
      ].join(" ")}
      >
        {!hideIcon && item.icon && <span className="shrink-0">{item.icon}</span>}
        {!collapsed && <span className="truncate">{item.label}</span>}
        {!collapsed && <MiniBadge value={item.badge ?? "Nanti"} />}
      </button>
    );
  }

  // leaf / collapsed
  return (
    <Link
      href={item.href || "#"}
      onClick={() => item.href && onNavigate?.(item.href)}
      title={collapsed ? item.label : undefined}
      className={[
        baseRow,
        collapsed ? "justify-center" : "",
        active ? "menu-item-active" : "menu-item-inactive",
      ].join(" ")}
    >
      {!hideIcon && item.icon && <span className="shrink-0">{item.icon}</span>}
      {!collapsed && <span className="truncate">{item.label}</span>}
      {!collapsed && item.badge !== undefined && <MiniBadge value={item.badge} />}
    </Link>
  );
};

const GroupGridIcon = () => (
  <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5A1.5 1.5 0 015.5 4h3A1.5 1.5 0 0110 5.5v3A1.5 1.5 0 018.5 10h-3A1.5 1.5 0 014 8.5v-3zM14 5.5A1.5 1.5 0 0115.5 4h3A1.5 1.5 0 0120 5.5v3A1.5 1.5 0 0118.5 10h-3A1.5 1.5 0 0114 8.5v-3zM4 15.5A1.5 1.5 0 015.5 14h3A1.5 1.5 0 0110 15.5v3A1.5 1.5 0 018.5 20h-3A1.5 1.5 0 014 18.5v-3zM14 15.5A1.5 1.5 0 0115.5 14h3a1.5 1.5 0 011.5 1.5v3a1.5 1.5 0 01-1.5 1.5h-3a1.5 1.5 0 01-1.5-1.5v-3z" />
  </svg>
);

// Collapsible "LAINNYA"-style group: a toggle row whose chevron expands the
// group's items into an indented accordion. Auto-opens if a descendant is active.
const CollapsibleGroup: React.FC<{
  group: SidebarGroup;
  path: string;
  collapsed: boolean;
  groupIndex: number;
  openKey: string | null;
  activeHref?: string;
  onToggle: (key: string) => void;
  onNavigate?: (href: string) => void;
}> = ({ group, path, collapsed, groupIndex, openKey, activeHref, onToggle, onNavigate }) => {
  const active = groupHasActive(path, group.items, activeHref);
  const [open, setOpen] = useState(group.defaultOpen ?? false);
  const isOpen = open || active;

  if (collapsed) {
    // Collapsed rail: drop the header chrome, show the icons inline.
    return (
      <div className="space-y-1">
        {group.items.map((item, ii) => (
          <ItemNode
            key={ii}
            item={item}
            path={path}
            collapsed={collapsed}
            itemKey={`${groupIndex}-${ii}`}
            openKey={openKey}
            activeHref={activeHref}
            onToggle={onToggle}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={[
          "menu-item group",
          active || isOpen ? "menu-item-active" : "menu-item-inactive",
        ].join(" ")}
      >
        <GroupGridIcon />
        <span className="truncate">{group.title ?? "Lainnya"}</span>
        <span className={`menu-item-arrow ml-auto ${active || isOpen ? "menu-item-arrow-active" : "menu-item-arrow-inactive"}`}>
          <ChevronIcon open={isOpen} />
        </span>
      </button>
      {isOpen && (
        <div className="mt-2 space-y-1 overflow-hidden pl-4">
          {group.items.map((item, ii) => (
            <ItemNode
              key={ii}
              item={item}
              path={path}
              collapsed={collapsed}
              itemKey={`${groupIndex}-${ii}`}
              openKey={openKey}
              activeHref={activeHref}
              onToggle={onToggle}
              onNavigate={onNavigate}
              hideIcon
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({
  groups,
  activePath = "",
  collapsed = false,
  logo,
  footer,
  onNavigate,
  className = "",
}) => {
  const activeHref = resolveActiveHref(activePath, groups);
  const routeOpenKey = activeItemKey(activePath, groups, activeHref);
  const [openOverride, setOpenOverride] = useState<{ path: string; key: string | null } | null>(null);
  const openKey = openOverride?.path === activePath ? openOverride.key : routeOpenKey;

  const handleToggle = (key: string) => {
    setOpenOverride({ path: activePath, key: openKey === key ? null : key });
  };

  return (
    <aside
      className={twMerge(
        "flex h-full min-h-0 flex-col bg-(--sidebar-bg,var(--surface-card)) px-5 text-gray-900 transition-all duration-300 dark:bg-gray-900 dark:text-gray-100",
        collapsed ? "w-22.5" : "w-72.5",
        className,
      )}
    >
      {logo && (
        <div className={`flex py-8 ${collapsed ? "justify-center" : "justify-start"}`}>{logo}</div>
      )}

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-8 no-scrollbar">
        <div className="flex flex-col gap-4">
          {groups.map((group, gi) => {
            if (group.collapsible) {
              return (
                <div key={gi}>
                  {group.title && !collapsed && (
                    <p className="mb-4 flex text-xs uppercase leading-5 text-(--text-muted)">
                      {group.title}
                    </p>
                  )}
                  <CollapsibleGroup
                    group={group}
                    path={activePath}
                    collapsed={collapsed}
                    groupIndex={gi}
                    openKey={openKey}
                    activeHref={activeHref}
                    onToggle={handleToggle}
                    onNavigate={onNavigate}
                  />
                </div>
              );
            }
            return (
              <div key={gi}>
                {group.title && !collapsed && (
                  <p className="mb-4 flex text-xs uppercase leading-5 text-(--text-muted)">
                    {group.title}
                  </p>
                )}
                <div className="flex flex-col gap-4">
                  {group.items.map((item, ii) => (
                    <ItemNode
                      key={ii}
                      item={item}
                      path={activePath}
                      collapsed={collapsed}
                      itemKey={`${gi}-${ii}`}
                      openKey={openKey}
                      activeHref={activeHref}
                      onToggle={handleToggle}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              </div>
            );
          })}
          {footer && !collapsed ? footer : null}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
