import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import useAuth from "./hooks/useAuth.js";
import Navbar from "./components/shared/Navbar.js";
import Sidebar from "./components/shared/Sidebar.js";
import Loader from "./components/shared/Loader.js";
import Login from "./pages/auth/login.js";
import Dashboard from "./pages/dashboard/index.js";
import UpgradePage from "./pages/upgrade/index.js";
import HistoryPage from "./pages/history/index.js";
import React, { useState } from 'react';

const queryClient = new QueryClient();

function MainAppLayout() {
  const { user, loading, isLoggedIn } = useAuth();
  const [activePage, setActivePage] = useState<string>('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader text="Decrypting SpaceX HQ Clearance..." />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Login />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col">
      <Navbar onNav={setActivePage} activePage={activePage} />
      
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col lg:flex-row gap-6 p-6">
        <Sidebar onNav={setActivePage} activePage={activePage} />
        
        <main className="flex-1 min-w-0">
          {activePage === 'dashboard' && <Dashboard user={user} onNav={setActivePage} />}
          {activePage === 'upgrade' && <UpgradePage user={user} />}
          {activePage === 'history' && <HistoryPage user={user} />}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <MainAppLayout />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
