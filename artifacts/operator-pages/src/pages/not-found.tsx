import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { PageTransition } from "@/components/page-transition";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <PageTransition className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
        <AlertTriangle className="w-16 h-16 text-destructive mb-6" />
        <h1 className="text-4xl font-display font-bold tracking-[0.2em] uppercase text-foreground mb-4">
          Void Sector
        </h1>
        <p className="font-mono text-muted-foreground tracking-widest uppercase mb-8 max-w-md">
          ERR_ROUTING_FAILURE: The requested coordinate does not exist within the Republic's domain.
        </p>
        <Link href="/" className="px-6 py-3 border border-primary text-primary font-mono text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300">
          Return to Crown
        </Link>
      </PageTransition>
    </Layout>
  );
}
