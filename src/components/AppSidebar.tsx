import { Home, Users, Briefcase, MessageCircle, Heart } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Home", url: "/", icon: Home },
  { title: "Supported Living", url: "/supported-living", icon: Heart },
  { title: "Recruitment & Staffing", url: "/recruitment", icon: Briefcase },
  { title: "Contact Us", url: "/contact", icon: MessageCircle },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => {
    if (path === "/" && currentPath === "/") return true;
    if (path !== "/" && currentPath.startsWith(path)) return true;
    return false;
  };

  const isCollapsed = state === "collapsed";

  return (
    <Sidebar className="border-r border-border bg-card/50 backdrop-blur-sm">
      <SidebarHeader className="p-6 border-b border-border">
        <div className="flex items-center justify-center">
          <img 
            src="/lovable-uploads/3b975e2a-f203-4999-bafd-c8b168d9b400.png" 
            alt="Lumen Care Group Logo" 
            className={`transition-all duration-300 ${
              isCollapsed ? "h-12 w-auto" : "h-24 w-auto max-w-full"
            }`}
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="p-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={isActive(item.url)}
                    size="lg"
                    className={`w-full justify-start transition-all duration-200 rounded-lg ${
                      isActive(item.url)
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "hover:bg-primary/20 hover:border hover:border-primary hover:text-primary"
                    }`}
                  >
                    <NavLink to={item.url} className="flex items-center">
                      <item.icon className="h-5 w-5" />
                      {!isCollapsed && <span className="ml-3 font-medium">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}