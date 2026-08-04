import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Bell, Search } from 'lucide-react';

const Topbar = () => {
  const { admin } = useAuth();

  return (
    <header className="h-20 border-b border-white/5 admin-glass flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-xl hidden md:block">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <input 
            type="text" 
            placeholder="Search events, enquiries, or gallery..." 
            className="w-full bg-black/20 border border-white/5 rounded-full py-2.5 pl-11 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C1121F]/50 transition-colors"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6 ml-auto">
        <button className="relative text-white/70 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#C1121F] rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium text-white">{admin?.displayName || 'Admin'}</div>
            <div className="text-xs text-white/50 capitalize">{admin?.role || 'Admin'}</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#C1121F] to-purple-900 flex items-center justify-center text-white font-bold text-lg border border-white/10 shadow-lg">
            {admin?.displayName?.charAt(0) || 'A'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
