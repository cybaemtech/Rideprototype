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
    id: "mini",
    name: "Mini",
    description: "Affordable rides for everyday travel",
    capacity: 4,
    price: "$1.2/km",
    image: "",
  },
  {
    id: "prime",
    name: "Prime",
    description: "Comfortable sedans for a better experience",
    capacity: 4,
    price: "$1.8/km",
    image: "",
  },
  {
    id: "suv",
    name: "SUV",
    description: "Spacious SUVs for groups and families",
    capacity: 6,
    price: "$2.5/km",
    image: "",
  },
];

interface RideTypeSelectorProps {
  distance?: number;
  onSelect?: (rideType: string) => void;
  selected?: string;
}

export default function RideTypeSelector({ distance = 0, onSelect, selected: externalSelected }: RideTypeSelectorProps) {
  const [internalSelected, setInternalSelected] = useState("mini");
  const selected = externalSelected || internalSelected;

  const handleSelect = (id: string) => {
    setInternalSelected(id);
    onSelect?.(id);
  };

  const calculateFare = (pricePerKm: string, dist: number) => {
    const rate = parseFloat(pricePerKm.replace('$', '').replace('/km', ''));
    return (rate * dist).toFixed(2);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Select Ride Type</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {rideTypes.map((ride) => {
          const estimatedFare = distance > 0 ? calculateFare(ride.price, distance) : null;
          return (
            <Card
              key={ride.id}
              className={`p-4 cursor-pointer transition-all ${
                selected === ride.id ? "ring-2 ring-success bg-success/5" : ""
              } hover-elevate`}
              onClick={() => handleSelect(ride.id)}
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
                    <div className="text-right">
                      {estimatedFare ? (
                        <span className="text-lg font-bold text-success" data-testid={`fare-${ride.id}`}>${estimatedFare}</span>
                      ) : (
                        <span className="text-xs text-muted-foreground">{ride.price}</span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{ride.description}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users size={14} />
                    <span>{ride.capacity} seats</span>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
