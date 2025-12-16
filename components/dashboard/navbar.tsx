"use client";

import { UserButton } from "@clerk/nextjs";
import { ModeToggle } from "@/components/mode-toggle";
import { Search, Bell } from "lucide-react";

export function Navbar() {
    return (
        <header className="h-16 border-b border-border bg-background/95 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-10 transition-all duration-300 shadow-sm">
            <div className="flex items-center gap-4 w-1/3">
                <div className="relative group w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="w-full h-9 pl-10 pr-4 rounded-full bg-secondary/50 border border-transparent focus:bg-background focus:border-primary/20 hover:border-border transition-all outline-none text-sm placeholder:text-muted-foreground/70"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors group">
                    <Bell className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background"></span>
                </button>

                <div className="h-6 w-px bg-border mx-1"></div>

                <ModeToggle />
                <UserButton
                    afterSignOutUrl="/"
                    appearance={{
                        elements: {
                            avatarBox: "h-9 w-9 ring-2 ring-background hover:ring-primary/20 transition-all"
                        }
                    }}
                />
            </div>
        </header>
    );
}
