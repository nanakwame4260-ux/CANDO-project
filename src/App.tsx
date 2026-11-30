import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SwapPhonePage } from './pages/SwapPhonePage';
import { InstallmentPlansPage } from './pages/InstallmentPlansPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderHandoffPage } from './pages/OrderHandoffPage';
import { WishlistPage } from './pages/WishlistPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';

const PageRouter: React.FC = () => {
  const { route } = useStore();

  switch (route) {
    case '/':
      return <HomePage />;
    case '/shop':
    case '/iphones':
    case '/apple-products':
      return <ShopPage />;
    case '/product':
      return <ProductDetailPage />;
    case '/swap-your-phone':
      return <SwapPhonePage />;
    case '/installment-plans':
      return <InstallmentPlansPage />;
    case '/cart':
      return <CartPage />;
    case '/checkout':
      return <CheckoutPage />;
    case '/order-handoff':
      return <OrderHandoffPage />;
    case '/wishlist':
      return <WishlistPage />;
    case '/about-us':
      return <AboutPage />;
    case '/contact-us':
      return <ContactPage />;
    case '/faqs':
      return <FaqsPage />;
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar />
        <main className="flex-1 pt-16 md:pt-[104px]">
          <PageRouter />
        </main>
        <Footer />
        <SearchModal />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
}
