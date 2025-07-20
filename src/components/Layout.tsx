import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Header with sidebar trigger */}
          <header className="sticky top-0 z-40 h-24 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft w-64">
            <div className="h-full px-4 flex items-center justify-between w-full">
              <SidebarTrigger />
              <div className="flex-1 flex justify-center">
                <img 
                  src="/lovable-uploads/3b975e2a-f203-4999-bafd-c8b168d9b400.png" 
                  alt="Lumen Care Group Logo" 
                  className="h-16 w-auto max-w-full"
                />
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
    </SidebarProvider>
  );
}