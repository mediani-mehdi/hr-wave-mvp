export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[
                    { title: "Total Employees", value: "128", change: "+12% from last month", color: "from-blue-500/20 to-blue-600/5", border: "border-blue-500/20", iconColor: "text-blue-500" },
                    { title: "Active Projects", value: "14", change: "+2 new this week", color: "from-purple-500/20 to-purple-600/5", border: "border-purple-500/20", iconColor: "text-purple-500" },
                    { title: "Upcoming Events", value: "3", change: "Within 7 days", color: "from-emerald-500/20 to-emerald-600/5", border: "border-emerald-500/20", iconColor: "text-emerald-500" },
                    { title: "Pending Requests", value: "9", change: "Requires attention", color: "from-amber-500/20 to-amber-600/5", border: "border-amber-500/20", iconColor: "text-amber-500" },
                ].map((stat, i) => (
                    <div key={i} className={`rounded-xl border ${stat.border} bg-linear-to-br ${stat.color} p-6 shadow-sm relative overflow-hidden group hover:shadow-md transition-all`}>
                        <div className="flex flex-col gap-1 relative z-10">
                            <span className="text-sm font-medium text-muted-foreground">{stat.title}</span>
                            <span className="text-3xl font-bold">{stat.value}</span>
                            <span className="text-xs text-muted-foreground/80 mt-1">{stat.change}</span>
                        </div>
                        <div className={`absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-current opacity-10 blur-2xl ${stat.iconColor} group-hover:opacity-20 transition-opacity`}></div>
                    </div>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 rounded-xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-semibold mb-4">Employee Overview</h3>
                    <div className="h-[200px] flex items-center justify-center text-muted-foreground bg-secondary/30 rounded-lg border border-dashed border-border">
                        Chart Placeholder
                    </div>
                </div>
                <div className="col-span-3 rounded-xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-semibold mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-xs font-medium">JD</div>
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">New leave request</p>
                                    <p className="text-xs text-muted-foreground">John Doe • 2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
