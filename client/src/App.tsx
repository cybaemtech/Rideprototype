import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import Book from "@/pages/Book";
import Drive from "@/pages/Drive";
import Support from "@/pages/Support";
import History from "@/pages/History";
import RiderAuth from "@/pages/RiderAuth";
import DriverAuth from "@/pages/DriverAuth";
import RiderDashboard from "@/pages/RiderDashboard";
import DriverDashboard from "@/pages/DriverDashboard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/book" component={Book} />
      <Route path="/drive" component={Drive} />
      <Route path="/support" component={Support} />
      <Route path="/history" component={History} />
      <Route path="/rider-auth" component={RiderAuth} />
      <Route path="/driver-auth" component={DriverAuth} />
      <Route path="/rider-dashboard" component={RiderDashboard} />
      <Route path="/driver-dashboard" component={DriverDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
