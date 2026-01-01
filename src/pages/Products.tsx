import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  ShoppingCart,
  Heart,
  Star,
  ChevronDown,
  Plus,
  Minus,
  ArrowLeft,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const categories = [
  "All Categories",
  "Tablets",
  "Syrups",
  "Injections",
  "OTC",
  "Medical Devices",
  "Surgical",
];

const products = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    brand: "Dolo",
    form: "Tablet",
    packSize: "15 tablets",
    price: 32.50,
    mrp: 38.00,
    stock: 450,
    gst: "12%",
    hsn: "30049099",
    expiry: "Dec 2025",
    fefo: true,
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    brand: "Mox",
    form: "Capsule",
    packSize: "10 capsules",
    price: 85.00,
    mrp: 100.00,
    stock: 280,
    gst: "12%",
    hsn: "30041000",
    expiry: "Mar 2025",
    fefo: true,
  },
  {
    id: 3,
    name: "Cough Syrup",
    brand: "Benadryl",
    form: "Syrup",
    packSize: "100ml",
    price: 95.00,
    mrp: 115.00,
    stock: 120,
    gst: "18%",
    hsn: "30049099",
    expiry: "Jun 2025",
    fefo: false,
  },
  {
    id: 4,
    name: "Omeprazole 20mg",
    brand: "Omez",
    form: "Capsule",
    packSize: "15 capsules",
    price: 68.00,
    mrp: 80.00,
    stock: 350,
    gst: "12%",
    hsn: "30049099",
    expiry: "Sep 2025",
    fefo: false,
  },
  {
    id: 5,
    name: "Cetirizine 10mg",
    brand: "Cetzine",
    form: "Tablet",
    packSize: "10 tablets",
    price: 28.00,
    mrp: 35.00,
    stock: 520,
    gst: "12%",
    hsn: "30049099",
    expiry: "Nov 2025",
    fefo: false,
  },
  {
    id: 6,
    name: "B-Complex",
    brand: "Becosules",
    form: "Capsule",
    packSize: "20 capsules",
    price: 42.00,
    mrp: 50.00,
    stock: 680,
    gst: "5%",
    hsn: "30049099",
    expiry: "Aug 2025",
    fefo: false,
  },
];

export default function Products() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [cart, setCart] = useState<Record<number, number>>({});

  const updateCart = (productId: number, delta: number) => {
    setCart((prev) => {
      const newQty = (prev[productId] || 0) + delta;
      if (newQty <= 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: newQty };
    });
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = products
    .filter((p) => cart[p.id])
    .reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);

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
                <h1 className="text-xl font-bold text-foreground">Product Catalogue</h1>
                <p className="text-sm text-muted-foreground">MedSupply Panjim Warehouse</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                to="/dashboard/cart"
                className="relative flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="font-medium">₹{cartTotal.toFixed(0)}</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Filters Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search medicines by name, brand, or composition..."
              className="pl-10 h-12 bg-card"
            />
          </div>

          <div className="flex gap-3">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px] h-12 bg-card">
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

            <Button variant="outline" className="h-12">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>

            <div className="flex border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-3 transition-colors",
                  viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"
                )}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-3 transition-colors",
                  viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"
                )}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/30"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div
          className={cn(
            "grid gap-4",
            viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
          )}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-colors",
                viewMode === "list" && "flex"
              )}
            >
              {/* Product Image/Icon */}
              <div
                className={cn(
                  "bg-secondary/50 flex items-center justify-center",
                  viewMode === "grid" ? "h-40" : "w-40 h-full"
                )}
              >
                <Package className="w-16 h-16 text-muted-foreground/30" />
              </div>

              <div className="p-4 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.brand} • {product.form}</p>
                  </div>
                  <button className="p-2 hover:bg-secondary rounded-lg">
                    <Heart className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground">
                    {product.packSize}
                  </span>
                  {product.fefo && (
                    <span className="text-xs bg-success/10 text-success px-2 py-1 rounded-full">
                      FEFO
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-lg font-bold text-foreground">₹{product.price}</span>
                    <span className="text-sm text-muted-foreground line-through ml-2">₹{product.mrp}</span>
                  </div>
                  <span className="text-xs text-success">
                    {Math.round((1 - product.price / product.mrp) * 100)}% off
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <span>Stock: {product.stock}</span>
                  <span>Exp: {product.expiry}</span>
                </div>

                {cart[product.id] ? (
                  <div className="flex items-center justify-between bg-primary-light rounded-xl p-1">
                    <button
                      onClick={() => updateCart(product.id, -1)}
                      className="w-10 h-10 rounded-lg bg-card flex items-center justify-center hover:bg-secondary"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-semibold text-primary">{cart[product.id]}</span>
                    <button
                      onClick={() => updateCart(product.id, 1)}
                      className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => updateCart(product.id, 1)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
