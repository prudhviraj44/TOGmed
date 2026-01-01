import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Search,
    MapPin,
    Clock,
    Star,
    ChevronRight,
    Phone,
    Mail,
    Filter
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

const warehousesData = [
    {
        id: 1,
        name: "MedSupply Panjim",
        distance: "2.3 km",
        address: "18 June Road, Panjim, Goa",
        categories: ["Tablets", "Syrups", "Injections"],
        rating: 4.8,
        reviews: 124,
        deliveryTime: "30-45 min",
        status: "Open",
        minOrder: 500,
        phone: "+91 98765 43210",
    },
    {
        id: 2,
        name: "Pharma Hub Margao",
        distance: "4.1 km",
        address: "Market Road, Margao, Goa",
        categories: ["OTC", "Tablets", "Medical Devices"],
        rating: 4.6,
        reviews: 89,
        deliveryTime: "45-60 min",
        status: "Open",
        minOrder: 1000,
        phone: "+91 98765 43211",
    },
    {
        id: 3,
        name: "HealthCare Distributors",
        distance: "5.8 km",
        address: "Industrial Estate, Verna, Goa",
        categories: ["Bulk Orders", "Hospital Supplies"],
        rating: 4.9,
        reviews: 256,
        deliveryTime: "60-90 min",
        status: "Open",
        minOrder: 5000,
        phone: "+91 98765 43212",
    },
    {
        id: 4,
        name: "Mapusa Meds",
        distance: "12.5 km",
        address: "Mapusa Market, Mapusa, Goa",
        categories: ["Generic Medicines", "Ayurvedic"],
        rating: 4.3,
        reviews: 56,
        deliveryTime: "Next Day",
        status: "Closed",
        minOrder: 500,
        phone: "+91 98765 43213",
    },
];

export default function Warehouses() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedSort, setSelectedSort] = useState("recommended");

    const filteredWarehouses = warehousesData.filter(
        (w) =>
            w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            w.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
                                <h1 className="text-xl font-bold text-foreground">Warehouses / Distributors</h1>
                                <p className="text-sm text-muted-foreground">Find suppliers near you</p>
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
                            placeholder="Search by name or location..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-12 bg-card"
                        />
                    </div>
                    <Select value={selectedSort} onValueChange={setSelectedSort}>
                        <SelectTrigger className="w-full md:w-[200px] h-12 bg-card">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="recommended">Recommended</SelectItem>
                            <SelectItem value="rating">Rating: High to Low</SelectItem>
                            <SelectItem value="time">Delivery Time</SelectItem>
                            <SelectItem value="distance">Distance</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Warehouses List */}
                <div className="grid gap-6">
                    {filteredWarehouses.map((warehouse, index) => (
                        <motion.div
                            key={warehouse.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-card rounded-2xl border border-border p-6 hover:border-primary/50 transition-colors"
                        >
                            <div className="flex flex-col lg:flex-row gap-6">
                                <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex items-center gap-3">
                                            <h2 className="text-xl font-bold text-foreground">{warehouse.name}</h2>
                                            <Badge variant={warehouse.status === "Open" ? "default" : "secondary"}>
                                                {warehouse.status}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-1 bg-secondary/50 px-2 py-1 rounded-lg">
                                            <Star className="w-4 h-4 fill-accent text-accent" />
                                            <span className="font-bold text-foreground">{warehouse.rating}</span>
                                            <span className="text-xs text-muted-foreground">({warehouse.reviews})</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                                        <MapPin className="w-4 h-4" />
                                        <span className="text-sm">{warehouse.address}</span>
                                        <span className="text-xs bg-secondary px-2 py-0.5 rounded-full">
                                            {warehouse.distance}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {warehouse.categories.map((cat) => (
                                            <Badge key={cat} variant="secondary">
                                                {cat}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-6 text-sm text-foreground">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-muted-foreground" />
                                            <span>{warehouse.deliveryTime}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-muted-foreground">Min Order:</span>
                                            <span className="font-semibold">₹{warehouse.minOrder}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3 justify-center min-w-[200px]">
                                    <Button className="w-full" size="lg" asChild>
                                        <Link to="/dashboard/products">
                                            View Products
                                            <ChevronRight className="w-4 h-4 ml-1" />
                                        </Link>
                                    </Button>
                                    <div className="flex gap-2">
                                        <Button variant="outline" className="flex-1">
                                            <Phone className="w-4 h-4" />
                                        </Button>
                                        <Button variant="outline" className="flex-1">
                                            <Mail className="w-4 h-4" />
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
