import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Search,
    Filter,
    Download,
    Package,
    AlertTriangle,
    Calendar,
    TrendingDown,
    TrendingUp,
    RefreshCw,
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
import { toast } from "sonner";

interface Batch {
    batchNo: string;
    expiry: string;
    stock: number;
    price: number;
    mrp: number;
}

interface InventoryItem {
    id: number;
    name: string;
    brand: string;
    form: string;
    packSize: string;
    category: string;
    batches: Batch[];
    reorderLevel: number;
    gst: number;
    hsn: string;
}

const inventoryData: InventoryItem[] = [
    {
        id: 1,
        name: "Paracetamol 500mg",
        brand: "Dolo",
        form: "Tablet",
        packSize: "15 tablets",
        category: "Tablets",
        batches: [
            { batchNo: "B001", expiry: "2025-03-15", stock: 150, price: 32.5, mrp: 38.0 },
            { batchNo: "B002", expiry: "2025-06-20", stock: 300, price: 32.5, mrp: 38.0 },
            { batchNo: "B003", expiry: "2025-09-10", stock: 200, price: 32.5, mrp: 38.0 },
        ],
        reorderLevel: 100,
        gst: 12,
        hsn: "30049099",
    },
    {
        id: 2,
        name: "Amoxicillin 250mg",
        brand: "Mox",
        form: "Capsule",
        packSize: "10 capsules",
        category: "Tablets",
        batches: [
            { batchNo: "A101", expiry: "2025-02-28", stock: 80, price: 85.0, mrp: 100.0 },
            { batchNo: "A102", expiry: "2025-05-15", stock: 200, price: 85.0, mrp: 100.0 },
        ],
        reorderLevel: 150,
        gst: 12,
        hsn: "30041000",
    },
    {
        id: 3,
        name: "Cough Syrup",
        brand: "Benadryl",
        form: "Syrup",
        packSize: "100ml",
        category: "Syrups",
        batches: [{ batchNo: "C201", expiry: "2025-04-10", stock: 120, price: 95.0, mrp: 115.0 }],
        reorderLevel: 80,
        gst: 18,
        hsn: "30049099",
    },
    {
        id: 4,
        name: "Omeprazole 20mg",
        brand: "Omez",
        form: "Capsule",
        packSize: "15 capsules",
        category: "Tablets",
        batches: [{ batchNo: "O301", expiry: "2025-09-30", stock: 350, price: 68.0, mrp: 80.0 }],
        reorderLevel: 200,
        gst: 12,
        hsn: "30049099",
    },
    {
        id: 5,
        name: "Cetirizine 10mg",
        brand: "Cetzine",
        form: "Tablet",
        packSize: "10 tablets",
        category: "Tablets",
        batches: [
            { batchNo: "CZ01", expiry: "2025-01-20", stock: 45, price: 28.0, mrp: 35.0 },
            { batchNo: "CZ02", expiry: "2025-11-15", stock: 475, price: 28.0, mrp: 35.0 },
        ],
        reorderLevel: 100,
        gst: 12,
        hsn: "30049099",
    },
    {
        id: 6,
        name: "Insulin Injection",
        brand: "Lantus",
        form: "Injection",
        packSize: "3ml",
        category: "Injections",
        batches: [{ batchNo: "IN01", expiry: "2025-02-15", stock: 25, price: 850.0, mrp: 950.0 }],
        reorderLevel: 50,
        gst: 5,
        hsn: "30043100",
    },
];

const categories = ["All Categories", "Tablets", "Syrups", "Injections", "OTC"];

