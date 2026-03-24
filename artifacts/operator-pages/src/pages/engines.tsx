import { Layout } from "@/components/layout";
import { PageTransition } from "@/components/page-transition";
import { Settings2, Workflow, Database, Zap } from "lucide-react";

// Mock data representing operational machinery inside houses
const ENGINE_TYPES = [
  {
    id: "ENG-WKFL-01",
    type: "Workflow",
    name: "Standard Procurement Ritual",
    house: "Oil & Blood Brotherhood",
    status: "Active",
    icon: <Workflow className="w-5 h-5" />
  },
  {
    id: "ENG-APP-04",
    type: "Application",
    name: "Silent Comms Terminal",
    house: "Quiet Pan",
    status: "Active",
    icon: <Database className="w-5 h-5" />
  },
  {
    id: "ENG-TOOL-99",
    type: "Tool",
    name: "Signal Amplifier v2",
    house: "Livewire Tek",
    status: "Maintenance",
    icon: <Zap className="w-5 h-5" />
  },
  {
    id: "ENG-RIT-00",
    type: "Ritual",
    name: "Initiation Sequence Alpha",
    house: "All Houses",
    status: "Active",
    icon: <Settings2 className="w-5 h-5" />
  }
];

export default function EnginesPage() {
  return (
    <Layout>
      <PageTransition className="max-w-6xl mx-auto p-6 md:p-12 lg:p-16 min-h-full">
        <header className="mb-12 border-b border-border/50 pb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl text-primary font-display opacity-80">⚙</span>
            <div>
              <h1 className="text-3xl md:text-5xl font-display font-bold tracking-[0.2em] uppercase text-foreground">
                The Engines
              </h1>
              <p className="font-mono text-sm text-muted-foreground tracking-widest uppercase mt-2">
                Operational Machinery / Inside the Houses
              </p>
            </div>
          </div>
        </header>

        <div className="bg-card border border-border rounded-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-sm">
              <thead className="bg-secondary/50 text-muted-foreground border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-normal tracking-widest uppercase">ID</th>
                  <th className="px-6 py-4 font-normal tracking-widest uppercase">Type</th>
                  <th className="px-6 py-4 font-normal tracking-widest uppercase">Designation</th>
                  <th className="px-6 py-4 font-normal tracking-widest uppercase">Sovereignty</th>
                  <th className="px-6 py-4 font-normal tracking-widest uppercase text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {ENGINE_TYPES.map((engine) => (
                  <tr key={engine.id} className="hover:bg-secondary/30 transition-colors group">
                    <td className="px-6 py-4 text-primary/70">{engine.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground group-hover:text-primary transition-colors">
                          {engine.icon}
                        </span>
                        {engine.type}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-display tracking-wider uppercase text-foreground">
                      {engine.name}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {engine.house}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`px-2 py-1 rounded-sm text-[10px] tracking-widest uppercase border ${
                        engine.status === 'Active' 
                          ? 'border-primary/50 text-primary bg-primary/10' 
                          : 'border-amber-500/50 text-amber-500 bg-amber-500/10'
                      }`}>
                        {engine.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-border bg-secondary/20 flex justify-between items-center text-xs font-mono text-muted-foreground">
            <span>SHOWING: 4 / 204 ENGINES</span>
            <button className="hover:text-primary transition-colors uppercase tracking-widest flex items-center gap-2">
              Next Sequence →
            </button>
          </div>
        </div>
      </PageTransition>
    </Layout>
  );
}
