import { Link, Outlet, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Warehouse,
    ShoppingCart,
    Package,
    FileText,
    Settings,
    LogOut,
    Bell,
    Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Warehouse, label: "Warehouses", href: "/dashboard/warehouses" },
    { icon: ShoppingCart, label: "Place Order", href: "/dashboard/order-placement" },
    { icon: Package, label: "Inventory", href: "/dashboard/inventory" },
    { icon: ShoppingCart, label: "Orders", href: "/dashboard/orders" },
    { icon: Package, label: "Products", href: "/dashboard/products" },
    { icon: FileText, label: "Invoices", href: "/dashboard/invoices" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout() {
    const location = useLocation();
    const { logout, user } = useAuth();

    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border fixed h-full z-30">
                <div className="p-6 border-b border-border">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                            <span className="text-primary-foreground font-bold text-lg">G</span>
                        </div>
                        <span className="text-xl font-bold text-foreground">
                            T.O.G
                        </span>
                    </Link>
                </div>

                <nav className="flex-1 p-4 overflow-y-auto">
                    <ul className="space-y-2">
                        {sidebarItems.map((item) => {
                            const isActive = location.pathname === item.href;
                            return (
                                <li key={item.label}>
                                    <Link
                                        to={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                                            isActive
                                                ? "bg-primary text-primary-foreground"
                                                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                        )}
                                    >
                                        <item.icon className="w-5 h-5" />
                                        {item.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="p-4 border-t border-border">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors w-full"
                    >
                        <LogOut className="w-5 h-5" />
                        Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 lg:ml-64">
                {/* Header */}
                <header className="bg-card border-b border-border sticky top-0 z-20">
                    <div className="flex items-center justify-between px-6 py-4">
                        <div className="flex items-center gap-4 flex-1">
                            <div className="relative flex-1 max-w-md hidden md:block">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <Input
                                    placeholder="Search..."
                                    className="pl-10 h-11 bg-secondary border-0"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="relative p-2 rounded-lg hover:bg-secondary">
                                <Bell className="w-5 h-5 text-muted-foreground" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
                            </button>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                                    <span className="text-primary-foreground font-semibold">
                                        {user?.name?.charAt(0) || "U"}
                                    </span>
                                </div>
                                <div className="hidden md:block">
                                    <p className="text-sm font-medium text-foreground">{user?.name || "User"}</p>
                                    <p className="text-xs text-muted-foreground text-right">{user?.role || "pharmacy"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <Outlet />
            </main>
        </div>
    );
}
