import { motion } from "framer-motion";
import { Car, MapPin } from "lucide-react";

export default function RideSearchAnimation() {
  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center space-y-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-32 h-32 mx-auto"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-4 border-success/20 border-t-success rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Car className="w-12 h-12 text-success" />
          </div>
        </motion.div>

        <div className="space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold"
          >
            Searching for nearby drivers...
          </motion.h2>
          
          <div className="space-y-2">
            {[
              { text: "Finding available drivers", delay: 0.5 },
              { text: "Calculating best route", delay: 1 },
              { text: "Matching your ride", delay: 1.5 },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: item.delay }}
                className="flex items-center justify-center gap-2 text-muted-foreground"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: item.delay }}
                  className="w-2 h-2 bg-success rounded-full"
                />
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="flex items-center justify-center gap-8 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-success" />
            </div>
            <span className="text-muted-foreground">3 drivers nearby</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
              <Car className="w-4 h-4 text-success" />
            </div>
            <span className="text-muted-foreground">2 min away</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
