import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    Package,
    Calendar,
    AlertCircle,
    CheckCircle2,
    CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

// Sample product data with batch information
const products = [
    {
        id: 1,
        name: "Paracetamol 500mg",
        brand: "Dolo",
        form: "Tablet",
        packSize: "15 tablets",
        batches: [
            { batchNo: "B001", expiry: "2025-03-15", price: 32.5, stock: 150, mrp: 38.0 },
            { batchNo: "B002", expiry: "2025-06-20", price: 32.5, stock: 300, mrp: 38.0 },
        ],
        gst: 12,
        hsn: "30049099",
    },
    {
        id: 2,
        name: "Amoxicillin 250mg",
        brand: "Mox",
        form: "Capsule",
        packSize: "10 capsules",
        batches: [
            { batchNo: "A101", expiry: "2025-02-28", price: 85.0, stock: 80, mrp: 100.0 },
            { batchNo: "A102", expiry: "2025-05-15", price: 85.0, stock: 200, mrp: 100.0 },
        ],
        gst: 12,
        hsn: "30041000",
    },
    {
        id: 3,
        name: "Cough Syrup",
        brand: "Benadryl",
        form: "Syrup",
        packSize: "100ml",
        batches: [
            { batchNo: "C201", expiry: "2025-04-10", price: 95.0, stock: 120, mrp: 115.0 },
        ],
        gst: 18,
        hsn: "30049099",
    },
    {
        id: 4,
        name: "Omeprazole 20mg",
        brand: "Omez",
        form: "Capsule",
        packSize: "15 capsules",
        batches: [
            { batchNo: "O301", expiry: "2025-09-30", price: 68.0, stock: 350, mrp: 80.0 },
        ],
        gst: 12,
        hsn: "30049099",
    },
];

interface CartItem {
    productId: number;
    batchNo: string;
    quantity: number;
}

