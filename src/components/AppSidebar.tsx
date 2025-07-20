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
              isCollapsed ? "h-10 w-auto" : "h-20 w-auto max-w-full"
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
                    className={`w-full justify-start h-12 ${
                      isActive(item.url)
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <NavLink to={item.url} className="flex items-center">
                      <item.icon className={`${isCollapsed ? "h-5 w-5" : "h-5 w-5 mr-3"}`} />
                      {!isCollapsed && <span className="font-medium">{item.title}</span>}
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