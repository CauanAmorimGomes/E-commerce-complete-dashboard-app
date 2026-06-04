import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem } from '../types';

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  favorites: number[];
  searchQuery: string;
  selectedCategory: string;
  toastMessage: string | null;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: number) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
  clearToast: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock products data
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Smartphone Pro Max",
    description: "Último modelo com câmera de 108MP e processador de última geração",
    price: 4999.99,
    image: "📱",
    category: "Eletrônicos",
    rating: 4.8,
    stock: 15
  },
  {
    id: 2,
    name: "Notebook Ultra",
    description: "16GB RAM, SSD 512GB, Intel i7 11ª geração",
    price: 5499.99,
    image: "💻",
    category: "Eletrônicos",
    rating: 4.7,
    stock: 8
  },
  {
    id: 3,
    name: "Fone Bluetooth Premium",
    description: "Cancelamento de ruído ativo, 30h de bateria",
    price: 899.99,
    image: "🎧",
    category: "Áudio",
    rating: 4.9,
    stock: 25
  },
  {
    id: 4,
    name: "Smartwatch Fitness",
    description: "Monitor cardíaco, GPS, resistente à água",
    price: 1299.99,
    image: "⌚",
    category: "Eletrônicos",
    rating: 4.6,
    stock: 20
  },
  {
    id: 5,
    name: "Câmera DSLR Pro",
    description: "24MP, gravação 4K, ideal para profissionais",
    price: 7899.99,
    image: "📷",
    category: "Fotografia",
    rating: 4.9,
    stock: 5
  },
  {
    id: 6,
    name: "Tablet 10 polegadas",
    description: "128GB, tela Full HD, caneta incluída",
    price: 2299.99,
    image: "📱",
    category: "Eletrônicos",
    rating: 4.5,
    stock: 12
  },
  {
    id: 7,
    name: "Teclado Mecânico RGB",
    description: "Switch Blue, iluminação personalizável",
    price: 549.99,
    image: "⌨️",
    category: "Acessórios",
    rating: 4.7,
    stock: 30
  },
  {
    id: 8,
    name: "Mouse Gamer Wireless",
    description: "16000 DPI, 7 botões programáveis",
    price: 349.99,
    image: "🖱️",
    category: "Acessórios",
    rating: 4.6,
    stock: 35
  },
  {
    id: 9,
    name: "Monitor 27\" 4K",
    description: "IPS, 144Hz, HDR10, ideal para games e design",
    price: 2899.99,
    image: "🖥️",
    category: "Eletrônicos",
    rating: 4.8,
    stock: 10
  },
  {
    id: 10,
    name: "Caixa de Som Portátil",
    description: "Bluetooth 5.0, à prova d'água, 12h de bateria",
    price: 449.99,
    image: "🔊",
    category: "Áudio",
    rating: 4.5,
    stock: 40
  },
  {
    id: 11,
    name: "Webcam Full HD",
    description: "1080p, microfone embutido, ideal para streaming",
    price: 399.99,
    image: "📹",
    category: "Acessórios",
    rating: 4.4,
    stock: 22
  },
  {
    id: 12,
    name: "HD Externo 2TB",
    description: "USB 3.0, portátil, backup automático",
    price: 499.99,
    image: "💾",
    category: "Armazenamento",
    rating: 4.6,
    stock: 18
  }
];

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [products] = useState<Product[]>(mockProducts);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [favorites, setFavorites] = useState<number[]>(() => {
    const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        setToastMessage(`${product.name} - quantidade atualizada!`);
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      setToastMessage(`${product.name} adicionado ao carrinho!`);
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const clearToast = () => {
    setToastMessage(null);
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleFavorite = (productId: number) => {
    setFavorites(prevFavorites =>
      prevFavorites.includes(productId)
        ? prevFavorites.filter(id => id !== productId)
        : [...prevFavorites, productId]
    );
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <AppContext.Provider
      value={{
        products,
        cart,
        favorites,
        searchQuery,
        selectedCategory,
        toastMessage,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleFavorite,
        setSearchQuery,
        setSelectedCategory,
        getCartTotal,
        getCartItemsCount,
        clearToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