export default function OrderPlacement() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const creditLimit = 50000;
    const usedCredit = 12000;

    const addToCart = (productId: number, batchNo: string) => {
        const existingItem = cart.find(
            (item) => item.productId === productId && item.batchNo === batchNo
        );

        if (existingItem) {
            setCart(
                cart.map((item) =>
                    item.productId === productId && item.batchNo === batchNo
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCart([...cart, { productId, batchNo, quantity: 1 }]);
        }
        toast.success("Added to cart");
    };

    const updateQuantity = (productId: number, batchNo: string, delta: number) => {
        setCart(
            cart
                .map((item) =>
                    item.productId === productId && item.batchNo === batchNo
                        ? { ...item, quantity: item.quantity + delta }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const removeFromCart = (productId: number, batchNo: string) => {
        setCart(cart.filter((item) => !(item.productId === productId && item.batchNo === batchNo)));
        toast.info("Removed from cart");
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => {
            const product = products.find((p) => p.id === item.productId);
            const batch = product?.batches.find((b) => b.batchNo === item.batchNo);
            return total + (batch?.price || 0) * item.quantity;
        }, 0);
    };

    const getGSTAmount = () => {
        return cart.reduce((total, item) => {
            const product = products.find((p) => p.id === item.productId);
            const batch = product?.batches.find((b) => b.batchNo === item.batchNo);
            const itemTotal = (batch?.price || 0) * item.quantity;
            return total + (itemTotal * (product?.gst || 0)) / 100;
        }, 0);
    };

    const cartSubtotal = getCartTotal();
    const gstAmount = getGSTAmount();
    const cartTotal = cartSubtotal + gstAmount;
    const availableCredit = creditLimit - usedCredit;
    const creditExceeded = cartTotal > availableCredit;

    const handlePlaceOrder = () => {
        if (cart.length === 0) {
            toast.error("Your cart is empty");
            return;
        }
        if (creditExceeded) {
            toast.error("Order total exceeds available credit limit");
            return;
        }
        toast.success("Order placed successfully!");
        setCart([]);
    };

    const filteredProducts = products.filter(
        (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchQuery.toLowerCase())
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
                                <h1 className="text-xl font-bold text-foreground">Place Order</h1>
                                <p className="text-sm text-muted-foreground">Select products and batches</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <p className="text-xs text-muted-foreground">Available Credit</p>
                                <p className="text-sm font-semibold text-foreground">
                                    ₹{availableCredit.toLocaleString()}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-6">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Products Section */}
                    <div className="lg:col-span-2">
                        <div className="mb-6">
                            <Input
                                placeholder="Search products by name or brand..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-12 bg-card"
                            />
                        </div>

                        <div className="space-y-4">
                            {filteredProducts.map((product) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-card rounded-2xl border border-border p-6"
                                >
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="w-16 h-16 rounded-xl bg-secondary/50 flex items-center justify-center">
                                            <Package className="w-8 h-8 text-muted-foreground/30" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-foreground text-lg">{product.name}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                {product.brand} • {product.form} • {product.packSize}
                                            </p>
                                            <div className="flex gap-2 mt-2">
                                                <Badge variant="secondary" className="text-xs">
                                                    GST: {product.gst}%
                                                </Badge>
                                                <Badge variant="secondary" className="text-xs">
                                                    HSN: {product.hsn}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Batches - FEFO Sorted */}
                                    <div className="space-y-3">
                                        <p className="text-sm font-medium text-muted-foreground">
                                            Available Batches (FEFO Order):
                                        </p>
                                        {product.batches
                                            .sort((a, b) => new Date(a.expiry).getTime() - new Date(b.expiry).getTime())
                                            .map((batch) => {
                                                const cartItem = cart.find(
                                                    (item) => item.productId === product.id && item.batchNo === batch.batchNo
                                                );
                                                const expiryDate = new Date(batch.expiry);
                                                const monthsToExpiry =
                                                    (expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30);
                                                const isExpiringSoon = monthsToExpiry < 3;

                                                return (
                                                    <div
                                                        key={batch.batchNo}
                                                        className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl"
                                                    >
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="font-medium text-foreground">
                                                                    Batch: {batch.batchNo}
                                                                </span>
                                                                {isExpiringSoon && (
                                                                    <Badge variant="destructive" className="text-xs">
                                                                        <AlertCircle className="w-3 h-3 mr-1" />
                                                                        Expiring Soon
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                                <span className="flex items-center gap-1">
                                                                    <Calendar className="w-4 h-4" />
                                                                    Exp: {new Date(batch.expiry).toLocaleDateString()}
                                                                </span>
                                                                <span>Stock: {batch.stock}</span>
                                                                <span className="font-semibold text-foreground">
                                                                    ₹{batch.price}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {cartItem ? (
                                                            <div className="flex items-center gap-2">
                                                                <button
                                                                    onClick={() => updateQuantity(product.id, batch.batchNo, -1)}
                                                                    className="w-8 h-8 rounded-lg bg-card flex items-center justify-center hover:bg-secondary"
                                                                >
                                                                    <Minus className="w-4 h-4" />
                                                                </button>
                                                                <span className="w-8 text-center font-semibold">
                                                                    {cartItem.quantity}
                                                                </span>
                                                                <button
                                                                    onClick={() => updateQuantity(product.id, batch.batchNo, 1)}
                                                                    className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center"
                                                                >
                                                                    <Plus className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <Button
                                                                size="sm"
                                                                onClick={() => addToCart(product.id, batch.batchNo)}
                                                            >
                                                                <Plus className="w-4 h-4 mr-1" />
                                                                Add
                                                            </Button>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Cart Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                            <div className="flex items-center gap-2 mb-6">
                                <ShoppingCart className="w-5 h-5 text-primary" />
                                <h2 className="text-lg font-semibold text-foreground">Order Summary</h2>
                            </div>

                            {cart.length === 0 ? (
                                <div className="text-center py-8">
                                    <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                                    <p className="text-sm text-muted-foreground">Your cart is empty</p>
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                                        {cart.map((item) => {
                                            const product = products.find((p) => p.id === item.productId);
                                            const batch = product?.batches.find((b) => b.batchNo === item.batchNo);
                                            if (!product || !batch) return null;

                                            return (
                                                <div
                                                    key={`${item.productId}-${item.batchNo}`}
                                                    className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg"
                                                >
                                                    <div className="flex-1">
                                                        <p className="font-medium text-sm text-foreground">{product.name}</p>
                                                        <p className="text-xs text-muted-foreground">
                                                            Batch: {batch.batchNo} • Qty: {item.quantity}
                                                        </p>
                                                        <p className="text-sm font-semibold text-foreground mt-1">
                                                            ₹{(batch.price * item.quantity).toFixed(2)}
                                                        </p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.productId, item.batchNo)}
                                                        className="p-1 hover:bg-destructive/10 rounded"
                                                    >
                                                        <Trash2 className="w-4 h-4 text-destructive" />
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="space-y-3 border-t border-border pt-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Subtotal</span>
                                            <span className="font-medium">₹{cartSubtotal.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">GST</span>
                                            <span className="font-medium">₹{gstAmount.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-lg font-bold border-t border-border pt-3">
                                            <span>Total</span>
                                            <span>₹{cartTotal.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    {/* Credit Limit Warning */}
                                    <div
                                        className={cn(
                                            "mt-4 p-3 rounded-lg flex items-start gap-2",
                                            creditExceeded ? "bg-destructive/10" : "bg-success/10"
                                        )}
                                    >
                                        {creditExceeded ? (
                                            <>
                                                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="text-sm font-medium text-destructive">
                                                        Credit Limit Exceeded
                                                    </p>
                                                    <p className="text-xs text-destructive/80">
                                                        Order total exceeds available credit by ₹
                                                        {(cartTotal - availableCredit).toFixed(2)}
                                                    </p>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="text-sm font-medium text-success">Within Credit Limit</p>
                                                    <p className="text-xs text-success/80">
                                                        Remaining: ₹{(availableCredit - cartTotal).toFixed(2)}
                                                    </p>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    <Button
                                        className="w-full mt-6"
                                        size="lg"
                                        onClick={handlePlaceOrder}
                                        disabled={creditExceeded}
                                    >
                                        <CreditCard className="w-5 h-5 mr-2" />
                                        Place Order
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
