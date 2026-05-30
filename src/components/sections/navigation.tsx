import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SbTradexLogo } from "@/components/brand/sb-tradex-logo";
import { Button } from "@/components/ui/button";


const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Signals", href: "#signals" },
  { label: "Performance", href: "#performance" },
  { label: "Membership", href: "#membership" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.23, 1.0, 0.32, 1.0] }}
      className="fixed top-0 left-0 right-0 z-50 glass gold-line-bottom"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <SbTradexLogo />

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-sacred font-medium text-text-secondary hover:text-accent-gold transition-colors duration-300 luxury-ease"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Login
            </Button>
            <Button variant="outline" size="sm">
              Request Access
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-text-secondary hover:text-accent-gold transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1.0, 0.32, 1.0] }}
            className="lg:hidden overflow-hidden border-t border-border-line/40"
          >
            <div className="px-6 py-6 space-y-4 bg-bg-secondary/95">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-xs uppercase tracking-sacred font-medium text-text-secondary hover:text-accent-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Button variant="ghost" size="sm">Login</Button>
                <Button variant="outline" size="sm">Request Access</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
