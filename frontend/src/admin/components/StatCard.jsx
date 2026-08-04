import React from 'react';
import clsx from 'clsx';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color = 'red' }) => {
  const colorMap = {
    red: 'from-[#C1121F]/20 to-[#C1121F]/0 text-[#C1121F] border-[#C1121F]/30',
    blue: 'from-blue-500/20 to-blue-500/0 text-blue-500 border-blue-500/30',
    green: 'from-emerald-500/20 to-emerald-500/0 text-emerald-500 border-emerald-500/30',
    purple: 'from-purple-500/20 to-purple-500/0 text-purple-500 border-purple-500/30',
  };

  return (
    <div className="admin-glass-panel p-6 relative overflow-hidden group">
      <div className={clsx(
        "absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl rounded-bl-full -mr-8 -mt-8 opacity-40 transition-opacity group-hover:opacity-60",
        colorMap[color].split(' ')[0],
        colorMap[color].split(' ')[1]
      )}></div>
      
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-white/50 text-sm font-medium uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
          
          {trend && (
            <div className="flex items-center gap-2 mt-4 text-sm">
              <span className={clsx(
                "px-2 py-0.5 rounded-full text-xs font-medium border",
                trend === 'up' 
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                  : "bg-red-500/10 text-red-400 border-red-500/20"
              )}>
                {trend === 'up' ? '+' : '-'}{trendValue}
              </span>
              <span className="text-white/40">vs last month</span>
            </div>
          )}
        </div>
        
        <div className={clsx(
          "w-12 h-12 rounded-xl flex items-center justify-center border bg-black/40 shadow-inner",
          colorMap[color].split(' ')[2],
          colorMap[color].split(' ')[3]
        )}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
