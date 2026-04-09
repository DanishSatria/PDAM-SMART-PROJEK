import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import CustomerSidebar from "@/components/customer-template/customer-sidebar";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex w-full overflow-hidden">
            <SidebarProvider>
                <CustomerSidebar />
                <main className="flex-1 overflow-y-auto">
                    <SidebarTrigger />
                    {children}
                </main>
            </SidebarProvider>
        </div>
    );
}