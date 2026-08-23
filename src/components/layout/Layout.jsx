import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import PledgeDrawer from '../pledge/PledgeDrawer';
import BookingModal from '../booking/BookingModal';
import StoriesModal from '../hero/StoriesModal';
import RoleModal from '../hero/RoleModal';
import ChatbotButton from '../chat/ChatbotButton';

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-cream font-sans text-charcoal overflow-x-hidden">
      <Navbar />
      <Outlet />
      <Footer />
      <PledgeDrawer />
      <BookingModal />
      <StoriesModal />
      <RoleModal />
      <ChatbotButton />
    </div>
  );
}
