import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { path: "/", label: "The Republic", sigil: "🜁", description: "Crown Layer" },
  { path: "/spine", label: "The Spine", sigil: "🜂", description: "Vertical Law" },
  { path: "/organs", label: "The Organs", sigil: "🜃", description: "Cross-Republic Engines" },
  { path: "/houses", label: "The Houses", sigil: "🜄", description: "Sovereign Brands" },
  { path: "/engines", label: "The Engines", sigil: "⚙", description: "Operational Machinery" },
  { path: "/interfaces", label: "The Interfaces", sigil: "⏣", description: "External & Internal Surfaces" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground overflow-hidden selection:bg-primary/30">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-border bg-background/80 backdrop-blur-md z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <span className="text-primary font-display text-xl">🜁</span>
          <span className="font-display font-semibold tracking-widest text-sm uppercase">Republic</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {(isMobileMenuOpen || typeof window !== 'undefined' && window.innerWidth >= 768) && (
          <motion.nav
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed md:static top-16 md:top-0 left-0 bottom-0 z-40 w-72 border-r border-sidebar-border bg-sidebar flex flex-col",
              "md:translate-x-0"
            )}
          >
            <div className="hidden md:flex p-8 pb-4 items-center gap-4 border-b border-sidebar-border/50">
              <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary glow-text text-xl">
                🜁
              </div>
              <div>
                <h1 className="font-display text-sm tracking-[0.2em] text-primary uppercase">Operator</h1>
                <p className="text-xs font-mono text-muted-foreground tracking-wider">Terminal . 01</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
              <div className="text-[10px] font-mono text-muted-foreground/50 tracking-widest uppercase mb-4 px-4">
                Directory / Sequence
              </div>
              {NAV_ITEMS.map((item) => {
                const isActive = location === item.path;
                return (
                  <Link 
                    key={item.path} 
                    href={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-4 px-4 py-3 rounded-sm transition-all duration-300 group relative",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-sidebar-foreground hover:bg-secondary hover:text-primary"
                    )}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="activeIndicator"
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary glow-border"
                      />
                    )}
                    <span className={cn(
                      "text-xl font-display transition-transform duration-300 group-hover:scale-110",
                      isActive ? "glow-text" : "opacity-50"
                    )}>
                      {item.sigil}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-display tracking-widest text-xs uppercase">{item.label}</span>
                      <span className="font-mono text-[10px] text-muted-foreground opacity-70">{item.description}</span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="p-6 border-t border-sidebar-border/50">
              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-primary/80 animate-pulse" />
                <span>Uplink Secured</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 relative md:ml-0 pt-16 md:pt-0 overflow-y-auto h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        {children}
      </main>
    </div>
  );
}
