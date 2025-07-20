import { ReactNode, useEffect } from "react";
import { SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation, Link } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <SidebarProvider defaultOpen>
      <LayoutContent>{children}</LayoutContent>
    </SidebarProvider>
  );
}

function LayoutContent({ children }: LayoutProps) {
  const { setOpen, state } = useSidebar();

  // Close sidebar when clicking buttons or links (except sidebar trigger)
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const clickedElement = target.closest('button, a, [role="button"]');
      
      // Don't close if clicking on sidebar trigger or elements within the sidebar
      const sidebar = document.querySelector('[data-sidebar="sidebar"]');
      const isWithinSidebar = sidebar && sidebar.contains(target);
      const isSidebarTrigger = target.closest('[data-sidebar="trigger"]') || 
                               clickedElement?.getAttribute('data-sidebar') === 'trigger';
      
      // Don't close sidebar if clicking within sidebar content or on sidebar navigation
      if (clickedElement && !isWithinSidebar && !isSidebarTrigger && state === 'expanded') {
        setOpen(false);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [setOpen, state]);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      
      <div className="flex-1 flex flex-col">
        {/* Header with sidebar trigger */}
        <header className="sticky top-0 z-40 h-36 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
          <div className="h-full px-4 flex items-center justify-between w-full">
            <SidebarTrigger />
            <div className="flex-1 flex justify-center">
              <Link to="/" onClick={() => setOpen(false)}>
                <img 
                  src="/lovable-uploads/3b975e2a-f203-4999-bafd-c8b168d9b400.png" 
                  alt="Lumen Care Group Logo" 
                  className="h-28 w-auto max-w-full cursor-pointer"
                />
              </Link>
            </div>
            <div className="w-8"></div> {/* Spacer to balance the trigger */}
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}