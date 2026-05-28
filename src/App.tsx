import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { DocsLayout } from "@/components/DocsLayout";

import OverviewPage from "@/pages/OverviewPage";
import FeaturesPage from "@/pages/FeaturesPage";
import SecurityPage from "@/pages/SecurityPage";

import QuickStartPage from "@/pages/QuickStartPage";
import SafeVaultGuidePage from "@/pages/SafeVaultGuidePage";
import StealthSendGuidePage from "@/pages/StealthSendGuidePage";
import AirSignGuidePage from "@/pages/AirSignGuidePage";

import ProgramsPage from "@/pages/ProgramsPage";
import VaultProgramPage from "@/pages/VaultProgramPage";
import ZkProgramPage from "@/pages/ZkProgramPage";
import TokenProgramPage from "@/pages/TokenProgramPage";
import PdasPage from "@/pages/PdasPage";

import ApiReferencePage from "@/pages/ApiReferencePage";
import HealthApiPage from "@/pages/HealthApiPage";
import RpcApiPage from "@/pages/RpcApiPage";
import PortfolioApiPage from "@/pages/PortfolioApiPage";
import RelayApiPage from "@/pages/RelayApiPage";
import VaultApiPage from "@/pages/VaultApiPage";
import StealthApiPage from "@/pages/StealthApiPage";

import IntegratePage from "@/pages/IntegratePage";
import IntegrateSdkPage from "@/pages/IntegrateSdkPage";
import IntegrateRelayPage from "@/pages/IntegrateRelayPage";
import IntegrateCpiPage from "@/pages/IntegrateCpiPage";

import DeveloperPortalPage from "@/pages/DeveloperPortalPage";
import FaqPage from "@/pages/FaqPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <DocsLayout>
      <Switch>
        <Route path="/" component={OverviewPage} />
        <Route path="/overview" component={OverviewPage} />
        <Route path="/overview/features" component={FeaturesPage} />
        <Route path="/overview/security" component={SecurityPage} />
        <Route path="/security" component={SecurityPage} />

        <Route path="/quick-start" component={QuickStartPage} />
        <Route path="/quick-start/safevault" component={SafeVaultGuidePage} />
        <Route path="/quick-start/stealthsend" component={StealthSendGuidePage} />
        <Route path="/quick-start/airsign" component={AirSignGuidePage} />

        <Route path="/programs" component={ProgramsPage} />
        <Route path="/programs/vault" component={VaultProgramPage} />
        <Route path="/programs/zk" component={ZkProgramPage} />
        <Route path="/programs/token" component={TokenProgramPage} />
        <Route path="/programs/pdas" component={PdasPage} />

        <Route path="/api-reference" component={ApiReferencePage} />
        <Route path="/api-reference/health" component={HealthApiPage} />
        <Route path="/api-reference/rpc" component={RpcApiPage} />
        <Route path="/api-reference/portfolio" component={PortfolioApiPage} />
        <Route path="/api-reference/relay" component={RelayApiPage} />
        <Route path="/api-reference/vault" component={VaultApiPage} />
        <Route path="/api-reference/stealth" component={StealthApiPage} />

        <Route path="/integrate"       component={IntegratePage} />
        <Route path="/integrate/sdk"   component={IntegrateSdkPage} />
        <Route path="/integrate/relay" component={IntegrateRelayPage} />
        <Route path="/integrate/cpi"   component={IntegrateCpiPage} />

        <Route path="/developer" component={DeveloperPortalPage} />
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
