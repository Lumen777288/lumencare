import { Home, Users, Briefcase, MessageCircle, Heart } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, useSidebar } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";

const items = [{
  title: "Home",
  url: "/",
  icon: Home
}, {
  title: "Supported Living",
  url: "/supported-living",
  icon: Heart
}, {
  title: "Recruitment & Staffing",
  url: "/recruitment",
  icon: Briefcase
}, {
  title: "Contact Us",
  url: "/contact",
  icon: MessageCircle
}];

export function AppSidebar() {
  const {
    state,
    setOpen,
    open,
    setOpenMobile
  } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const currentPath = location.pathname;
  
  const isActive = (path: string) => {
    if (path === "/" && currentPath === "/") return true;
    if (path !== "/" && currentPath.startsWith(path)) return true;
    return false;
  };
  
  const isCollapsed = state === "collapsed";
  
  const handleNavClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    // Close sidebar on both mobile and desktop
    if (isMobile) {
      setOpenMobile(false);
    } else {
      setOpen(false);
    }
    // Small delay to ensure sidebar closes before navigation
    setTimeout(() => {
      navigate(url);
    }, 100);
  };

  return <Sidebar className="border-r border-border bg-card/50 backdrop-blur-sm">
      <SidebarContent className="p-4 mt-36">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {items.map(item => <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton isActive={isActive(item.url)} size="lg" className={`w-full justify-start transition-all duration-200 rounded-lg ${isActive(item.url) ? "!bg-primary !text-primary-foreground shadow-lg" : "hover:bg-primary/20 hover:border hover:border-primary hover:text-primary"}`} onClick={(e) => handleNavClick(e, item.url)}>
                    <item.icon className="h-5 w-5" />
                    <span className="ml-3 font-medium">{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>;
}