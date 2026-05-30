import { motion } from "framer-motion";

const luxuryEase = [0.23, 1.0, 0.32, 1.0] as const;

interface StatItem {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
  color?: string;
}

const stats: StatItem[] = [
  { value: "$2.4B+", label: "Capital Under Guidance", color: "text-text-primary" },
  { value: "92.3%", label: "Signal Accuracy (12M)", color: "text-profit" },
  { value: "1,247", label: "Active Members", color: "text-text-primary" },
  { value: "+184%", label: "Avg. Portfolio Return", color: "text-profit" },
];

export function StatsBar() {
  return (
    <section className="relative py-16 lg:py-20 border-y border-border-line/40">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-gold/[0.02] to-transparent pointer-events-none" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: luxuryEase }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-center"
            >
              <div className={`font-data text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2 ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-wide-sacred text-text-muted font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
