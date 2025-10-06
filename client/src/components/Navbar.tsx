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
            <Link href="/" data-testid="link-nav-home">
              <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">Home</a>
            </Link>
            <Link href="/book" data-testid="link-nav-book">
              <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">Book Ride</a>
            </Link>
            <Link href="/drive" data-testid="link-nav-drive">
              <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">Drive</a>
            </Link>
            <Link href="/support" data-testid="link-nav-support">
              <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md cursor-pointer">Support</a>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" data-testid="button-login">
              Sign In
            </Button>
            <Button className="bg-success hover:bg-success text-white" data-testid="button-signup">
              Get Started
            </Button>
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
                <a className="block px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-home">
                  Home
                </a>
              </Link>
              <Link href="/book">
                <a className="block px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-book">
                  Book Ride
                </a>
              </Link>
              <Link href="/drive">
                <a className="block px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-drive">
                  Drive
                </a>
              </Link>
              <Link href="/support">
                <a className="block px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="link-mobile-support">
                  Support
                </a>
              </Link>
              <div className="pt-3 space-y-2">
                <Button variant="ghost" className="w-full" data-testid="button-mobile-login">
                  Sign In
                </Button>
                <Button className="w-full bg-success hover:bg-success text-white" data-testid="button-mobile-signup">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
