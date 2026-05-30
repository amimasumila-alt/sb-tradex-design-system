import { motion } from "framer-motion";
import { ArrowUpRight, Shield, Zap } from "lucide-react";
import { IktajMonogram } from "@/components/brand/iktaj-monogram";
import { Button } from "@/components/ui/button";

const luxuryEase = [0.23, 1.0, 0.32, 1.0] as const;

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-0">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-accent-gold/[0.03] blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-accent-violet/[0.04] blur-[100px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-accent-gold/[0.02] blur-[80px]" />
      </div>

      {/* Grid lines background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(197,162,62,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(197,162,62,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px"
        }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        {/* Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: luxuryEase }}
          className="flex justify-center mb-10"
        >
          <div className="relative">
            <IktajMonogram size={64} />
            <div className="absolute inset-0 animate-pulse-glow rounded-full" />
          </div>
        </motion.div>

        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: luxuryEase }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent-gold/50" />
          <span className="text-[10px] uppercase tracking-wide-sacred text-accent-gold font-medium">
            Invite-Only Trading Ecosystem
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent-gold/50" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: luxuryEase }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.9] mb-8"
        >
          <span className="text-text-primary">Where Capital</span>
          <br />
          <span className="text-gradient-gold">Meets Conviction</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: luxuryEase }}
          className="font-body text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Premium trading education, high-conviction signals, and institutional-grade
          portfolio intelligence. A private war room for those who move markets.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: luxuryEase }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Button variant="primary" size="lg">
            <span>Request Access</span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </Button>
          <Button variant="outline" size="lg">
            Explore Platform
          </Button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: luxuryEase }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
        >
          <TrustBadge icon={<Shield size={16} strokeWidth={2} />} label="256-Bit Encrypted" />
          <TrustBadge icon={<Zap size={16} strokeWidth={2} />} label="Real-Time Signals" />
          <TrustBadge
            icon={
              <span className="font-data text-xs font-bold text-profit">92%</span>
            }
            label="Signal Accuracy"
          />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
    </section>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2.5 text-text-muted">
      <span className="text-accent-gold/70">{icon}</span>
      <span className="text-[10px] uppercase tracking-sacred font-medium">{label}</span>
    </div>
  );
}
