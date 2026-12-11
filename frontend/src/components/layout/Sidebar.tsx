import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useAppSettingsStore } from '../../store/appSettingsStore';
import { motion } from 'framer-motion';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Inventory', icon: Package, path: '/inventory' },
  { name: 'Sales', icon: ShoppingCart, path: '/sales' },
  { name: 'Customers', icon: Users, path: '/customers' },
  { name: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const { appName, appLogo } = useAppSettingsStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    // Genişlik w-64'ten w-56'ya düşürüldü, arka plan şeffaf ve bulanık yapıldı
    <div className="w-56 bg-slate-900/40 backdrop-blur-xl border-r border-slate-800/50 flex flex-col h-screen fixed left-0 top-0 z-40">
      
      <div className="p-5 flex items-center gap-3">
        {appLogo ? (
          <img 
            src={appLogo} 
            alt={appName} 
            className="w-8 h-8 rounded-lg object-cover border border-slate-700/50 shrink-0 shadow-lg" 
          />
        ) : (
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-lg">
              {appName.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        <h1 className="text-lg font-bold text-white tracking-wide truncate drop-shadow-md">
          {appName}
        </h1>
      </div>

      <nav className="flex-1 px-3 space-y-1 mt-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all relative group ${
                isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-blue-600/20 border border-blue-500/30 rounded-xl shadow-inner"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className="w-5 h-5 relative z-10 drop-shadow-sm" />
              <span className="font-medium relative z-10 text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-800/50">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-all hover:text-red-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
}