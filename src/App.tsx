import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

const Home = lazy(() => import('./pages/Home'));
const Menu = lazy(() => import('./pages/Menu'));
const MenuItemDetail = lazy(() => import('./pages/MenuItemDetail'));
const Reservation = lazy(() => import('./pages/Reservation'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

// Admin pages
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const MenuManager = lazy(() => import('./pages/admin/MenuManager'));
const CategoryManager = lazy(() => import('./pages/admin/CategoryManager'));
const OfferManager = lazy(() => import('./pages/admin/OfferManager'));
const ContentManager = lazy(() => import('./pages/admin/ContentManager'));
const AdminReservations = lazy(() => import('./pages/admin/Reservations'));

const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
    <h1 className="text-7xl font-bebas text-vibrant-orange tracking-widest uppercase">404</h1>
    <p className="mt-6 text-xl font-poppins text-warm-white/70 max-w-lg">Looks like you're lost. Head back home.</p>
  </div>
);

export default function App() {
  return (
    <Router>
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-deep-charcoal text-golden-yellow font-bebas text-4xl tracking-widest drop-shadow-[0_0_15px_rgba(255,210,63,0.5)] animate-pulse">
          LOADING...
        </div>
      }>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="menu" element={<Menu />} />
            <Route path="menu/:id" element={<MenuItemDetail />} />
            <Route path="reservation" element={<Reservation />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="categories" element={<CategoryManager />} />
            <Route path="menu" element={<MenuManager />} />
            <Route path="offers" element={<OfferManager />} />
            <Route path="content" element={<ContentManager />} />
            <Route path="reservations" element={<AdminReservations />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}
