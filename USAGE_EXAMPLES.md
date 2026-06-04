# 📚 Exemplos de Uso - ShopHub Context API

## Como usar o Context em diferentes componentes

### 1. Acessar produtos e estado global

```typescript
import { useAppContext } from '../context/AppContext';

function MeuComponente() {
  const { 
    products,           // Lista de todos os produtos
    cart,              // Itens no carrinho
    favorites,         // IDs dos produtos favoritos
    searchQuery,       // Texto da busca atual
    selectedCategory   // Categoria selecionada
  } = useAppContext();

  return (
    <div>
      <p>Total de produtos: {products.length}</p>
      <p>Itens no carrinho: {cart.length}</p>
      <p>Favoritos: {favorites.length}</p>
    </div>
  );
}
```

### 2. Adicionar produto ao carrinho

```typescript
import { useAppContext } from '../context/AppContext';
import { Product } from '../types';

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useAppContext();

  return (
    <button onClick={() => addToCart(product)}>
      Adicionar ao Carrinho
    </button>
  );
}
```

### 3. Gerenciar favoritos

```typescript
import { useAppContext } from '../context/AppContext';

function FavoriteButton({ productId }: { productId: number }) {
  const { favorites, toggleFavorite } = useAppContext();
  
  const isFavorite = favorites.includes(productId);

  return (
    <button onClick={() => toggleFavorite(productId)}>
      {isFavorite ? '❤️ Favoritado' : '🤍 Favoritar'}
    </button>
  );
}
```

### 4. Atualizar quantidade no carrinho

```typescript
import { useAppContext } from '../context/AppContext';

function CartItem({ itemId, currentQuantity }: Props) {
  const { updateQuantity, removeFromCart } = useAppContext();

  return (
    <div>
      <button onClick={() => updateQuantity(itemId, currentQuantity - 1)}>
        -
      </button>
      <span>{currentQuantity}</span>
      <button onClick={() => updateQuantity(itemId, currentQuantity + 1)}>
        +
      </button>
      <button onClick={() => removeFromCart(itemId)}>
        🗑️ Remover
      </button>
    </div>
  );
}
```

### 5. Implementar busca

```typescript
import { useAppContext } from '../context/AppContext';

function SearchBar() {
  const { searchQuery, setSearchQuery } = useAppContext();

  return (
    <input
      type="text"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Buscar produtos..."
    />
  );
}
```

### 6. Filtrar por categoria

```typescript
import { useAppContext } from '../context/AppContext';

function CategoryFilter() {
  const { selectedCategory, setSelectedCategory, products } = useAppContext();
  
  const categories = ['Todos', ...new Set(products.map(p => p.category))];

  return (
    <div>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={selectedCategory === cat ? 'active' : ''}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
```

### 7. Exibir total do carrinho

```typescript
import { useAppContext } from '../context/AppContext';

function CartSummary() {
  const { getCartTotal, getCartItemsCount } = useAppContext();

  return (
    <div>
      <p>Itens: {getCartItemsCount()}</p>
      <p>Total: R$ {getCartTotal().toFixed(2)}</p>
    </div>
  );
}
```

### 8. Filtrar produtos com busca e categoria

```typescript
import { useAppContext } from '../context/AppContext';

function ProductList() {
  const { products, searchQuery, selectedCategory } = useAppContext();

  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'Todos' || 
      product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### 9. Finalizar compra e limpar carrinho

```typescript
import { useAppContext } from '../context/AppContext';

function CheckoutButton() {
  const { cart, clearCart, getCartTotal } = useAppContext();

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Carrinho vazio!');
      return;
    }

    // Processar pagamento (simulado)
    await processPayment(getCartTotal());
    
    // Limpar carrinho após sucesso
    clearCart();
    
    alert('Compra realizada com sucesso!');
  };

  return (
    <button 
      onClick={handleCheckout}
      disabled={cart.length === 0}
    >
      Finalizar Compra - R$ {getCartTotal().toFixed(2)}
    </button>
  );
}
```

### 10. Badge de contador no header

```typescript
import { useAppContext } from '../context/AppContext';

function Header() {
  const { getCartItemsCount, favorites } = useAppContext();

  return (
    <header>
      <div className="cart-icon">
        🛒
        {getCartItemsCount() > 0 && (
          <span className="badge">{getCartItemsCount()}</span>
        )}
      </div>
      
      <div className="favorites-icon">
        ❤️
        {favorites.length > 0 && (
          <span className="badge">{favorites.length}</span>
        )}
      </div>
    </header>
  );
}
```

## Tipos TypeScript

### Product
```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  stock: number;
}
```

### CartItem
```typescript
interface CartItem extends Product {
  quantity: number;
}
```

### CheckoutForm
```typescript
interface CheckoutForm {
  fullName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}
```

## Estrutura do Context

```typescript
interface AppContextType {
  // Estado
  products: Product[];
  cart: CartItem[];
  favorites: number[];
  searchQuery: string;
  selectedCategory: string;
  toastMessage: string | null;
  
  // Ações do carrinho
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  
  // Ações de favoritos
  toggleFavorite: (productId: number) => void;
  
  // Ações de filtros
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  
  // Funções auxiliares
  getCartTotal: () => number;
  getCartItemsCount: () => number;
  clearToast: () => void;
}
```

## Boas Práticas

### ✅ Faça

```typescript
// Use o hook useAppContext para acessar o contexto
const { products, addToCart } = useAppContext();

// Destruture apenas o que precisa
const { cart, getCartTotal } = useAppContext();

// Use callbacks para ações
<button onClick={() => addToCart(product)}>
```

### ❌ Não Faça

```typescript
// Não acesse o contexto diretamente
const context = useContext(AppContext); // ❌

// Não modifique o estado diretamente
products.push(newProduct); // ❌

// Sempre use as funções fornecidas
addToCart(product); // ✅
```

## Fluxo de Dados

```
User Action (Component)
    ↓
Context Function (addToCart, toggleFavorite, etc)
    ↓
State Update (useState)
    ↓
LocalStorage Sync (useEffect)
    ↓
Re-render (All consumers)
    ↓
Updated UI
```

## Persistência

```typescript
// Salvamento automático no LocalStorage
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart));
}, [cart]);

useEffect(() => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}, [favorites]);

// Recuperação na inicialização
const [cart, setCart] = useState<CartItem[]>(() => {
  const savedCart = localStorage.getItem('cart');
  return savedCart ? JSON.parse(savedCart) : [];
});
```

## Performance Tips

1. **Destruture apenas necessário**: Evita re-renders desnecessários
2. **Use callbacks em botões**: Evita criação de funções a cada render
3. **Memoize componentes pesados**: Use React.memo quando necessário
4. **LocalStorage assíncrono**: Não bloqueia a UI
5. **Cálculos sob demanda**: getCartTotal() só executa quando chamado
