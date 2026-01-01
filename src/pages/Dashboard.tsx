import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Warehouse,
  ShoppingCart,
  Package,
  MapPin,
  ChevronRight,
  TrendingUp,
  Clock,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nearbyWarehouses = [
  {
    id: 1,
    name: "MedSupply Panjim",
    distance: "2.3 km",
    address: "18 June Road, Panjim",
    categories: ["Tablets", "Syrups", "Injections"],
    rating: 4.8,
    deliveryTime: "30-45 min",
  },
  {
    id: 2,
    name: "Pharma Hub Margao",
    distance: "4.1 km",
    address: "Market Road, Margao",
    categories: ["OTC", "Tablets", "Medical Devices"],
    rating: 4.6,
    deliveryTime: "45-60 min",
  },
  {
    id: 3,
    name: "HealthCare Distributors",
    distance: "5.8 km",
    address: "Industrial Estate, Verna",
    categories: ["Bulk Orders", "Hospital Supplies"],
    rating: 4.9,
    deliveryTime: "60-90 min",
  },
];

const recentOrders = [
  { id: "ORD-001", status: "Delivered", amount: "₹12,450", date: "Dec 8, 2024" },
  { id: "ORD-002", status: "Out for Delivery", amount: "₹8,200", date: "Dec 9, 2024" },
  { id: "ORD-003", status: "Processing", amount: "₹24,800", date: "Dec 9, 2024" },
];

export default function Dashboard() {
  const [selectedWarehouse, setSelectedWarehouse] = useState<number | null>(null);

  return (
    <div className="p-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Good Morning, User 👋
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your orders today.
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Today's Orders", value: "12", change: "+20%", icon: ShoppingCart },
          { label: "Pending Delivery", value: "4", change: "", icon: Package },
          { label: "Monthly Spend", value: "₹1.2L", change: "+12%", icon: TrendingUp },
          { label: "Saved Items", value: "28", change: "", icon: Star },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-2xl p-6 border border-border"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              {stat.change && (
                <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                  {stat.change}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Nearby Warehouses */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Nearby Warehouses</h2>
                  <p className="text-sm text-muted-foreground">Select a warehouse to browse products</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary">
                  <MapPin className="w-4 h-4" />
                  <span>Panjim, Goa</span>
                </div>
              </div>
            </div>

            <div className="divide-y divide-border">
              {nearbyWarehouses.map((warehouse) => (
                <motion.div
                  key={warehouse.id}
                  whileHover={{ backgroundColor: "hsl(var(--secondary))" }}
                  onClick={() => setSelectedWarehouse(warehouse.id)}
                  className={cn(
                    "p-6 cursor-pointer transition-colors",
                    selectedWarehouse === warehouse.id && "bg-primary-light"
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Warehouse className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{warehouse.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{warehouse.address}</p>
                        <div className="flex flex-wrap gap-2">
                          {warehouse.categories.map((cat) => (
                            <span
                              key={cat}
                              className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm mb-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        <span className="font-medium text-foreground">{warehouse.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{warehouse.distance}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <Clock className="w-3 h-3" />
                        {warehouse.deliveryTime}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-4 bg-secondary/50">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/dashboard/warehouses">
                  View All Warehouses
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-card rounded-2xl border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
          </div>

          <div className="divide-y divide-border">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{order.id}</span>
                  <span className="text-sm font-semibold text-foreground">{order.amount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-xs px-2 py-1 rounded-full",
                      order.status === "Delivered" && "bg-success/10 text-success",
                      order.status === "Out for Delivery" && "bg-accent/10 text-accent",
                      order.status === "Processing" && "bg-primary/10 text-primary"
                    )}
                  >
                    {order.status}
                  </span>
                  <span className="text-xs text-muted-foreground">{order.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4">
            <Button variant="ghost" className="w-full" asChild>
              <Link to="/dashboard/orders">
                View All Orders
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
