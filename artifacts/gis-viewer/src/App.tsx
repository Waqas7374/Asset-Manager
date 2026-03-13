import { AppProvider } from "@/context/AppContext";
import { Dashboard } from "@/pages/Dashboard";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  return (
    <AppProvider>
      <TooltipProvider>
        <Dashboard />
        <Toaster />
      </TooltipProvider>
    </AppProvider>
  );
}

export default App;