export default function InventoryManagement() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [stockFilter, setStockFilter] = useState("all");

    const getStockLevel = (item: InventoryItem) => {
        const totalStock = item.batches.reduce((sum, batch) => sum + batch.stock, 0);
        if (totalStock === 0) return "out";
        if (totalStock < item.reorderLevel * 0.5) return "low";
        if (totalStock < item.reorderLevel) return "medium";
        return "high";
    };

    const getStockLevelColor = (level: string) => {
        switch (level) {
            case "out":
                return "bg-destructive/10 text-destructive";
            case "low":
                return "bg-destructive/10 text-destructive";
            case "medium":
                return "bg-accent/10 text-accent";
            case "high":
                return "bg-success/10 text-success";
            default:
                return "";
        }
    };

    const getStockLevelLabel = (level: string) => {
        switch (level) {
            case "out":
                return "Out of Stock";
            case "low":
                return "Low Stock";
            case "medium":
                return "Medium Stock";
            case "high":
                return "In Stock";
            default:
                return "";
        }
    };

    const isExpiringSoon = (expiryDate: string) => {
        const expiry = new Date(expiryDate);
        const today = new Date();
        const monthsToExpiry = (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30);
        return monthsToExpiry < 3;
    };

    const filteredInventory = inventoryData.filter((item) => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.brand.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
            selectedCategory === "All Categories" || item.category === selectedCategory;
        const stockLevel = getStockLevel(item);
        const matchesStock =
            stockFilter === "all" ||
            (stockFilter === "low" && (stockLevel === "low" || stockLevel === "out")) ||
            (stockFilter === "expiring" &&
                item.batches.some((batch) => isExpiringSoon(batch.expiry)));

        return matchesSearch && matchesCategory && matchesStock;
    });

    const exportToCSV = () => {
        toast.success("Inventory exported to CSV");
    };

    const handleReorder = (itemName: string) => {
        toast.success(`Reorder initiated for ${itemName}`);
    };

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
                                <h1 className="text-xl font-bold text-foreground">Inventory Management</h1>
                                <p className="text-sm text-muted-foreground">
                                    Track stock levels and batch expiry
                                </p>
                            </div>
                        </div>

                        <Button onClick={exportToCSV} variant="outline">
                            <Download className="w-4 h-4 mr-2" />
                            Export CSV
                        </Button>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card rounded-xl p-4 border border-border"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <Package className="w-8 h-8 text-primary" />
                            <TrendingUp className="w-5 h-5 text-success" />
                        </div>
                        <p className="text-2xl font-bold text-foreground">
                            {inventoryData.length}
                        </p>
                        <p className="text-sm text-muted-foreground">Total Products</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-card rounded-xl p-4 border border-border"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <AlertTriangle className="w-8 h-8 text-destructive" />
                            <TrendingDown className="w-5 h-5 text-destructive" />
                        </div>
                        <p className="text-2xl font-bold text-foreground">
                            {inventoryData.filter((item) => getStockLevel(item) === "low" || getStockLevel(item) === "out").length}
                        </p>
                        <p className="text-sm text-muted-foreground">Low Stock Items</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-card rounded-xl p-4 border border-border"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <Calendar className="w-8 h-8 text-accent" />
                            <AlertTriangle className="w-5 h-5 text-accent" />
                        </div>
                        <p className="text-2xl font-bold text-foreground">
                            {inventoryData.filter((item) =>
                                item.batches.some((batch) => isExpiringSoon(batch.expiry))
                            ).length}
                        </p>
                        <p className="text-sm text-muted-foreground">Expiring Soon</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-card rounded-xl p-4 border border-border"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <RefreshCw className="w-8 h-8 text-primary" />
                        </div>
                        <p className="text-2xl font-bold text-foreground">
                            {inventoryData.reduce((sum, item) => sum + item.batches.length, 0)}
                        </p>
                        <p className="text-sm text-muted-foreground">Total Batches</p>
                    </motion.div>
                </div>

                {/* Filters */}
                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                            placeholder="Search by product name or brand..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-12 bg-card"
                        />
                    </div>

                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="w-full lg:w-[200px] h-12 bg-card">
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map((cat) => (
                                <SelectItem key={cat} value={cat}>
                                    {cat}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select value={stockFilter} onValueChange={setStockFilter}>
                        <SelectTrigger className="w-full lg:w-[200px] h-12 bg-card">
                            <SelectValue placeholder="Stock Filter" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Stock Levels</SelectItem>
                            <SelectItem value="low">Low Stock Only</SelectItem>
                            <SelectItem value="expiring">Expiring Soon</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Inventory Table */}
                <div className="space-y-4">
                    {filteredInventory.map((item, index) => {
                        const totalStock = item.batches.reduce((sum, batch) => sum + batch.stock, 0);
                        const stockLevel = getStockLevel(item);
                        const sortedBatches = [...item.batches].sort(
                            (a, b) => new Date(a.expiry).getTime() - new Date(b.expiry).getTime()
                        );

                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-card rounded-2xl border border-border overflow-hidden"
                            >
                                {/* Product Header */}
                                <div className="p-6 border-b border-border">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-4 flex-1">
                                            <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center">
                                                <Package className="w-6 h-6 text-muted-foreground/30" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h3 className="font-semibold text-foreground text-lg">{item.name}</h3>
                                                    <Badge className={getStockLevelColor(stockLevel)}>
                                                        {getStockLevelLabel(stockLevel)}
                                                    </Badge>
                                                    {stockLevel === "low" || stockLevel === "out" ? (
                                                        <Badge variant="destructive">
                                                            <AlertTriangle className="w-3 h-3 mr-1" />
                                                            Reorder Needed
                                                        </Badge>
                                                    ) : null}
                                                </div>
                                                <p className="text-sm text-muted-foreground mb-2">
                                                    {item.brand} • {item.form} • {item.packSize}
                                                </p>
                                                <div className="flex gap-2">
                                                    <Badge variant="secondary" className="text-xs">
                                                        {item.category}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        GST: {item.gst}%
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        HSN: {item.hsn}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        Total Stock: {totalStock}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        Reorder Level: {item.reorderLevel}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleReorder(item.name)}
                                            disabled={stockLevel === "high"}
                                        >
                                            <RefreshCw className="w-4 h-4 mr-2" />
                                            Reorder
                                        </Button>
                                    </div>
                                </div>

                                {/* Batch Details - FEFO Order */}
                                <div className="p-6 bg-secondary/10">
                                    <p className="text-sm font-medium text-muted-foreground mb-3">
                                        Batches (FEFO Order):
                                    </p>
                                    <div className="space-y-2">
                                        {sortedBatches.map((batch) => {
                                            const expiringSoon = isExpiringSoon(batch.expiry);
                                            const expiryDate = new Date(batch.expiry);
                                            const daysToExpiry = Math.floor(
                                                (expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                                            );

                                            return (
                                                <div
                                                    key={batch.batchNo}
                                                    className={cn(
                                                        "flex items-center justify-between p-4 rounded-xl border",
                                                        expiringSoon
                                                            ? "bg-destructive/5 border-destructive/20"
                                                            : "bg-card border-border"
                                                    )}
                                                >
                                                    <div className="flex items-center gap-4 flex-1">
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="font-medium text-foreground">
                                                                    Batch: {batch.batchNo}
                                                                </span>
                                                                {expiringSoon && (
                                                                    <Badge variant="destructive" className="text-xs">
                                                                        <AlertTriangle className="w-3 h-3 mr-1" />
                                                                        Expires in {daysToExpiry} days
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                                <span className="flex items-center gap-1">
                                                                    <Calendar className="w-4 h-4" />
                                                                    Exp: {expiryDate.toLocaleDateString()}
                                                                </span>
                                                                <span>Stock: {batch.stock} units</span>
                                                                <span>Price: ₹{batch.price}</span>
                                                                <span>MRP: ₹{batch.mrp}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-semibold text-foreground">
                                                            Value: ₹{(batch.stock * batch.price).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {filteredInventory.length === 0 && (
                    <div className="text-center py-12">
                        <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                        <p className="text-lg font-medium text-foreground mb-2">No products found</p>
                        <p className="text-sm text-muted-foreground">
                            Try adjusting your search or filter criteria
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
