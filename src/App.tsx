import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { NavigationDrawer } from './components/NavigationDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { Footer } from './components/Footer';
import { FloatingUtilities } from './components/FloatingUtilities';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { BlogPage } from './pages/BlogPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { InfoPage } from './pages/InfoPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#241914] overflow-x-clip">
          <Header />
          <NavigationDrawer />
          <SearchOverlay />
          <CartDrawer />
          <QuickViewModal />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<CollectionPage />} />
              <Route path="/collections/:slug" element={<CollectionPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPage />} />
              <Route path="/appointment" element={<AppointmentPage />} />
              <Route path="/bespoke" element={<AppointmentPage isBespoke />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Service, Information & Legal Pages */}
              <Route path="/about" element={<InfoPage kind="about" />} />
              <Route path="/care" element={<InfoPage kind="care" />} />
              <Route path="/delivery" element={<InfoPage kind="delivery" />} />
              <Route path="/returns" element={<InfoPage kind="returns" />} />
              <Route path="/faqs" element={<InfoPage kind="faqs" />} />
              <Route path="/privacy-policy" element={<InfoPage kind="privacy" />} />
              <Route path="/terms" element={<InfoPage kind="terms" />} />
              <Route path="/shipping-policy" element={<InfoPage kind="shipping" />} />
              <Route path="/returns-policy" element={<InfoPage kind="returns-policy" />} />

              {/* Fallback */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />
          <FloatingUtilities />
        </div>
      </StoreProvider>
    </HashRouter>
  );
}
