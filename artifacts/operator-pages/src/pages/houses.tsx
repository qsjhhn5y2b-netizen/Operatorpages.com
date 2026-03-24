import { useListHouses } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { PageTransition } from "@/components/page-transition";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HousesPage() {
  const { data: houses, isLoading, isError } = useListHouses({
    query: { retry: false }
  });

  return (
    <Layout>
      <PageTransition className="max-w-6xl mx-auto p-6 md:p-12 lg:p-16 min-h-full">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl text-primary font-display opacity-80">🜄</span>
              <h1 className="text-3xl md:text-5xl font-display font-bold tracking-[0.2em] uppercase text-foreground">
                The Houses
              </h1>
            </div>
            <p className="font-mono text-sm text-muted-foreground tracking-widest uppercase md:ml-12">
              Sovereign Brands & Domains
            </p>
          </div>
          
          <div className="font-mono text-xs text-muted-foreground/50 tracking-widest border border-border/50 px-4 py-2 bg-secondary/50">
            TOTAL ENCLAVES: {houses?.length || '0'}
          </div>
        </header>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : isError || !houses ? (
          <div className="text-center border border-destructive/20 bg-destructive/5 p-8 rounded-sm">
            <p className="font-mono text-destructive tracking-widest">ERR_HOUSE_SILENT: No sovereign signals detected.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {houses.map((house) => (
              <div 
                key={house.id}
                className={cn(
                  "relative flex flex-col border p-8 md:p-10 transition-all duration-500",
                  house.status === 'active' 
                    ? "bg-card border-primary/30 shadow-[inset_0_0_60px_-20px_rgba(255,191,0,0.05)] hover:border-primary" 
                    : house.status === 'charter'
                    ? "bg-secondary/30 border-border/50 border-dashed"
                    : "bg-background border-border/20 opacity-60 grayscale"
                )}
              >
                {/* Decorative Corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/50" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/50" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/50" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/50" />

                <div className="flex justify-between items-start mb-8">
                  <div className="text-5xl md:text-7xl text-primary font-display opacity-90 drop-shadow-[0_0_15px_rgba(255,191,0,0.3)]">
                    {house.sigil}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={cn(
                      "font-mono text-[10px] tracking-widest uppercase px-3 py-1 border",
                      house.status === 'active' ? "border-primary text-primary bg-primary/10" :
                      house.status === 'charter' ? "border-muted-foreground text-muted-foreground bg-secondary" :
                      "border-border text-muted-foreground"
                    )}>
                      Status: {house.status}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
                      ID: {house.id}
                    </span>
                  </div>
                </div>

                <div className="mt-auto">
                  <h2 className="font-display text-3xl md:text-4xl tracking-widest uppercase mb-4 text-foreground">
                    {house.name}
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase mb-2">Doctrine</h4>
                      <p className="font-display text-lg leading-relaxed text-foreground/80 border-l border-border pl-4 italic">
                        "{house.doctrine}"
                      </p>
                    </div>

                    <div className="pt-6 border-t border-border/50">
                      <h4 className="font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase mb-2">Cadence</h4>
                      <div className="font-mono text-sm text-primary tracking-widest">
                        {house.cadence}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </PageTransition>
    </Layout>
  );
}
