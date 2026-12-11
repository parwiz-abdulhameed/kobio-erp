import { useQuery } from '@tanstack/react-query';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Package, Users, ArrowUpRight, Loader2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const token = useAuthStore((state) => state.token);

  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8000/api/v1/dashboard/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to fetch stats');
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center text-slate-500">
        <Loader2 className="w-10 h-10 animate-spin" />
      </div>
    );
  }

  const kpiCards = [
    { title: 'Total Revenue', value: `$${(stats?.total_revenue || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, change: '+20.1%', icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { title: 'Active Orders', value: (stats?.total_orders || 0).toString(), change: '+12.5%', icon: TrendingUp, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Products in Stock', value: (stats?.total_stock || 0).toString(), change: '+5.2%', icon: Package, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { title: 'Active Customers', value: (stats?.total_customers || 0).toString(), change: '+8.4%', icon: Users, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ];

  return (
    <div className="min-h-screen bg-transparent flex">
      <Sidebar />
      
      <div className="flex-1 ml-64 flex flex-col">
        <Header />
        
        <main className="flex-1 p-8 md:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Overview</h1>
            <p className="text-slate-400">Welcome back to your Kobio ERP dashboard.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiCards.map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors group shadow-lg shadow-black/20"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <span className="flex items-center text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-xl shadow-black/20"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">Revenue Overview</h3>
              <span className="text-xs font-medium text-slate-400 bg-slate-800/80 border border-slate-700/50 px-3 py-1 rounded-lg">Current Year</span>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats?.chart_data || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}