import { motion } from "framer-motion";
import {
  Target,
  BarChart3,
  Brain,
  Lock,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const luxuryEase = [0.23, 1.0, 0.32, 1.0] as const;

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  accent?: boolean;
}

const features: Feature[] = [
  {
    icon: <Target size={20} strokeWidth={2} />,
    title: "High-Conviction Signals",
    description:
      "Algorithmically filtered, institutionally vetted trade signals with precise entry, stop-loss, and take-profit levels. No noise. Only conviction.",
    accent: true,
  },
  {
    icon: <BarChart3 size={20} strokeWidth={2} />,
    title: "Portfolio Intelligence",
    description:
      "Real-time portfolio analytics with risk decomposition, correlation matrices, and drawdown analysis. Institutional-grade visibility.",
  },
  {
    icon: <Brain size={20} strokeWidth={2} />,
    title: "Trading Education",
    description:
      "Masterclass-level curriculum from practitioners who have managed nine-figure books. Theory refined through decades of live capital deployment.",
  },
  {
    icon: <Lock size={20} strokeWidth={2} />,
    title: "Vault-Grade Security",
    description:
      "End-to-end encrypted communications, zero-knowledge architecture, and SOC 2 Type II compliance. Your strategies remain yours.",
  },
  {
    icon: <TrendingUp size={20} strokeWidth={2} />,
    title: "Market Regime Analysis",
    description:
      "Proprietary regime detection models that identify macro shifts before they become consensus. Positioning advantage, quantified.",
    accent: true,
  },
  {
    icon: <Users size={20} strokeWidth={2} />,
    title: "Private War Room",
    description:
      "An invite-only community of 1,247 verified traders, fund managers, and family office principals. Curated discourse, zero noise.",
  },
];

export function Features() {
  return (
    <section id="platform" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="text-[10px] uppercase tracking-wide-sacred text-accent-gold font-medium mb-4 block">
            The Platform
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-5">
            Architect of Wealth
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Every tool, signal, and insight engineered to give you the unfair advantage
            that separates operators from spectators.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: luxuryEase }}
              viewport={{ once: true, margin: "-30px" }}
            >
              <Card
                variant={feature.accent ? "gold" : "default"}
                hoverable
                className="h-full group"
              >
                <CardContent>
                  <div className="w-10 h-10 rounded-[4px] bg-accent-gold/[0.08] border border-accent-gold/10 flex items-center justify-center text-accent-gold mb-5 group-hover:bg-accent-gold/[0.14] group-hover:border-accent-gold/20 transition-all duration-500 luxury-ease">
                    {feature.icon}
                  </div>
                  <h3 className="font-display text-base font-semibold text-text-primary mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
