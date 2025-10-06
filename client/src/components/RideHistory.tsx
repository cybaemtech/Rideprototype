import { ArrowRight, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Ride {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  fare: string;
  type: string;
}

const rides: Ride[] = [
  {
    id: "1",
    from: "Downtown Plaza",
    to: "Airport Terminal 2",
    date: "Dec 15, 2024",
    time: "2:30 PM",
    fare: "$28.50",
    type: "Premium",
  },
  {
    id: "2",
    from: "Central Station",
    to: "Tech Park",
    date: "Dec 12, 2024",
    time: "9:15 AM",
    fare: "$12.00",
    type: "Economy",
  },
  {
    id: "3",
    from: "Home",
    to: "Shopping Mall",
    date: "Dec 10, 2024",
    time: "6:45 PM",
    fare: "$15.50",
    type: "Economy",
  },
];

export default function RideHistory() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Recent Rides</h2>
      <div className="space-y-3">
        {rides.map((ride) => (
          <Card key={ride.id} className="p-4 hover-elevate cursor-pointer" data-testid={`card-ride-${ride.id}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium truncate" data-testid={`text-from-${ride.id}`}>{ride.from}</span>
                  <ArrowRight size={16} className="text-muted-foreground flex-shrink-0" />
                  <span className="font-medium truncate" data-testid={`text-to-${ride.id}`}>{ride.to}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{ride.date} • {ride.time}</span>
                  </div>
                  <span className="text-xs bg-muted px-2 py-1 rounded">{ride.type}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-lg font-semibold text-success" data-testid={`text-fare-${ride.id}`}>{ride.fare}</div>
                <button className="text-sm text-success hover:underline mt-1" data-testid={`button-receipt-${ride.id}`}>
                  View Receipt
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
