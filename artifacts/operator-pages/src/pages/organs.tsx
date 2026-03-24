import { useListOrgans } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { PageTransition } from "@/components/page-transition";
import { Loader2, Activity, Server, Shield, Network, Command } from "lucide-react";
import { cn } from "@/lib/utils";

// Map abstract names to specific icons for visual flavor
const getIconForOrgan = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("livewire")) return <Network className="w-6 h-6" />;
  if (n.includes("concierge")) return <Server className="w-6 h-6" />;
  if (n.includes("ledger") || n.includes("validator")) return <Shield className="w-6 h-6" />;
  if (n.includes("tenant")) return <Command className="w-6 h-6" />;
  return <Activity className="w-6 h-6" />;
};

export default function OrgansPage() {
  const { data: organs, isLoading, isError } = useListOrgans({
    query: { retry: false }
  });

  return (
    <Layout>
      <PageTransition className="max-w-6xl mx-auto p-6 md:p-12 lg:p-16 min-h-full">
        <header className="mb-12 border-b border-border/50 pb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl text-primary font-display opacity-80">🜃</span>
            <div>
              <h1 className="text-3xl md:text-5xl font-display font-bold tracking-[0.2em] uppercase text-foreground">
                The Organs
              </h1>
              <p className="font-mono text-sm text-muted-foreground tracking-widest uppercase mt-2">
                Cross-Republic Engines
              </p>
            </div>
          </div>
        </header>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : isError || !organs ? (
          <div className="text-center border border-destructive/20 bg-destructive/5 p-8 rounded-sm">
            <p className="font-mono text-destructive tracking-widest">ERR_ORGAN_FAILURE: Engine telemetry unreadable.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {organs.map((organ) => (
              <div 
                key={organ.id} 
                className="bg-card border border-border p-6 rounded-sm relative overflow-hidden group hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(255,191,0,0.1)]"
              >
                {/* Status indicator line */}
                <div className={cn(
                  "absolute top-0 left-0 right-0 h-[2px]",
                  organ.status === 'operational' ? "bg-primary glow-border" :
                  organ.status === 'scaling' ? "bg-blue-500" : "bg-destructive"
                )} />

                <div className="flex justify-between items-start mb-6">
                  <div className={cn(
                    "p-3 rounded-sm border",
                    organ.status === 'operational' ? "bg-primary/10 border-primary/30 text-primary" :
                    organ.status === 'scaling' ? "bg-blue-500/10 border-blue-500/30 text-blue-500" : 
                    "bg-destructive/10 border-destructive/30 text-destructive"
                  )}>
                    {getIconForOrgan(organ.name)}
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">ID: {organ.id}</span>
                    <span className={cn(
                      "text-xs font-mono tracking-widest uppercase mt-1 px-2 py-0.5 rounded-sm",
                      organ.status === 'operational' ? "bg-primary/20 text-primary" :
                      organ.status === 'scaling' ? "bg-blue-500/20 text-blue-500" : 
                      "bg-destructive/20 text-destructive"
                    )}>
                      {organ.status}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-xl tracking-wider uppercase mb-2 group-hover:text-primary transition-colors">
                  {organ.name}
                </h3>
                
                <div className="font-mono text-xs text-primary/70 tracking-widest uppercase mb-4 pb-4 border-b border-border/50">
                  {organ.role}
                </div>

                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {organ.description}
                </p>

                {/* Decorative background element */}
                <div className="absolute -bottom-10 -right-10 text-9xl font-display text-muted/5 opacity-50 group-hover:text-primary/5 group-hover:scale-110 transition-all duration-700 pointer-events-none select-none">
                  🜃
                </div>
              </div>
            ))}
          </div>
        )}
      </PageTransition>
    </Layout>
  );
}
