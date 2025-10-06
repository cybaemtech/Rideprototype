import { motion } from "framer-motion";
import { DollarSign, Shield, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: DollarSign,
    title: "Affordable Rides",
    description: "Competitive prices with transparent pricing. No hidden fees, no surprises.",
  },
  {
    icon: Shield,
    title: "Safe Drivers",
    description: "All drivers are verified, background-checked, and highly rated by our community.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer support to help you whenever you need assistance.",
  },
];

export default function FeatureCards() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose RideNow?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the best ride-hailing service with unmatched reliability and convenience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 hover-elevate cursor-pointer h-full" data-testid={`card-feature-${index}`}>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
