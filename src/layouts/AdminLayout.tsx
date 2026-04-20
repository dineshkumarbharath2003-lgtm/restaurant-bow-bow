import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { useAdminStore } from '../store/useAdminStore';
import { LayoutDashboard, UtensilsCrossed, CalendarDays, LogOut, FolderKanban, Tag } from 'lucide-react';

export default function AdminLayout() {
  const { adminInfo, logout } = useAdminStore();
  const location = useLocation();

  if (!adminInfo) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Categories', path: '/admin/categories', icon: FolderKanban },
    { name: 'Menu Editor', path: '/admin/menu', icon: UtensilsCrossed },
    { name: 'Offers', path: '/admin/offers', icon: Tag },
    { name: 'Reservations', path: '/admin/reservations', icon: CalendarDays },
  ];

  return (
    <div className="min-h-screen bg-neutral-100 flex font-poppins">
      {/* Sidebar */}
      <aside className="w-64 bg-deep-charcoal text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-2xl font-bebas text-vibrant-orange tracking-wider">BOW-BOW ADMIN</h2>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-vibrant-orange text-deep-charcoal font-semibold shadow-lg' 
                    : 'text-neutral-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-white/10 transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-neutral-50 p-8 text-neutral-900">
        <Outlet />
      </main>
    </div>
  );
}
