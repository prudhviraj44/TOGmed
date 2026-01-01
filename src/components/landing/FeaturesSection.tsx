import { motion } from "framer-motion";
import {
  Warehouse,
  Search,
  ShoppingCart,
  Truck,
  FileText,
  Shield,
  Clock,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Warehouse,
    title: "Nearby Godowns",
    description: "Discover warehouses based on your pincode with real-time stock availability.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Search,
    title: "Smart Product Search",
    description: "Search medicines by name, brand, or category with advanced filters.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: ShoppingCart,
    title: "Easy Ordering",
    description: "Add to cart, review quantities, and place orders with one click.",
    color: "bg-success/10 text-success",
  },
  {
    icon: Truck,
    title: "Live Tracking",
    description: "Track your orders in real-time from warehouse to delivery.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: FileText,
    title: "GST Invoicing",
    description: "Auto-generated GST-compliant invoices with HSN codes.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description: "Drug license verification and secure document management.",
    color: "bg-success/10 text-success",
  },
  {
    icon: Clock,
    title: "FEFO Management",
    description: "First Expiry First Out batch selection for optimal inventory rotation.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    description: "Detailed order history, payment records, and business insights.",
    color: "bg-accent/10 text-accent",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Everything You Need to Manage Your Pharmacy Orders
          </h2>
          <p className="text-muted-foreground text-lg">
            A complete B2B platform designed specifically for Goa's pharmaceutical distribution network.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
