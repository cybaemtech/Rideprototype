import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Car, DollarSign, Clock, Shield } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: DollarSign,
    title: "Earn More",
    description: "Competitive earnings with flexible schedules",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description: "Drive when you want, as much as you want",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "We prioritize your safety with 24/7 support",
  },
  {
    icon: Car,
    title: "Easy Onboarding",
    description: "Get started in just a few simple steps",
  },
];

export default function Drive() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16">
        <section className="py-20 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Drive & Earn with <span className="text-success">RideNow</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our community of drivers and start earning on your own schedule
            </p>
            <Button
              size="lg"
              className="bg-success hover:bg-success text-white"
              data-testid="button-apply-driver"
            >
              Apply to Drive
            </Button>
          </motion.div>
        </section>

        <section className="py-12 px-4 bg-card">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Why Drive with Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full hover-elevate">
                    <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mb-4">
                      <benefit.icon className="w-6 h-6 text-success" />
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
            <div className="space-y-6">
              {[
                { step: 1, title: "Sign Up", description: "Create your driver account in minutes" },
                { step: 2, title: "Get Verified", description: "Complete background check and vehicle inspection" },
                { step: 3, title: "Start Driving", description: "Accept rides and start earning" },
              ].map((item) => (
                <Card key={item.step} className="p-6 hover-elevate">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xl">{item.step}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
