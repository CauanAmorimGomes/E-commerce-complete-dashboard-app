import { useState } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { Header } from './components/Header';
import { Catalog } from './components/Catalog';
import { Cart } from './components/Cart';
import { Favorites } from './components/Favorites';
import { Checkout } from './components/Checkout';
import { Toast } from './components/Toast';

type View = 'catalog' | 'cart' | 'favorites' | 'checkout';

function AppContent() {
  const [currentView, setCurrentView] = useState<View>('catalog');
  const { toastMessage, clearToast } = useAppContext();

  const handleViewChange = (view: View) => {
    setCurrentView(view);
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
  };

  const handleBackToCart = () => {
    setCurrentView('cart');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header onViewChange={handleViewChange} currentView={currentView} />
      
      <main>
        {currentView === 'catalog' && <Catalog />}
        {currentView === 'cart' && <Cart onCheckout={handleCheckout} />}
        {currentView === 'favorites' && <Favorites />}
        {currentView === 'checkout' && <Checkout onBack={handleBackToCart} />}
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-2">🛍️ ShopHub - E-commerce Completo</p>
          <p className="text-sm text-gray-400">
            Desenvolvido com React, Context API e LocalStorage
          </p>
          <div className="mt-4 flex justify-center gap-6 text-sm">
            <button className="hover:text-purple-400 transition-colors">
              Sobre Nós
            </button>
            <button className="hover:text-purple-400 transition-colors">
              Contato
            </button>
            <button className="hover:text-purple-400 transition-colors">
              Política de Privacidade
            </button>
          </div>
        </div>
      </footer>

      {/* Toast notification */}
      {toastMessage && (
        <Toast message={toastMessage} onClose={clearToast} />
      )}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
