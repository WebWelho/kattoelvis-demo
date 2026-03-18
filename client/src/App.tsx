import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Kattotyot from "./pages/Kattotyot";
import Julkisivutyot from "./pages/Julkisivutyot";
import Yhteystiedot from "./pages/Yhteystiedot";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/kattotyot" component={Kattotyot} />
      <Route path="/julkisivutyot" component={Julkisivutyot} />
      <Route path="/yhteystiedot" component={Yhteystiedot} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
