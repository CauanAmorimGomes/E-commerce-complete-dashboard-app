import { ShoppingCart, Heart, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface HeaderProps {
  onViewChange: (view: 'catalog' | 'cart' | 'favorites' | 'checkout') => void;
  currentView: string;
}

export const Header = ({ onViewChange, currentView }: HeaderProps) => {
  const { searchQuery, setSearchQuery, getCartItemsCount, favorites } = useAppContext();

  return (
    <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => onViewChange('catalog')}
            className="text-2xl font-bold hover:scale-105 transition-transform"
          >
            🛍️ ShopHub
          </button>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => onViewChange('favorites')}
              className={`relative p-2 rounded-lg hover:bg-white/20 transition-colors ${
                currentView === 'favorites' ? 'bg-white/30' : ''
              }`}
            >
              <Heart className={favorites.length > 0 ? 'fill-red-400' : ''} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>
            
            <button
              onClick={() => onViewChange('cart')}
              className={`relative p-2 rounded-lg hover:bg-white/20 transition-colors ${
                currentView === 'cart' ? 'bg-white/30' : ''
              }`}
            >
              <ShoppingCart />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </button>
          </div>
        </div>
        
        {currentView === 'catalog' && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </div>
        )}
      </div>
    </header>
  );
};
