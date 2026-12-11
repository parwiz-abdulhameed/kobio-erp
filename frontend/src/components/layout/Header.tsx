import { useState, useRef, useEffect } from 'react';
import { Search, Bell, User, Loader2, Trash2, CheckCheck, Package, Users as UsersIcon, ShoppingCart } from 'lucide-react'; // ShoppingCart eklendi
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../../store/authStore';
import { useSearchStore } from '../../store/searchStore';
import { useNotificationStore } from '../../store/notificationStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const token = useAuthStore((state) => state.token);
  const { searchQuery, setSearchQuery } = useSearchStore();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  const { notifications, removeNotification, clearAll, markAllAsRead } = useNotificationStore();
  const unreadCount = notifications.filter(n => !n.read).length;

  const { data: user, isLoading } = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch user');
      return res.json();
    },
  });

  // ÜRÜNLERİ ÇEK
  const { data: products } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/products/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.json();
    },
  });

  // MÜŞTERİLERİ ÇEK
  const { data: customers } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/customers/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.json();
    },
  });

  // SİPARİŞLERİ ÇEK (YENİ EKLENDİ)
  const { data: orders } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/orders/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.json();
    },
  });

  // Dışarı tıklandığında arama menüsünü kapat
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // FİLTRELEME İŞLEMLERİ
  const filteredProducts = products?.filter((p: any) => 
    searchQuery.length > 0 && (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 2) || [];

  const filteredCustomers = customers?.filter((c: any) => 
    searchQuery.length > 0 && (c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.email.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 2) || [];

  // SİPARİŞ FİLTRELEMESİ (ID'ye göre)
  const filteredOrders = orders?.filter((o: any) => {
    if (searchQuery.length === 0) return false;
    const orderIdStr = o.id.toString();
    const orderIdPadded = `#${o.id.toString().padStart(4, '0')}`;
    const query = searchQuery.toLowerCase().replace('#', ''); // Kullanıcı # yazsa da yazmasa da çalışsın
    
    return orderIdStr.includes(query) || orderIdPadded.includes(`#${query}`);
  }).slice(0, 2) || [];

  return (
    <header className="h-20 bg-slate-950/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-50">
      
      {/* GLOBAL ARAMA ÇUBUĞU VE DROPDOWN */}
      <div className="relative w-96" ref={searchRef}>
        <div className="flex items-center bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 focus-within:border-blue-500 transition-colors">
          <Search className="w-5 h-5 text-slate-500 mr-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            placeholder="Search products, customers, orders (#0001)..."
            className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500 text-sm"
          />
        </div>

        <AnimatePresence>
          {isSearchFocused && searchQuery.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute left-0 mt-2 w-full bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto"
            >
              {/* SİPARİŞ SONUÇLARI */}
              {filteredOrders.length > 0 && (
                <div className="p-2">
                  <p className="text-xs font-semibold text-slate-500 px-3 py-2 uppercase tracking-wider">Orders</p>
                  {filteredOrders.map((o: any) => (
                    <div 
                      key={o.id}
                      onClick={() => { navigate('/sales'); setIsSearchFocused(false); setSearchQuery(''); }}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                        <ShoppingCart className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-white truncate">Order #{o.id.toString().padStart(4, '0')}</p>
                        <p className="text-xs text-slate-500 truncate">{o.customer?.name || 'Unknown'}</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-400 group-hover:scale-105 transition-transform">${o.total_amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* ÜRÜN SONUÇLARI */}
              {filteredProducts.length > 0 && (
                <div className="p-2 border-t border-slate-800/50">
                  <p className="text-xs font-semibold text-slate-500 px-3 py-2 uppercase tracking-wider">Products</p>
                  {filteredProducts.map((p: any) => (
                    <div 
                      key={p.id}
                      onClick={() => { navigate('/inventory'); setIsSearchFocused(false); }}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
                    >
                      <Package className="w-4 h-4 text-blue-400" />
                      <div className="min-w-0">
                        <p className="text-sm text-white truncate">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.sku}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* MÜŞTERİ SONUÇLARI */}
              {filteredCustomers.length > 0 && (
                <div className="p-2 border-t border-slate-800/50">
                  <p className="text-xs font-semibold text-slate-500 px-3 py-2 uppercase tracking-wider">Customers</p>
                  {filteredCustomers.map((c: any) => (
                    <div 
                      key={c.id}
                      onClick={() => { navigate('/customers'); setIsSearchFocused(false); }}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
                    >
                      <UsersIcon className="w-4 h-4 text-purple-400" />
                      <div className="min-w-0">
                        <p className="text-sm text-white truncate">{c.name}</p>
                        <p className="text-xs text-slate-500">{c.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SONUÇ YOKSA */}
              {filteredOrders.length === 0 && filteredProducts.length === 0 && filteredCustomers.length === 0 && (
                <div className="p-6 text-center text-sm text-slate-500">
                  No results found for "{searchQuery}"
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-6">
        {/* BİLDİRİM ZİLİ */}
        <div className="relative">
          <button 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative p-2 text-slate-400 hover:text-white transition-colors"
          >
            <Bell className="w-6 h-6" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-slate-950">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-4 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50"
              >
                <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/80 backdrop-blur-sm">
                  <h3 className="font-bold text-white">Notifications</h3>
                  <div className="flex gap-3">
                    <button onClick={markAllAsRead} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1" title="Mark all as read">
                      <CheckCheck className="w-3.5 h-3.5" /> Read all
                    </button>
                    <button onClick={clearAll} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1" title="Clear all">
                      <Trash2 className="w-3.5 h-3.5" /> Clear
                    </button>
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 text-sm">
                      No notifications yet.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className="p-4 border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors flex justify-between items-start gap-3 group">
                        <div className="flex gap-3 items-start">
                          <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${!n.read ? 'bg-blue-500' : 'bg-slate-700'}`}></div>
                          <div>
                            <p className="text-sm font-medium text-slate-200">{n.title}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{n.message}</p>
                            <p className="text-[10px] text-slate-600 mt-1">{n.time}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeNotification(n.id)} 
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* KULLANICI PROFİLİ */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
            <User className="w-5 h-5 text-slate-400" />
          </div>
          <div className="hidden md:block">
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
            ) : (
              <>
                <p className="text-sm font-medium text-white">{user?.full_name || 'User'}</p>
                <p className="text-xs text-slate-400">{user?.email || 'email@example.com'}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}