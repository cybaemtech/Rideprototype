import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Users, Car } from "lucide-react";

interface RideType {
  id: string;
  name: string;
  description: string;
  capacity: number;
  price: string;
  image: string;
}

const rideTypes: RideType[] = [
  {
    id: "economy",
    name: "Economy",
    description: "Affordable rides for everyday travel",
    capacity: 4,
    price: "$8-12",
    image: "",
  },
  {
    id: "premium",
    name: "Premium",
    description: "Comfortable SUVs for a better experience",
    capacity: 6,
    price: "$15-20",
    image: "",
  },
  {
    id: "luxury",
    name: "Luxury",
    description: "Premium sedans for executive travel",
    capacity: 4,
    price: "$25-35",
    image: "",
  },
];

export default function RideTypeSelector() {
  const [selected, setSelected] = useState("economy");

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Select Ride Type</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {rideTypes.map((ride) => (
          <Card
            key={ride.id}
            className={`p-4 cursor-pointer transition-all ${
              selected === ride.id ? "ring-2 ring-success bg-success/5" : ""
            } hover-elevate`}
            onClick={() => setSelected(ride.id)}
            data-testid={`card-ride-${ride.id}`}
          >
            <div className="space-y-3">
              <div className="h-20 flex items-center justify-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                  <Car className="w-8 h-8 text-success" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold">{ride.name}</h4>
                  <span className="text-sm font-semibold text-success">{ride.price}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{ride.description}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users size={14} />
                  <span>{ride.capacity} seats</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
