import { Star, Phone, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface DriverProfileProps {
  name: string;
  rating: number;
  vehicle: string;
  plate: string;
  eta: number;
  avatar?: string;
}

export default function DriverProfile({ name, rating, vehicle, plate, eta, avatar }: DriverProfileProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={avatar} />
            <AvatarFallback className="bg-success/10 text-success text-xl font-semibold">
              {name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-lg" data-testid="text-driver-name">{name}</h3>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-warning text-warning" />
              <span className="text-sm font-medium" data-testid="text-driver-rating">{rating}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1" data-testid="text-vehicle-info">
              {vehicle} • {plate}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-3xl font-bold text-success" data-testid="text-eta">{eta}</div>
          <div className="text-sm text-muted-foreground">min away</div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" data-testid="button-call-driver">
          <Phone size={18} className="mr-2" />
          Call
        </Button>
        <Button variant="outline" className="flex-1" data-testid="button-message-driver">
          <MessageCircle size={18} className="mr-2" />
          Message
        </Button>
      </div>
    </Card>
  );
}
