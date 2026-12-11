import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Customers from './pages/Customers';
import Sales from './pages/Sales';
import Settings from './pages/Settings';
import { useAuthStore } from './store/authStore';
import { useAppSettingsStore } from './store/appSettingsStore'; // YENİ EKLENDİ

const queryClient = new QueryClient();

function App() {
  const token = useAuthStore((state) => state.token);
  const { backgroundType, backgroundValue } = useAppSettingsStore(); // YENİ EKLENDİ

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-right" richColors theme="dark" />
      
      {/* GLOBAL ARKA PLAN KATMANI */}
      <div className="fixed inset-0 -z-10 bg-slate-950">
        {backgroundType === 'image' && backgroundValue && (
          <img src={backgroundValue} alt="Background" className="w-full h-full object-cover opacity-40" />
        )}
        {backgroundType === 'video' && backgroundValue && (
          <video 
            src={backgroundValue} 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-40" 
          />
        )}
        {/* Yazıların okunabilirliği için hafif siyah bir perde */}
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px]"></div>
      </div>

      <BrowserRouter>
        <Routes>
          <Route path="/login" element={!token ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/inventory" element={token ? <Inventory /> : <Navigate to="/login" />} />
          <Route path="/customers" element={token ? <Customers /> : <Navigate to="/login" />} />
          <Route path="/sales" element={token ? <Sales /> : <Navigate to="/login" />} />
          <Route path="/settings" element={token ? <Settings /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;