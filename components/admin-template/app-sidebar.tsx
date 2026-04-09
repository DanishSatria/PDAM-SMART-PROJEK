"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { items } from "@/app/admin/admin_menus";
import Link from "next/link";
import { Droplet, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function AppSidebar() {
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    localStorage.clear();
    router.push("/sign-in");
  };

  return (
    <Sidebar className="border-r border-white/10 bg-slate-900/80 backdrop-blur-xl">
      <SidebarHeader className="border-b border-white/10 px-4 py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="hover:bg-white/5">
              <span className="flex items-center gap-2 text-white font-semibold">
                <Droplet className="w-5 h-5 text-cyan-400" />
                PDAM Smart
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-400 text-xs uppercase tracking-wider">
            Administrator
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="text-slate-300 hover:bg-white/10 hover:text-white transition">
                    <Link href={item.url}>
                      <item.icon className="w-5 h-5 text-cyan-400" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {/* Logout item terpisah */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild className="text-red-400 hover:bg-red-500/10 hover:text-red-300 transition">
                  <button onClick={handleLogout} className="w-full flex items-center gap-2">
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}