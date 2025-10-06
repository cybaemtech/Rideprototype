import { useState } from "react";
import Navbar from "@/components/Navbar";
import LocationInput from "@/components/LocationInput";
import RideTypeSelector from "@/components/RideTypeSelector";
import MapView from "@/components/MapView";
import DriverProfile from "@/components/DriverProfile";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Book() {
  const [, setLocation] = useLocation();
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [step, setStep] = useState<"location" | "selecting" | "confirmed">("location");

  const handleSearchRides = () => {
    console.log("Searching for rides...");
    setStep("selecting");
  };

  const handleConfirmRide = () => {
    console.log("Confirming ride...");
    setStep("confirmed");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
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

                  <RideTypeSelector />

                  <Card className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold">Estimated Fare</span>
                      <span className="text-2xl font-bold text-success">$12.50</span>
                    </div>
                    <Button
                      className="w-full bg-success hover:bg-success text-white"
                      onClick={handleConfirmRide}
                      data-testid="button-confirm-booking"
                    >
                      Confirm Booking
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
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-muted-foreground">Total Fare</span>
                        <span className="font-bold text-success">$12.50</span>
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
            <MapView />
          </div>
        </div>
      </div>
    </div>
  );
}
