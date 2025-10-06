import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import LocationInput from "./LocationInput";
import { motion } from "framer-motion";

export default function QuickBookCard() {
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");

  const handleSearch = () => {
    console.log("Searching rides from", pickup, "to", dropoff);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <Card className="p-6 max-w-md mx-auto shadow-xl">
        <h3 className="text-xl font-bold mb-4">Where to?</h3>
        <div className="space-y-3">
          <LocationInput
            placeholder="Pickup location"
            value={pickup}
            onChange={setPickup}
            testId="input-quick-pickup"
          />
          <LocationInput
            placeholder="Drop-off location"
            value={dropoff}
            onChange={setDropoff}
            testId="input-quick-dropoff"
          />
          <Button 
            className="w-full bg-success hover:bg-success text-white" 
            onClick={handleSearch}
            data-testid="button-search-rides"
          >
            Search Rides
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
