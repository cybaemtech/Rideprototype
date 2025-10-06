import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-success rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-xl font-bold">RideNow</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/">
              <button className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer" data-testid="link-nav-home">Home</button>
            </Link>
            <Link href="/book">
              <button className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer" data-testid="link-nav-book">Book Ride</button>
            </Link>
            <Link href="/drive">
              <button className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer" data-testid="link-nav-drive">Drive</button>
            </Link>
            <Link href="/support">
              <button className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer" data-testid="link-nav-support">Support</button>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/rider-auth">
              <Button variant="ghost" data-testid="button-login">
                Sign In
              </Button>
            </Link>
            <Link href="/rider-auth">
              <Button className="bg-success hover:bg-success text-white" data-testid="button-signup">
                Get Started
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-background overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              <Link href="/">
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-home">
                  Home
                </button>
              </Link>
              <Link href="/book">
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-book">
                  Book Ride
                </button>
              </Link>
              <Link href="/drive">
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-drive">
                  Drive
                </button>
              </Link>
              <Link href="/support">
                <button className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-support">
                  Support
                </button>
              </Link>
              <div className="pt-3 space-y-2">
                <Link href="/rider-auth">
                  <Button variant="ghost" className="w-full" data-testid="button-mobile-login">
                    Sign In
                  </Button>
                </Link>
                <Link href="/rider-auth">
                  <Button className="w-full bg-success hover:bg-success text-white" data-testid="button-mobile-signup">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
