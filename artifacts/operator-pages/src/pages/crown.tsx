import { useGetRepublic } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { PageTransition } from "@/components/page-transition";
import { Loader2 } from "lucide-react";

export default function CrownPage() {
  // In a real scenario, this fetches from the backend. 
  // If the backend isn't ready, it will fail gracefully and we should handle it.
  const { data: republic, isLoading, isError } = useGetRepublic({
    query: { retry: false }
  });

  return (
    <Layout>
      <PageTransition className="max-w-5xl mx-auto p-6 md:p-12 lg:p-24 min-h-full flex flex-col justify-center">
        
        <div className="text-center mb-16 space-y-6">
          <div className="inline-block">
            <span className="text-6xl md:text-8xl text-primary glow-text font-display opacity-80">🜁</span>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-display font-black tracking-[0.15em] uppercase text-foreground">
            {isLoading ? "Synchronizing..." : republic?.name || "The Republic"}
          </h1>
          
          <div className="w-24 h-[1px] bg-primary/50 mx-auto glow-border" />
          
          <p className="text-lg md:text-2xl font-display tracking-widest text-muted-foreground uppercase">
            {republic?.tagline || "The Unbroken Center"}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : isError || !republic ? (
          <div className="text-center border border-destructive/20 bg-destructive/5 p-8 rounded-sm">
            <p className="font-mono text-destructive tracking-widest">ERR_UPLINK_SEVERED: Unable to retrieve Crown doctrine.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            
            <div className="space-y-12">
              <section>
                <h3 className="font-mono text-sm text-primary tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-primary inline-block"/>
                  Mythic Constant
                </h3>
                <p className="font-display text-xl md:text-2xl leading-relaxed text-foreground/90 border-l border-primary/30 pl-6 py-2">
                  "{republic.mythicConstant}"
                </p>
              </section>

              <section>
                <h3 className="font-mono text-sm text-primary tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-primary inline-block"/>
                  Core Law
                </h3>
                <div className="bg-card border border-border p-6 font-mono text-sm leading-loose text-muted-foreground">
                  {republic.law}
                </div>
              </section>
            </div>

            <div className="space-y-12">
              <section>
                <h3 className="font-mono text-sm text-primary tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-primary inline-block"/>
                  Structure Protocol
                </h3>
                <ul className="space-y-4 font-display tracking-widest uppercase text-sm">
                  {republic.layers.map((layer, idx) => (
                    <li key={idx} className="flex items-center gap-4 group">
                      <span className="text-primary/50 font-mono">0{idx + 1}</span>
                      <span className="w-full border-b border-border/50 group-hover:border-primary/50 transition-colors pb-1">
                        {layer}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-mono text-sm text-primary tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-primary inline-block"/>
                  Operating Cadence
                </h3>
                <div className="inline-flex items-center gap-3 px-4 py-2 border border-primary/20 bg-primary/5 rounded-sm">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="font-mono text-primary tracking-widest">{republic.cadence}</span>
                </div>
              </section>
            </div>

          </div>
        )}

      </PageTransition>
    </Layout>
  );
}
