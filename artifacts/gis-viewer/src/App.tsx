import { Provider } from "react-redux";
import { store } from "@/store/store";
import { AppProvider } from "@/context/AppContext";
import { Dashboard } from "@/pages/Dashboard";
import { LoginPage } from "@/pages/LoginPage";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAppSelector } from "@/store/hooks";

function AppInner() {
  const isAuthenticated = useAppSelector(s => s.auth.isAuthenticated);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <AppProvider>
      <TooltipProvider>
        <Dashboard />
        <Toaster />
      </TooltipProvider>
    </AppProvider>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppInner />
    </Provider>
  );
}

export default App;
