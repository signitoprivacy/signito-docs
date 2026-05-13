import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { DocsLayout } from "@/components/DocsLayout";
import OverviewPage from "@/pages/OverviewPage";
import QuickStartPage from "@/pages/QuickStartPage";
import ProgramsPage from "@/pages/ProgramsPage";
import ApiReferencePage from "@/pages/ApiReferencePage";
import FaqPage from "@/pages/FaqPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <DocsLayout>
      <Switch>
        <Route path="/" component={() => <Redirect to="/overview" />} />
        <Route path="/overview" component={OverviewPage} />
        <Route path="/quick-start" component={QuickStartPage} />
        <Route path="/programs" component={ProgramsPage} />
        <Route path="/api-reference" component={ApiReferencePage} />
        <Route path="/faq" component={FaqPage} />
        <Route component={NotFound} />
      </Switch>
    </DocsLayout>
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
