import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Search,
    Package,
    ChevronRight,
    Filter,
    Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const ordersData = [
    {
        id: "ORD-2024-001234",
        date: "Dec 9, 2024",
        supplier: "MedSupply Panjim",
        items: 8,
        total: 24850,
        status: "Out for Delivery",
        paymentStatus: "Paid",
    },
    {
        id: "ORD-2024-001230",
        date: "Dec 8, 2024",
        supplier: "Pharma Hub Margao",
        items: 12,
        total: 12450,
        status: "Delivered",
        paymentStatus: "Paid",
    },
    {
        id: "ORD-2024-001225",
        date: "Dec 5, 2024",
        supplier: "HealthCare Distributors",
        items: 5,
        total: 8200,
        status: "Processing",
        paymentStatus: "Pending",
    },
    {
        id: "ORD-2024-001220",
        date: "Dec 1, 2024",
        supplier: "MedSupply Panjim",
        items: 25,
        total: 45600,
        status: "Delivered",
        paymentStatus: "Paid",
    },
    {
        id: "ORD-2024-001215",
        date: "Nov 28, 2024",
        supplier: "Mapusa Meds",
        items: 3,
        total: 2100,
        status: "Cancelled",
        paymentStatus: "Refunded",
    },
];

export default function Orders() {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Delivered":
                return "bg-success/10 text-success";
            case "Out for Delivery":
                return "bg-accent/10 text-accent";
            case "Processing":
                return "bg-primary/10 text-primary";
            case "Cancelled":
                return "bg-destructive/10 text-destructive";
            default:
                return "bg-secondary text-muted-foreground";
        }
    };

    const filteredOrders = ordersData.filter((order) => {
        const matchesSearch =
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.supplier.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus =
            statusFilter === "all" || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border sticky top-0 z-20">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="icon" asChild>
                                <Link to="/dashboard">
                                    <ArrowLeft className="w-5 h-5" />
                                </Link>
                            </Button>
                            <div>
                                <h1 className="text-xl font-bold text-foreground">My Orders</h1>
                                <p className="text-sm text-muted-foreground">Track and manage your orders</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-6">
                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                            placeholder="Search by Order ID or Supplier..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-12 bg-card"
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-full md:w-[200px] h-12 bg-card">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="Delivered">Delivered</SelectItem>
                            <SelectItem value="Out for Delivery">Out for Delivery</SelectItem>
                            <SelectItem value="Processing">Processing</SelectItem>
                            <SelectItem value="Cancelled">Cancelled</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                    {filteredOrders.map((order, index) => (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-colors"
                        >
                            <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                                        <Package className="w-6 h-6 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="font-bold text-foreground">{order.id}</h3>
                                            <Badge className={getStatusColor(order.status)} variant="secondary">
                                                {order.status}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground mb-1">
                                            From: <span className="font-medium text-foreground">{order.supplier}</span>
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Placed on {order.date} • {order.items} Items
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 justify-between lg:justify-end">
                                    <div className="text-right">
                                        <p className="text-sm text-muted-foreground">Total Amount</p>
                                        <p className="text-lg font-bold text-foreground">₹{order.total.toLocaleString()}</p>
                                    </div>

                                    <div className="flex gap-2">
                                        {order.status !== "Cancelled" && (
                                            <Button variant="outline" size="icon">
                                                <Download className="w-4 h-4" />
                                            </Button>
                                        )}
                                        <Button asChild>
                                            <Link to={`/dashboard/orders/${order.id}`}>
                                                Track Order
                                                <ChevronRight className="w-4 h-4 ml-1" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
