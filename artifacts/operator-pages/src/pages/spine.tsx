import { useGetSpine } from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { PageTransition } from "@/components/page-transition";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function SpinePage() {
  const { data: spine, isLoading, isError } = useGetSpine({
    query: { retry: false }
  });

  return (
    <Layout>
      <PageTransition className="max-w-4xl mx-auto p-6 md:p-12 lg:p-16 min-h-full">
        <header className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl text-primary font-display opacity-80">🜂</span>
            <h1 className="text-3xl md:text-5xl font-display font-bold tracking-[0.2em] uppercase text-foreground">
              The Spine
            </h1>
          </div>
          <p className="font-mono text-sm text-muted-foreground tracking-widest uppercase ml-12">
            Five-Layer Stack / Vertical Law
          </p>
        </header>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : isError || !spine ? (
           <div className="text-center border border-destructive/20 bg-destructive/5 p-8 rounded-sm">
            <p className="font-mono text-destructive tracking-widest">ERR_SPINE_FRACTURE: Unable to load layer stack.</p>
          </div>
        ) : (
          <div className="relative">
            {/* The literal 'spine' line */}
            <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

            <div className="space-y-12">
              {spine.layers.map((layer, index) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  key={layer.level} 
                  className="relative pl-16 md:pl-32"
                >
                  {/* Node point */}
                  <div className="absolute left-[21px] md:left-[45px] top-4 w-3 h-3 bg-background border-2 border-primary rounded-full glow-border transform -translate-x-1/2" />
                  
                  {/* Level indicator */}
                  <div className="absolute left-0 top-3 font-mono text-xs text-primary/70 -translate-x-full pr-8 hidden md:block">
                    LVL.0{layer.level}
                  </div>

                  <div className="bg-card border border-border/50 hover:border-primary/30 transition-colors p-6 md:p-8 rounded-sm group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                    
                    <h3 className="font-display text-2xl tracking-widest uppercase mb-2 text-foreground group-hover:text-primary transition-colors">
                      {layer.name}
                    </h3>
                    <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-6">
                      {layer.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {layer.elements.map((el, i) => (
                        <span key={i} className="px-3 py-1 bg-secondary border border-border text-xs font-mono text-foreground tracking-wider uppercase">
                          {el}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </PageTransition>
    </Layout>
  );
}
