import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Clock, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const luxuryEase = [0.23, 1.0, 0.32, 1.0] as const;

interface Signal {
  id: string;
  pair: string;
  direction: "LONG" | "SHORT";
  entry: string;
  stopLoss: string;
  takeProfit: string;
  riskReward: string;
  confidence: number;
  timeframe: string;
  status: "ACTIVE" | "HIT_TP" | "PENDING";
  pnl?: string;
}

const signals: Signal[] = [
  {
    id: "SIG-0847",
    pair: "EUR/USD",
    direction: "LONG",
    entry: "1.0892",
    stopLoss: "1.0845",
    takeProfit: "1.0978",
    riskReward: "1:1.83",
    confidence: 94,
    timeframe: "4H",
    status: "ACTIVE",
    pnl: "+1.24%",
  },
  {
    id: "SIG-0846",
    pair: "BTC/USD",
    direction: "LONG",
    entry: "67,240",
    stopLoss: "65,800",
    takeProfit: "71,500",
    riskReward: "1:2.96",
    confidence: 89,
    timeframe: "1D",
    status: "HIT_TP",
    pnl: "+6.33%",
  },
  {
    id: "SIG-0845",
    pair: "GBP/JPY",
    direction: "SHORT",
    entry: "193.420",
    stopLoss: "194.100",
    takeProfit: "191.800",
    riskReward: "1:2.38",
    confidence: 91,
    timeframe: "4H",
    status: "HIT_TP",
    pnl: "+3.87%",
  },
  {
    id: "SIG-0844",
    pair: "XAU/USD",
    direction: "LONG",
    entry: "2,342.50",
    stopLoss: "2,318.00",
    takeProfit: "2,398.00",
    riskReward: "1:2.27",
    confidence: 87,
    timeframe: "1D",
    status: "ACTIVE",
    pnl: "+0.82%",
  },
];

export function SignalPreview() {
  return (
    <section id="signals" className="relative py-24 lg:py-32 bg-bg-secondary/50">
      {/* Subtle top/bottom borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-line to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border-line to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
          viewport={{ once: true }}
          className="text-center mb-14 lg:mb-18"
        >
          <span className="text-[10px] uppercase tracking-wide-sacred text-accent-gold font-medium mb-4 block">
            Live Signal Feed
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary mb-5">
            Precision at Scale
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Every signal is algorithmically generated, institutionally validated,
            and delivered with surgical precision.
          </p>
        </motion.div>

        {/* Signal cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {signals.map((signal, i) => (
            <motion.div
              key={signal.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: luxuryEase }}
              viewport={{ once: true, margin: "-30px" }}
            >
              <SignalCard signal={signal} />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: luxuryEase }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-text-muted text-xs uppercase tracking-sacred">
            Showing 4 of 847 signals delivered this quarter
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function SignalCard({ signal }: { signal: Signal }) {
  const isLong = signal.direction === "LONG";
  const isActive = signal.status === "ACTIVE";

  return (
    <Card variant="glass" hoverable className="group">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-[4px] flex items-center justify-center ${
              isLong
                ? "bg-profit/[0.08] text-profit border border-profit/15"
                : "bg-loss/[0.08] text-loss border border-loss/15"
            }`}
          >
            {isLong ? (
              <ArrowUpRight size={16} strokeWidth={2.5} />
            ) : (
              <ArrowDownRight size={16} strokeWidth={2.5} />
            )}
          </div>
          <div>
            <div className="font-display text-sm font-semibold text-text-primary">
              {signal.pair}
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] uppercase tracking-sacred font-bold ${
                  isLong ? "text-profit" : "text-loss"
                }`}
              >
                {signal.direction}
              </span>
              <span className="text-text-muted text-[10px]">•</span>
              <span className="text-text-muted text-[10px] uppercase tracking-sacred flex items-center gap-1">
                <Clock size={10} strokeWidth={2} />
                {signal.timeframe}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span
            className={`text-[10px] uppercase tracking-sacred font-semibold px-2 py-0.5 rounded-[2px] ${
              isActive
                ? "bg-accent-gold/10 text-accent-gold border border-accent-gold/20"
                : "bg-profit/10 text-profit border border-profit/20"
            }`}
          >
            {signal.status === "HIT_TP" ? "TP HIT" : signal.status}
          </span>
          {signal.pnl && (
            <span
              className={`font-data text-sm font-bold ${
                signal.pnl.startsWith("+") ? "text-profit" : "text-loss"
              }`}
            >
              {signal.pnl}
            </span>
          )}
        </div>
      </div>

      {/* Data grid */}
      <div className="grid grid-cols-4 gap-3">
        <DataCell label="Entry" value={signal.entry} />
        <DataCell label="Stop Loss" value={signal.stopLoss} valueClass="text-loss/80" />
        <DataCell label="Take Profit" value={signal.takeProfit} valueClass="text-profit/80" />
        <DataCell label="R:R" value={signal.riskReward} />
      </div>

      {/* Confidence bar */}
      <div className="mt-4 pt-4 border-t border-border-line/30">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] uppercase tracking-sacred text-text-muted font-medium flex items-center gap-1.5">
            <TrendingUp size={10} strokeWidth={2} />
            Confidence
          </span>
          <span className="font-data text-xs font-semibold text-accent-gold">
            {signal.confidence}%
          </span>
        </div>
        <div className="h-1 bg-surface-hover rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${signal.confidence}%` }}
            transition={{ duration: 1.2, delay: 0.3, ease: luxuryEase }}
            viewport={{ once: true }}
            className="h-full rounded-full bg-gradient-to-r from-accent-gold/60 to-accent-gold"
          />
        </div>
      </div>

      {/* Signal ID */}
      <div className="mt-3 flex justify-end">
        <span className="font-data text-[10px] text-text-muted/50">{signal.id}</span>
      </div>
    </Card>
  );
}

function DataCell({
  label,
  value,
  valueClass = "text-text-primary",
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-sacred text-text-muted font-medium mb-1">
        {label}
      </div>
      <div className={`font-data text-xs font-medium ${valueClass}`}>{value}</div>
    </div>
  );
}
