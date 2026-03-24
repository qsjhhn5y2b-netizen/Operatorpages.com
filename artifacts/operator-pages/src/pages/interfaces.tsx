import { Layout } from "@/components/layout";
import { PageTransition } from "@/components/page-transition";
import { Globe, Radio, Monitor, KeySquare } from "lucide-react";

const INTERFACES = [
  {
    category: "Gateways",
    items: ["Central Authentication", "Cross-House Router", "API Perimeter Alpha"],
    icon: <KeySquare className="w-8 h-8" />
  },
  {
    category: "Broadcast Channels",
    items: ["Public Doctrine Feed", "Internal State Updates", "Emergency Pulse"],
    icon: <Radio className="w-8 h-8" />
  },
  {
    category: "Operator Dashboards",
    items: ["Crown Command (Current)", "Ledger Audit Trail", "Engine Telemetry"],
    icon: <Monitor className="w-8 h-8" />
  },
  {
    category: "Brand Front Doors",
    items: ["Oil & Blood Main", "Quiet Pan Concierge", "Livewire Signal Portal"],
    icon: <Globe className="w-8 h-8" />
  }
];

export default function InterfacesPage() {
  return (
    <Layout>
      <PageTransition className="max-w-6xl mx-auto p-6 md:p-12 lg:p-16 min-h-full">
        <header className="mb-16 text-center max-w-2xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full border border-primary/30 flex items-center justify-center text-4xl text-primary font-display glow-border">
              ⏣
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-[0.2em] uppercase text-foreground mb-4">
            The Interfaces
          </h1>
          <p className="font-mono text-sm text-muted-foreground tracking-widest uppercase leading-relaxed">
            Where the Republic touches the world. Gateways, Broadcast channels, Ritual surfaces, Operator dashboards, Brand front doors.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INTERFACES.map((section, idx) => (
            <div key={idx} className="group relative border border-border bg-card p-8 hover:border-primary/50 transition-colors">
              <div className="absolute top-0 right-0 p-4 text-muted-foreground/20 group-hover:text-primary/20 transition-colors">
                {section.icon}
              </div>
              
              <h3 className="font-display text-2xl tracking-widest uppercase text-foreground mb-6 flex items-center gap-3">
                <span className="text-primary font-mono text-sm">0{idx + 1}</span>
                {section.category}
              </h3>
              
              <ul className="space-y-4">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-4 font-mono text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 bg-primary/50 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 pt-4 border-t border-border/50">
                <button className="font-mono text-xs text-primary uppercase tracking-widest hover:text-primary-foreground hover:bg-primary px-3 py-1.5 rounded-sm transition-colors border border-primary border-transparent hover:border-primary">
                  Inspect Surface &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </PageTransition>
    </Layout>
  );
}
