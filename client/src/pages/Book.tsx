import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import LocationInput from "@/components/LocationInput";
import RideTypeSelector from "@/components/RideTypeSelector";
import MapView from "@/components/MapView";
import DriverProfile from "@/components/DriverProfile";
import RideSearchAnimation from "@/components/RideSearchAnimation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Navigation2 } from "lucide-react";
import { useLocation } from "wouter";

export default function Book() {
  const [, setLocation] = useLocation();
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [pickupPos, setPickupPos] = useState({ x: 30, y: 30 });
  const [dropoffPos, setDropoffPos] = useState({ x: 70, y: 60 });
  const [selectedRideType, setSelectedRideType] = useState("mini");
  const [step, setStep] = useState<"location" | "selecting" | "searching" | "confirmed">("location");
  const [distance, setDistance] = useState(0);
  const [eta, setEta] = useState(0);

  useEffect(() => {
    const dist = Math.sqrt(
      Math.pow(dropoffPos.x - pickupPos.x, 2) + Math.pow(dropoffPos.y - pickupPos.y, 2)
    ) / 10;
    setDistance(Math.max(2, Math.round(dist * 10) / 10));
    setEta(Math.max(5, Math.round(dist * 2)));
  }, [pickupPos, dropoffPos]);

  const handleSearchRides = () => {
    console.log("Searching for rides...");
    setStep("selecting");
  };

  const handleConfirmRide = () => {
    console.log("Confirming ride...");
    setStep("searching");
    setTimeout(() => {
      setStep("confirmed");
    }, 3000);
  };

  const getFareForRideType = () => {
    const rates: Record<string, number> = { mini: 1.2, prime: 1.8, suv: 2.5 };
    return (rates[selectedRideType] * distance).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {step === "searching" && <RideSearchAnimation />}
      <div className="pt-16">
        <div className="grid lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
          <div className="p-6 lg:p-8 overflow-y-auto">
            <Button
              variant="ghost"
              className="mb-6"
              onClick={() => setLocation("/")}
              data-testid="button-back-home"
            >
              <ArrowLeft size={18} className="mr-2" />
              Back to Home
            </Button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {step === "location" && (
                <div className="space-y-6">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Book a Ride</h1>
                    <p className="text-muted-foreground">Enter your pickup and drop-off locations</p>
                  </div>

                  <Card className="p-6 space-y-4">
                    <LocationInput
                      placeholder="Enter pickup location"
                      value={pickup}
                      onChange={setPickup}
                      testId="input-booking-pickup"
                    />
                    <LocationInput
                      placeholder="Enter drop-off location"
                      value={dropoff}
                      onChange={setDropoff}
                      testId="input-booking-dropoff"
                    />
                    <Button
                      className="w-full bg-success hover:bg-success text-white"
                      onClick={handleSearchRides}
                      disabled={!pickup || !dropoff}
                      data-testid="button-find-rides"
                    >
                      Find Available Rides
                    </Button>
                  </Card>
                </div>
              )}

              {step === "selecting" && (
                <div className="space-y-6">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Choose Your Ride</h1>
                    <p className="text-muted-foreground">
                      From <span className="font-medium">{pickup || "Pickup"}</span> to{" "}
                      <span className="font-medium">{dropoff || "Dropoff"}</span>
                    </p>
                  </div>

                  <Card className="p-4 bg-muted/50">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center">
                          <Navigation2 className="w-5 h-5 text-success" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Distance</p>
                          <p className="font-semibold" data-testid="text-distance">{distance} km</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center">
                          <Clock className="w-5 h-5 text-success" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">ETA</p>
                          <p className="font-semibold" data-testid="text-booking-eta">{eta} min</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <RideTypeSelector 
                    distance={distance} 
                    selected={selectedRideType}
                    onSelect={setSelectedRideType}
                  />

                  <Card className="p-6 bg-success/5 border-success/20">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold">Estimated Fare</span>
                      <span className="text-3xl font-bold text-success" data-testid="text-estimated-fare">
                        ${getFareForRideType()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Final fare may vary based on actual distance and time
                    </p>
                    <Button
                      className="w-full bg-success hover:bg-success text-white"
                      onClick={handleConfirmRide}
                      data-testid="button-confirm-booking"
                    >
                      Confirm Ride
                    </Button>
                  </Card>
                </div>
              )}

              {step === "confirmed" && (
                <div className="space-y-6">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Ride Confirmed!</h1>
                    <p className="text-muted-foreground">Your driver is on the way</p>
                  </div>

                  <DriverProfile
                    name="Michael Johnson"
                    rating={4.8}
                    vehicle="Honda Accord"
                    plate="XYZ 5678"
                    eta={5}
                  />

                  <Card className="p-6 bg-success/5 border-success/20">
                    <h3 className="font-semibold mb-2">Trip Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">From</span>
                        <span className="font-medium">{pickup}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">To</span>
                        <span className="font-medium">{dropoff}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Distance</span>
                        <span className="font-medium">{distance} km</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ride Type</span>
                        <span className="font-medium capitalize">{selectedRideType}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-muted-foreground">Total Fare</span>
                        <span className="font-bold text-success">${getFareForRideType()}</span>
                      </div>
                    </div>
                  </Card>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setStep("location")}
                    data-testid="button-cancel-ride"
                  >
                    Cancel Ride
                  </Button>
                </div>
              )}
            </motion.div>
          </div>

          <div className="hidden lg:block bg-muted p-6">
            <MapView 
              pickup={pickupPos}
              dropoff={dropoffPos}
              onPickupChange={setPickupPos}
              onDropoffChange={setDropoffPos}
              showRoute={step !== "location"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
