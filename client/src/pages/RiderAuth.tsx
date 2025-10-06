import { useState } from "react";
import { useLocation } from "wouter";
import AuthLayout from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signup, login } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export default function RiderAuth() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPhone, setSignupPhone] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const result = login(loginEmail, loginPassword, 'rider');
    
    if (result.success) {
      toast({
        title: "Welcome back!",
        description: "You've successfully signed in.",
      });
      setLocation("/rider-dashboard");
    } else {
      toast({
        title: "Login failed",
        description: result.error,
        variant: "destructive",
      });
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const result = signup({
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      phone: signupPhone,
      role: 'rider',
    });
    
    if (result.success) {
      toast({
        title: "Account created!",
        description: "Welcome to RideNow.",
      });
      setLocation("/rider-dashboard");
    } else {
      toast({
        title: "Signup failed",
        description: result.error,
        variant: "destructive",
      });
    }
  };

  return (
    <AuthLayout 
      title="Rider Portal" 
      subtitle="Book rides and travel with ease"
    >
      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login" data-testid="tab-login">Sign In</TabsTrigger>
          <TabsTrigger value="signup" data-testid="tab-signup">Sign Up</TabsTrigger>
        </TabsList>
        
        <TabsContent value="login">
          <Card className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  data-testid="input-login-email"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  data-testid="input-login-password"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-success hover:bg-success text-white"
                data-testid="button-login-submit"
              >
                Sign In as Rider
              </Button>
              <div className="text-center">
                <button 
                  type="button"
                  onClick={() => setLocation("/driver-auth")}
                  className="text-sm text-success hover:underline"
                  data-testid="link-switch-driver"
                >
                  Are you a driver? Sign in here
                </button>
              </div>
            </form>
          </Card>
        </TabsContent>
        
        <TabsContent value="signup">
          <Card className="p-6">
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Full Name</label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                  data-testid="input-signup-name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                  data-testid="input-signup-email"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Phone</label>
                <Input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={signupPhone}
                  onChange={(e) => setSignupPhone(e.target.value)}
                  required
                  data-testid="input-signup-phone"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                  minLength={6}
                  data-testid="input-signup-password"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-success hover:bg-success text-white"
                data-testid="button-signup-submit"
              >
                Create Rider Account
              </Button>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="mt-6 text-center">
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/")}
          data-testid="button-back-home"
        >
          ← Back to Home
        </Button>
      </div>
    </AuthLayout>
  );
}
