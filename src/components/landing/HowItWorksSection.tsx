import { motion } from "framer-motion";
import { UserPlus, FileCheck, MapPin, ShoppingBag, Package } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    number: "01",
    title: "Sign Up",
    description: "Create your account with email or mobile number",
  },
  {
    icon: FileCheck,
    number: "02",
    title: "Complete Onboarding",
    description: "Submit business details, drug license, and GST documents",
  },
  {
    icon: MapPin,
    number: "03",
    title: "Select Godown",
    description: "Choose from nearby warehouses based on your location",
  },
  {
    icon: ShoppingBag,
    number: "04",
    title: "Browse & Order",
    description: "Search products, add to cart, and place your order",
  },
  {
    icon: Package,
    number: "05",
    title: "Track Delivery",
    description: "Monitor your order status from dispatch to doorstep",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Get Started in 5 Simple Steps
          </h2>
          <p className="text-muted-foreground text-lg">
            From signup to delivery, we've streamlined the entire process for you.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Number Badge */}
                <div className="relative z-10 mb-4">
                  <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-glow">
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center shadow-accent">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm max-w-[200px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
