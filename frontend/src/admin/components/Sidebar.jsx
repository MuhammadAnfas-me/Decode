import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Image as ImageIcon, 
  Settings2, 
  MessageSquare, 
  Star,
  Users,
  LogOut
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import clsx from 'clsx';

const Sidebar = () => {
  const { logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Events', path: '/admin/events', icon: CalendarDays },
    { name: 'Gallery', path: '/admin/gallery', icon: ImageIcon },
    { name: 'Services', path: '/admin/services', icon: Settings2 },
    { name: 'Testimonials', path: '/admin/testimonials', icon: Star },
    { name: 'Enquiries', path: '/admin/enquiries', icon: MessageSquare },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 admin-glass border-r border-white/5 flex flex-col z-20">
      <div className="h-20 flex items-center px-8 border-b border-white/5">
        <h2 className="text-xl font-bold tracking-widest text-white uppercase">
          Decode<span className="text-[#C1121F]">.</span>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto admin-scroll py-6 px-4 flex flex-col gap-2">
        <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 px-4">
          Menu
        </div>
        
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.exact}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                isActive 
                  ? "bg-[#C1121F]/10 text-[#C1121F]" 
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )
            }
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}

        <div className="mt-8 text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 px-4">
          System
        </div>
        
        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            clsx(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
              isActive 
                ? "bg-[#C1121F]/10 text-[#C1121F]" 
                : "text-white/70 hover:bg-white/5 hover:text-white"
            )
          }
        >
          <Settings2 size={20} />
          <span className="font-medium">Settings</span>
        </NavLink>
      </div>

      <div className="p-4 border-t border-white/5">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/5 hover:text-white transition-all duration-300"
        >
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
