import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAdminStore } from '../../store/useAdminStore';
import { Users, UtensilsCrossed, CalendarDays, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { adminInfo } = useAdminStore();
  const [stats, setStats] = useState({
    menuItems: 0,
    categories: 0,
    reservations: 0,
    pendingReservations: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const headers = { Authorization: `Bearer ${adminInfo?.token}` };
        
        const [menuRes, catRes, resRes] = await Promise.all([
          axios.get('http://localhost:5000/api/menu'),
          axios.get('http://localhost:5000/api/categories'),
          axios.get('http://localhost:5000/api/reservations', { headers })
        ]);

        setStats({
          menuItems: menuRes.data.length,
          categories: catRes.data.length,
          reservations: resRes.data.length,
          pendingReservations: resRes.data.filter((r: any) => r.status === 'pending').length
        });
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [adminInfo]);

  const statCards = [
    { title: 'Total Menu Items', value: stats.menuItems, icon: UtensilsCrossed, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { title: 'Categories', value: stats.categories, icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Total Reservations', value: stats.reservations, icon: Users, color: 'text-green-500', bg: 'bg-green-500/10' },
    { title: 'Pending Bookings', value: stats.pendingReservations, icon: CalendarDays, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  ];

  if (loading) {
    return <div className="flex justify-center items-center h-full text-neutral-500">Loading metrics...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bebas tracking-wide text-deep-charcoal">DASHBOARD OVERVIEW</h1>
        <p className="text-neutral-500 mt-1">Welcome back to the admin portal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center gap-4">
              <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-neutral-500 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-deep-charcoal">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100 min-h-[400px]">
        <h2 className="text-xl font-bold text-deep-charcoal mb-4">Quick Actions</h2>
        <p className="text-neutral-500">Use the sidebar to manage menu, content, and reservations.</p>
      </div>
    </div>
  );
}
