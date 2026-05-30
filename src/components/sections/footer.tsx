import { IktajMonogram } from "@/components/brand/iktaj-monogram";

const footerLinks = [
  {
    title: "Platform",
    links: ["Trading Signals", "Portfolio Intelligence", "Education", "War Room"],
  },
  {
    title: "Company",
    links: ["About IKTAJ GROUP", "Leadership", "Careers", "Press"],
  },
  {
    title: "Legal",
    links: ["Terms of Service", "Privacy Policy", "Risk Disclosure", "Compliance"],
  },
];

export function Footer() {
  return (
    <footer className="relative py-16 lg:py-20 border-t border-border-line/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <IktajMonogram size={36} />
              <div>
                <div className="font-display text-sm font-semibold text-text-primary tracking-[0.08em]">
                  SB TRADEX
                </div>
                <div className="text-[9px] uppercase tracking-wide-sacred text-text-muted">
                  by IKTAJ GROUP
                </div>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-sm mb-6">
              An invite-only ecosystem for serious capital. Premium trading education,
              high-conviction signals, and institutional-grade intelligence.
            </p>
            <div className="text-[10px] uppercase tracking-sacred text-accent-gold/70 font-medium">
              Where Capital Meets Conviction
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-[10px] uppercase tracking-wide-sacred text-text-muted font-semibold mb-5">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-secondary hover:text-accent-gold transition-colors duration-300 luxury-ease"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border-line/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-text-muted text-xs">
            © {new Date().getFullYear()} IKTAJ GROUP. All rights reserved.
          </div>
          <div className="text-[10px] uppercase tracking-sacred text-text-muted/50">
            Founded by Ikbal Malik
          </div>
          <div className="flex items-center gap-1">
            <span className="text-text-muted text-xs">Risk Warning:</span>
            <span className="text-text-muted/60 text-[10px]">
              Trading involves substantial risk of loss.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
