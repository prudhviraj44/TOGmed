import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Package,
  CheckCircle,
  Truck,
  MapPin,
  Clock,
  Phone,
  MessageSquare,
  FileText,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const orderDetails = {
  id: "ORD-2024-001234",
  placedAt: "Dec 9, 2024, 10:30 AM",
  warehouse: "MedSupply Panjim",
  estimatedDelivery: "Dec 9, 2024, 2:00 PM",
  items: 8,
  total: "₹24,850",
};

const trackingSteps = [
  {
    status: "Order Placed",
    time: "10:30 AM",
    description: "Your order has been confirmed",
    completed: true,
  },
  {
    status: "Order Approved",
    time: "10:45 AM",
    description: "Order verified and approved by warehouse",
    completed: true,
  },
  {
    status: "Packed",
    time: "11:30 AM",
    description: "Items packed and ready for dispatch",
    completed: true,
  },
  {
    status: "Out for Delivery",
    time: "12:15 PM",
    description: "Your order is on the way",
    completed: true,
    current: true,
  },
  {
    status: "Delivered",
    time: "Est. 2:00 PM",
    description: "Package delivered to your address",
    completed: false,
  },
];

const deliveryAgent = {
  name: "Rajesh Kumar",
  phone: "+91 98765 43210",
  vehicle: "Bike - GA07 XX 1234",
};

const orderItems = [
  { name: "Paracetamol 500mg (Dolo)", qty: 50, price: "₹1,625" },
  { name: "Amoxicillin 250mg (Mox)", qty: 30, price: "₹2,550" },
  { name: "Omeprazole 20mg (Omez)", qty: 40, price: "₹2,720" },
  { name: "Cetirizine 10mg (Cetzine)", qty: 60, price: "₹1,680" },
];

export default function OrderTracking() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/dashboard/orders">
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-xl font-bold text-foreground">Track Order</h1>
              <p className="text-sm text-muted-foreground">{orderDetails.id}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Order Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border p-6 mb-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold text-foreground">{orderDetails.id}</span>
                <button className="p-1 hover:bg-secondary rounded">
                  <Copy className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground">Placed on {orderDetails.placedAt}</p>
            </div>
            <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
              Out for Delivery
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Warehouse</p>
              <p className="text-sm font-medium text-foreground">{orderDetails.warehouse}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Items</p>
              <p className="text-sm font-medium text-foreground">{orderDetails.items} items</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Amount</p>
              <p className="text-sm font-medium text-foreground">{orderDetails.total}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Est. Delivery</p>
              <p className="text-sm font-medium text-success">Today, 2:00 PM</p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Tracking Timeline */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-6">Delivery Status</h2>

              <div className="space-y-0">
                {trackingSteps.map((step, index) => (
                  <div key={step.status} className="relative flex gap-4">
                    {/* Timeline Line */}
                    {index < trackingSteps.length - 1 && (
                      <div
                        className={cn(
                          "absolute left-[18px] top-10 w-0.5 h-full",
                          step.completed ? "bg-primary" : "bg-border"
                        )}
                      />
                    )}

                    {/* Status Icon */}
                    <div
                      className={cn(
                        "relative z-10 w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0",
                        step.completed
                          ? "gradient-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      )}
                    >
                      {step.completed ? (
                        step.current ? (
                          <Truck className="w-4 h-4" />
                        ) : (
                          <CheckCircle className="w-4 h-4" />
                        )
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-8 flex-1">
                      <div className="flex items-center justify-between">
                        <h3
                          className={cn(
                            "font-semibold",
                            step.completed ? "text-foreground" : "text-muted-foreground"
                          )}
                        >
                          {step.status}
                        </h3>
                        <span
                          className={cn(
                            "text-sm",
                            step.completed ? "text-foreground" : "text-muted-foreground"
                          )}
                        >
                          {step.time}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                      {step.current && (
                        <div className="mt-3 p-3 bg-primary-light rounded-xl">
                          <p className="text-sm text-primary font-medium">
                            Your order is approximately 30 minutes away
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Delivery Agent */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4">Delivery Agent</h2>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">RK</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{deliveryAgent.name}</p>
                  <p className="text-sm text-muted-foreground">{deliveryAgent.vehicle}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 gap-2">
                  <Phone className="w-4 h-4" />
                  Call
                </Button>
                <Button variant="outline" className="flex-1 gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Message
                </Button>
              </div>
            </motion.div>

            {/* Order Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4">Order Items</h2>

              <div className="space-y-3">
                {orderItems.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="text-foreground">{item.name}</p>
                      <p className="text-muted-foreground">Qty: {item.qty}</p>
                    </div>
                    <span className="font-medium text-foreground">{item.price}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₹23,500</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">GST (12%)</span>
                  <span className="text-foreground">₹1,350</span>
                </div>
                <div className="flex justify-between font-semibold mt-2 pt-2 border-t border-border">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">{orderDetails.total}</span>
                </div>
              </div>

              <Button variant="outline" className="w-full mt-4 gap-2">
                <FileText className="w-4 h-4" />
                Download Invoice
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
