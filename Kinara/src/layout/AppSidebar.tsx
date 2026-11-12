"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/context/SidebarContext";
import Sidebar from "@/components/ui/sidebar/Sidebar";
import Logo from "@/components/common/Logo";
import { navigation } from "@/config/navigation";
import SidebarWidget from "./SidebarWidget";

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered, toggleMobileSidebar } = useSidebar();
  const pathname = usePathname();

  const isSidebarOpen = isExpanded || isHovered || isMobileOpen;
  const collapsed = !isSidebarOpen;

  return (
    <div
      className={`fixed left-0 top-0 z-50 mt-16 h-[calc(100vh-4rem)] transition-all duration-300 ease-in-out lg:mt-0 lg:h-screen ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Sidebar
        className={`h-full border-r border-(--border-default) ${isSidebarOpen ? "w-72.5" : "w-22.5"}`}
        groups={navigation}
        activePath={pathname}
        collapsed={collapsed}
        logo={<Logo collapsed={collapsed} />}
        footer={!collapsed ? <SidebarWidget /> : undefined}
        onNavigate={() => {
          if (isMobileOpen) toggleMobileSidebar();
        }}
      />
    </div>
  );
};

export default AppSidebar;
