import { Sidebar } from "@/components/dashboard/sidebar";
import { Navbar } from "@/components/dashboard/navbar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen overflow-hidden bg-muted/20">
            <div className="hidden md:block w-[300px] shrink-0">
                <Sidebar />
            </div>
            <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
                    <div className="mx-auto max-w-6xl w-full h-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
