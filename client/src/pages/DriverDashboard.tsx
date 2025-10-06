import { useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCurrentUser, logout } from "@/lib/auth";
import { DollarSign, Clock, Star, TrendingUp, User } from "lucide-react";

export default function DriverDashboard() {
  const [, setLocation] = useLocation();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user || user.role !== 'driver') {
      setLocation("/driver-auth");
    }
  }, [user, setLocation]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16">
        <section className="bg-card border-b py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Welcome, {user.name}!</h1>
                <p className="text-muted-foreground">Driver Dashboard</p>
              </div>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                data-testid="button-driver-logout"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Today's Earnings</h3>
                    <p className="text-2xl font-bold text-success" data-testid="text-today-earnings">$127</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Total Rides</h3>
                    <p className="text-2xl font-bold" data-testid="text-driver-total-rides">248</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Rating</h3>
                    <p className="text-2xl font-bold" data-testid="text-driver-rating">4.9</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Hours Online</h3>
                    <p className="text-2xl font-bold" data-testid="text-hours-online">6.5h</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    {[
                      { id: 1, time: "2:45 PM", from: "Downtown Plaza", to: "Tech Park", fare: "$15.50" },
                      { id: 2, time: "1:30 PM", from: "Shopping Mall", to: "Airport", fare: "$28.00" },
                      { id: 3, time: "11:20 AM", from: "Central Station", to: "University", fare: "$12.50" },
                    ].map((ride) => (
                      <div key={ride.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                        <div>
                          <p className="text-sm text-muted-foreground">{ride.time}</p>
                          <p className="font-medium">{ride.from} → {ride.to}</p>
                        </div>
                        <p className="text-lg font-bold text-success">{ride.fare}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div>
                <Card className="p-6 mb-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <User className="text-success" />
                    Profile
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-muted-foreground">Name</label>
                      <p className="font-medium" data-testid="text-driver-profile-name">{user.name}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Email</label>
                      <p className="font-medium" data-testid="text-driver-profile-email">{user.email}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Phone</label>
                      <p className="font-medium" data-testid="text-driver-profile-phone">{user.phone}</p>
                    </div>
                    <Button variant="outline" className="w-full mt-4" data-testid="button-driver-edit-profile">
                      Edit Profile
                    </Button>
                  </div>
                </Card>

                <Card className="p-6 bg-success/5 border-success/20">
                  <h3 className="font-semibold mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button className="w-full bg-success hover:bg-success text-white" data-testid="button-go-online">
                      Go Online
                    </Button>
                    <Button variant="outline" className="w-full" data-testid="button-view-earnings">
                      View Earnings Report
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
