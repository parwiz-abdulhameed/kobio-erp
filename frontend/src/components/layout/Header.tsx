import { Search, Bell, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-20 bg-slate-950/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 w-96 focus-within:border-blue-500 transition-colors">
        <Search className="w-5 h-5 text-slate-500 mr-3" />
        <input
          type="text"
          placeholder="Search anything..."
          className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
            <User className="w-5 h-5 text-slate-400" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-slate-400">admin@kobio.dev</p>
          </div>
        </div>
      </div>
    </header>
  );
}