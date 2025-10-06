import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { motion } from "framer-motion";

interface MapViewProps {
  pickup?: { x: number; y: number };
  dropoff?: { x: number; y: number };
  onPickupChange?: (pos: { x: number; y: number }) => void;
  onDropoffChange?: (pos: { x: number; y: number }) => void;
  showRoute?: boolean;
}

export default function MapView({ 
  pickup = { x: 30, y: 30 }, 
  dropoff = { x: 70, y: 60 },
  onPickupChange,
  onDropoffChange,
  showRoute = false
}: MapViewProps) {
  const [draggingPickup, setDraggingPickup] = useState(false);
  const [draggingDropoff, setDraggingDropoff] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingPickup && !draggingDropoff) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    if (draggingPickup && onPickupChange) {
      onPickupChange({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
    } else if (draggingDropoff && onDropoffChange) {
      onDropoffChange({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
    }
  };

  return (
    <div 
      className="relative w-full h-full min-h-[400px] bg-muted rounded-lg overflow-hidden cursor-move"
      onMouseMove={handleMouseMove}
      onMouseUp={() => {
        setDraggingPickup(false);
        setDraggingDropoff(false);
      }}
      onMouseLeave={() => {
        setDraggingPickup(false);
        setDraggingDropoff(false);
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-success/20 via-muted to-card">
        {/* Grid pattern for map effect */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(10)].map((_, i) => (
            <div key={`h-${i}`} className="absolute w-full h-px bg-foreground" style={{ top: `${i * 10}%` }} />
          ))}
          {[...Array(10)].map((_, i) => (
            <div key={`v-${i}`} className="absolute h-full w-px bg-foreground" style={{ left: `${i * 10}%` }} />
          ))}
        </div>

        {/* Route line */}
        {showRoute && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.path
              d={`M ${pickup.x}% ${pickup.y}% Q ${(pickup.x + dropoff.x) / 2}% ${(pickup.y + dropoff.y) / 2 - 10}%, ${dropoff.x}% ${dropoff.y}%`}
              stroke="hsl(142 76% 36%)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="8,4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5 }}
            />
          </svg>
        )}

        {/* Pickup Marker */}
        <motion.div
          className="absolute cursor-grab active:cursor-grabbing"
          style={{ left: `${pickup.x}%`, top: `${pickup.y}%`, transform: 'translate(-50%, -100%)' }}
          onMouseDown={() => setDraggingPickup(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          data-testid="marker-pickup"
        >
          <MapPin className="w-10 h-10 text-success drop-shadow-lg" fill="currentColor" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium whitespace-nowrap">
            Pickup
          </div>
        </motion.div>

        {/* Dropoff Marker */}
        <motion.div
          className="absolute cursor-grab active:cursor-grabbing"
          style={{ left: `${dropoff.x}%`, top: `${dropoff.y}%`, transform: 'translate(-50%, -100%)' }}
          onMouseDown={() => setDraggingDropoff(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          data-testid="marker-dropoff"
        >
          <Navigation className="w-10 h-10 text-destructive drop-shadow-lg" fill="currentColor" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium whitespace-nowrap">
            Drop-off
          </div>
        </motion.div>
      </div>
      
      <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-2 rounded-md text-sm font-medium">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span>Interactive Map</span>
        </div>
      </div>
    </div>
  );
}
