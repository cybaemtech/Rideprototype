import Navbar from "@/components/Navbar";
import RideHistory from "@/components/RideHistory";
import { motion } from "framer-motion";

export default function History() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16">
        <section className="py-12 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <RideHistory />
          </motion.div>
        </section>
      </div>
    </div>
  );
}
