import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Package, Users, ArrowUpRight } from 'lucide-react';

const stats = [
  { title: 'Total Revenue', value: '$45,231.89', change: '+20.1% from last month', icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  { title: 'Active Orders', value: '2,350', change: '+180.1% from last month', icon: TrendingUp, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { title: 'Products in Stock', value: '12,234', change: '+19% from last month', icon: Package, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { title: 'Active Customers', value: '573', change: '+201 since last hour', icon: Users, color: 'text-amber-400', bg: 'bg-amber-400/10' },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />
      
      <div className="flex-1 ml-64 flex flex-col">
        <Header />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Overview</h1>
            <p className="text-slate-400">Welcome back to your Kobio ERP dashboard.</p>
          </div>

          {/* KPI Kartları */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <span className="flex items-center text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    {stat.change.split(' ')[0]}
                  </span>
                </div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Grafik Alanı (Geçici) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-96 flex flex-col"
          >
            <h3 className="text-lg font-bold text-white mb-4">Revenue Overview</h3>
            <div className="flex-1 flex items-center justify-center border border-slate-800 border-dashed rounded-xl">
              <p className="text-slate-500">Chart integration coming soon (Recharts)</p>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}