import { motion } from "framer-motion";
import { Check, Crown, Gem, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const luxuryEase = [0.23, 1.0, 0.32, 1.0] as const;

interface Tier {
  name: string;
  icon: React.ReactNode;
  price: string;
  period: string;
  description: string;
  features: string[];
  accent: boolean;
  badge?: string;
  cta: string;
}

const tiers: Tier[] = [
  {
    name: "Operator",
    icon: <Star size={20} strokeWidth={2} />,
    price: "$497",
    period: "/month",
    description: "Core access for serious individual traders ready to elevate.",
    features: [
      "All trading signals (Forex, Crypto, Indices)",
      "Real-time signal notifications",
      "Weekly market regime reports",
      "Community war room access",
      "Video masterclass library",
      "Portfolio tracking dashboard",
    ],
    accent: false,
    cta: "Request Access",
  },
  {
    name: "Institutional",
    icon: <Crown size={20} strokeWidth={2} />,
    price: "$2,497",
    period: "/month",
    description: "For fund managers, family offices, and those deploying serious capital.",
    features: [
      "Everything in Operator",
      "Priority signal delivery (<30s)",
      "1-on-1 strategy sessions (monthly)",
      "Custom risk profiling",
      "API access for signal integration",
      "Dedicated account manager",
      "Proprietary research reports",
      "Direct line to senior analysts",
    ],
    accent: true,
    badge: "Most Selected",
    cta: "Apply Now",
  },
  {
    name: "Sovereign",
    icon: <Gem size={20} strokeWidth={2} />,
    price: "Custom",
    period: "",
    description: "Bespoke partnerships for ultra-high-net-worth principals and allocators.",
    features: [
      "Everything in Institutional",
      "Co-investment opportunities",
      "Proprietary alpha models",
      "White-glove onboarding",
      "Annual strategy retreat access",
      "Board-level market briefings",
    ],
    accent: false,
    cta: "Private Inquiry",
  },
];

export function Membership() {
  return (
    <section id="membership" className="relative py-24 lg:py-32 bg-bg-secondary/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-line to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-line to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
          viewport={{ once: true }}
          className="text-center mb-14 lg:mb-18"
        >
          <span className="text-[10px] uppercase tracking-wide-sacred text-accent-gold font-medium mb-4 block">
            Membership
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-5">
            Choose Your Tier
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Every tier is an investment in decisive advantage.
            Access is granted on application only.
          </p>
        </motion.div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: luxuryEase }}
              viewport={{ once: true, margin: "-30px" }}
            >
              <Card
                variant={tier.accent ? "gold" : "default"}
                className={`relative h-full flex flex-col ${
                  tier.accent ? "lg:scale-[1.03]" : ""
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-gold text-bg-primary text-[10px] uppercase tracking-sacred font-bold rounded-[2px]">
                    {tier.badge}
                  </div>
                )}

                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-[4px] flex items-center justify-center ${
                      tier.accent
                        ? "bg-accent-gold/15 text-accent-gold border border-accent-gold/20"
                        : "bg-surface-hover text-text-secondary border border-border-line/50"
                    }`}>
                      {tier.icon}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-text-primary">
                        {tier.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-border-line/30">
                  <div className="flex items-baseline gap-1">
                    <span className={`font-data text-3xl font-bold ${
                      tier.accent ? "text-gradient-gold" : "text-text-primary"
                    }`}>
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-text-muted text-sm">{tier.period}</span>
                    )}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={14}
                        strokeWidth={2.5}
                        className={`mt-0.5 flex-shrink-0 ${
                          tier.accent ? "text-accent-gold" : "text-text-muted"
                        }`}
                      />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={tier.accent ? "primary" : "outline"}
                  size="md"
                  className="w-full"
                >
                  {tier.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
