"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Users,
    Briefcase,
    Calendar,
    Mail,
    User,
    Settings,
    HelpCircle,
    LogOut
} from "lucide-react";

interface SidebarProps {
    className?: string; // Allow external layout to control width if needed, though we default to w-[300px]
}

export function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname();

    const links = [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, badge: null },
        { name: "Candidates", href: "/dashboard/candidates", icon: Users, badge: 47 },
        { name: "Offers", href: "/dashboard/offers", icon: Briefcase, badge: 3 },
        { name: "Interviews", href: "/dashboard/interviews", icon: Calendar, badge: null },
        { name: "Emails", href: "/dashboard/emails", icon: Mail, badge: null },
        { name: "Profile", href: "/dashboard/profile", icon: User, badge: null },
        { name: "Settings", href: "/dashboard/settings", icon: Settings, badge: null },
        { name: "FAQ", href: "/dashboard/faq", icon: HelpCircle, badge: null },
    ];

    return (
        <div className={cn("flex flex-col h-full bg-background border-r border-border shadow-sm transition-all duration-300", className)}>
            <div className="p-6 h-16 flex items-center border-b border-border">
                <span className="text-xl font-bold bg-linear-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                    HR Wave
                </span>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4">
                <nav className="grid gap-2">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all group",
                                    isActive
                                        ? "bg-[#1E3A8A] text-white shadow-md"
                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <Icon className={cn("h-5 w-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-accent-foreground")} />
                                    <span>{link.name}</span>
                                </div>
                                {link.badge && (
                                    <span className={cn(
                                        "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                                        isActive
                                            ? "bg-white text-[#1E3A8A]"
                                            : "bg-[#1E3A8A]/10 text-[#1E3A8A] dark:bg-white/20 dark:text-white"
                                    )}>
                                        {link.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="p-4 border-t border-border">
                <div className="rounded-xl bg-card p-4 shadow-sm border border-border/50">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="h-8 w-8 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                            JD
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium truncate">John Doe</p>
                            <p className="text-xs text-muted-foreground truncate">Admin Workspace</p>
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium text-center bg-secondary/50 py-1 rounded">Standard Plan</p>
                </div>
            </div>
        </div>
    );
}
