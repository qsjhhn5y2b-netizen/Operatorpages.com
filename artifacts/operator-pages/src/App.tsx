import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import CrownPage from "@/pages/crown";
import SpinePage from "@/pages/spine";
import OrgansPage from "@/pages/organs";
import HousesPage from "@/pages/houses";
import EnginesPage from "@/pages/engines";
import InterfacesPage from "@/pages/interfaces";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={CrownPage} />
      <Route path="/spine" component={SpinePage} />
      <Route path="/organs" component={OrgansPage} />
      <Route path="/houses" component={HousesPage} />
      <Route path="/engines" component={EnginesPage} />
      <Route path="/interfaces" component={InterfacesPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
