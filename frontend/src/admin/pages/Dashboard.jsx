import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import { 
  CalendarDays, 
  MessageSquare, 
  Image as ImageIcon, 
  Users,
  ArrowUpRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import api from '../hooks/axiosInstance';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

// Dummy data for chart since we don't have historical analytics API yet
const data = [
  { name: 'Jan', visitors: 4000, enquiries: 24 },
  { name: 'Feb', visitors: 3000, enquiries: 18 },
  { name: 'Mar', visitors: 5000, enquiries: 35 },
  { name: 'Apr', visitors: 2780, enquiries: 20 },
  { name: 'May', visitors: 4890, enquiries: 42 },
  { name: 'Jun', visitors: 6390, enquiries: 55 },
  { name: 'Jul', visitors: 7490, enquiries: 68 },
];

const Dashboard = () => {
  const [stats, setStats] = useState({
    events: 0,
    enquiries: 0,
    gallery: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [eventsRes, enquiriesRes, galleryRes] = await Promise.all([
        api.get('/events?limit=1'), // Just to get total count
        api.get('/enquiries'), // Get all for recent list and count
        api.get('/gallery?limit=1')
      ]);

      setStats({
        events: eventsRes.data.data.pagination.total,
        enquiries: enquiriesRes.data.data.pagination.total,
        gallery: galleryRes.data.data.pagination.total,
      });

      setRecentEnquiries(enquiriesRes.data.data.data.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch dashboard data', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="animate-pulse flex space-x-4">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-white/50">Welcome back! Here's what's happening with Decode Events today.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Events" 
          value={stats.events} 
          icon={CalendarDays} 
          color="blue"
          trend="up"
          trendValue="12%"
        />
        <StatCard 
          title="New Enquiries" 
          value={stats.enquiries} 
          icon={MessageSquare} 
          color="red"
          trend="up"
          trendValue="24%"
        />
        <StatCard 
          title="Gallery Assets" 
          value={stats.gallery} 
          icon={ImageIcon} 
          color="purple"
        />
        <StatCard 
          title="Website Visitors" 
          value="12,482" 
          icon={Users} 
          color="green"
          trend="up"
          trendValue="8%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 admin-glass-panel p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-white">Traffic & Enquiries</h2>
            <select className="bg-black/20 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white/70 focus:outline-none">
              <option>Last 7 months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C1121F" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#C1121F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#19191a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="visitors" stroke="#C1121F" strokeWidth={3} fillOpacity={1} fill="url(#colorVisitors)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Enquiries */}
        <div className="admin-glass-panel p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-white">Recent Enquiries</h2>
            <Link to="/admin/enquiries" className="text-sm text-[#C1121F] hover:text-[#e01524] flex items-center gap-1">
              View All <ArrowUpRight size={14} />
            </Link>
          </div>
          
          <div className="flex-1 flex flex-col gap-4">
            {recentEnquiries.length === 0 ? (
              <p className="text-white/40 text-sm text-center py-8">No recent enquiries.</p>
            ) : (
              recentEnquiries.map((enq) => (
                <div key={enq._id} className="p-4 rounded-xl bg-black/20 border border-white/5 hover:bg-black/40 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-white truncate pr-4">{enq.name}</h4>
                    <span className={clsx(
                      "text-xs px-2 py-0.5 rounded-full whitespace-nowrap",
                      enq.status === 'New' ? "bg-blue-500/20 text-blue-400" :
                      enq.status === 'In Progress' ? "bg-amber-500/20 text-amber-400" :
                      "bg-white/10 text-white/60"
                    )}>
                      {enq.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#C1121F] truncate mb-1">{enq.service}</p>
                  <p className="text-xs text-white/40 truncate">{enq.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
