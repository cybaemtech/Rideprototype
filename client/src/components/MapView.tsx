import { MapPin, Navigation } from "lucide-react";
import { motion } from "framer-motion";

export default function MapView() {
  return (
    <div className="relative w-full h-full min-h-[400px] bg-muted rounded-lg overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-success/20 via-muted to-card">
        <div className="absolute top-1/3 left-1/3">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-4 h-4 bg-success rounded-full"
          />
        </div>
        <MapPin className="absolute top-1/4 left-1/4 w-8 h-8 text-success" />
        <Navigation className="absolute bottom-1/3 right-1/3 w-6 h-6 text-primary" />
        
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <motion.path
            d="M 100 150 Q 200 100, 300 200"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-success"
          />
        </svg>
      </div>
      
      <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-2 rounded-md text-sm font-medium">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span>Live Tracking</span>
        </div>
      </div>
    </div>
  );
}
