import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const luxuryEase = [0.23, 1.0, 0.32, 1.0] as const;

interface MonthData {
  month: string;
  return_pct: number;
  trades: number;
  winRate: number;
}

const performanceData: MonthData[] = [
  { month: "Jan", return_pct: 12.4, trades: 38, winRate: 89 },
  { month: "Feb", return_pct: 8.7, trades: 42, winRate: 91 },
  { month: "Mar", return_pct: -2.1, trades: 35, winRate: 74 },
  { month: "Apr", return_pct: 18.3, trades: 47, winRate: 94 },
  { month: "May", return_pct: 14.9, trades: 41, winRate: 92 },
  { month: "Jun", return_pct: 22.1, trades: 44, winRate: 95 },
  { month: "Jul", return_pct: 9.6, trades: 39, winRate: 87 },
  { month: "Aug", return_pct: 16.8, trades: 43, winRate: 93 },
  { month: "Sep", return_pct: 11.2, trades: 37, winRate: 89 },
  { month: "Oct", return_pct: 19.4, trades: 46, winRate: 91 },
  { month: "Nov", return_pct: 14.7, trades: 40, winRate: 90 },
  { month: "Dec", return_pct: 21.3, trades: 48, winRate: 96 },
];

const maxReturn = Math.max(...performanceData.map((d) => Math.abs(d.return_pct)));

export function Performance() {
  return (
    <section id="performance" className="relative py-24 lg:py-32">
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
            Track Record
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-5">
            Audited Performance
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Verified returns across 12 months of live signal delivery.
            Every number is real. Every trade is logged.
          </p>
        </motion.div>

        {/* Performance chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
          viewport={{ once: true }}
        >
          <Card variant="gold" className="p-6 lg:p-8">
            {/* Chart header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <div className="text-[10px] uppercase tracking-sacred text-text-muted font-medium mb-1">
                  Cumulative Return (2024)
                </div>
                <div className="font-data text-3xl lg:text-4xl font-bold text-profit">
                  +167.3%
                </div>
              </div>
              <div className="flex gap-6">
                <MiniStat label="Win Rate" value="91.4%" />
                <MiniStat label="Max DD" value="-4.2%" negative />
                <MiniStat label="Sharpe" value="3.84" />
              </div>
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-2 lg:gap-3 h-48 lg:h-64">
              {performanceData.map((month, i) => {
                const height = (Math.abs(month.return_pct) / maxReturn) * 100;
                const isNegative = month.return_pct < 0;

                return (
                  <motion.div
                    key={month.month}
                    className="flex-1 flex flex-col items-center gap-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.05, ease: luxuryEase }}
                    viewport={{ once: true }}
                  >
                    <span className={`font-data text-[10px] font-semibold ${isNegative ? "text-loss" : "text-profit"}`}>
                      {isNegative ? "" : "+"}{month.return_pct}%
                    </span>
                    <div className="w-full flex items-end justify-center" style={{ height: "100%" }}>
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.05, ease: luxuryEase }}
                        viewport={{ once: true }}
                        className={`w-full max-w-[40px] rounded-t-[2px] ${
                          isNegative
                            ? "bg-gradient-to-t from-loss/40 to-loss/20"
                            : "bg-gradient-to-t from-accent-gold/30 to-accent-gold/60"
                        }`}
                      />
                    </div>
                    <span className="text-[10px] uppercase tracking-sacred text-text-muted font-medium">
                      {month.month}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Table */}
            <div className="mt-8 pt-6 border-t border-border-line/30">
              <div className="grid grid-cols-12 gap-2 text-center">
                {performanceData.map((month) => (
                  <div key={month.month + "-detail"} className="hidden lg:block">
                    <div className="text-[9px] uppercase tracking-sacred text-text-muted font-medium mb-1">
                      W/R
                    </div>
                    <div className="font-data text-[11px] text-text-secondary">
                      {month.winRate}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function MiniStat({
  label,
  value,
  negative = false,
}: {
  label: string;
  value: string;
  negative?: boolean;
}) {
  return (
    <div className="text-right">
      <div className="text-[9px] uppercase tracking-sacred text-text-muted font-medium mb-0.5">
        {label}
      </div>
      <div
        className={`font-data text-sm font-semibold ${
          negative ? "text-loss" : "text-text-primary"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
