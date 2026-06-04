# 🏗️ Arquitetura - ShopHub E-commerce

## Visão Geral

O ShopHub é uma aplicação e-commerce completa construída com arquitetura moderna React, demonstrando padrões profissionais de desenvolvimento frontend.

## Stack Tecnológica

```
┌─────────────────────────────────────────┐
│           React 19 + TypeScript          │
│         (UI & Type Safety)               │
├─────────────────────────────────────────┤
│           Context API                    │
│      (State Management)                  │
├─────────────────────────────────────────┤
│         LocalStorage API                 │
│      (Data Persistence)                  │
├─────────────────────────────────────────┤
│         Tailwind CSS 4                   │
│         (Styling)                        │
├─────────────────────────────────────────┤
│            Vite 7                        │
│      (Build Tool)                        │
└─────────────────────────────────────────┘
```

## Estrutura de Arquivos

```
shophub/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.tsx       # Navegação e busca
│   │   ├── Catalog.tsx      # Lista de produtos
│   │   ├── ProductCard.tsx  # Card individual
│   │   ├── Cart.tsx         # Carrinho de compras
│   │   ├── Favorites.tsx    # Lista de favoritos
│   │   ├── Checkout.tsx     # Processo de pagamento
│   │   └── Toast.tsx        # Notificações
│   │
│   ├── context/             # State Management
│   │   └── AppContext.tsx   # Context Provider
│   │
│   ├── types/               # TypeScript Definitions
│   │   └── index.ts         # Interfaces & Types
│   │
│   ├── App.tsx              # Componente raiz
│   ├── main.tsx             # Entry point
│   └── index.css            # Estilos globais
│
├── public/                  # Assets estáticos
├── dist/                    # Build output
├── README.md                # Documentação principal
├── FEATURES.md              # Funcionalidades detalhadas
├── USAGE_EXAMPLES.md        # Exemplos de código
├── QUICK_START.md           # Guia rápido
└── ARCHITECTURE.md          # Este arquivo
```

## Padrões de Design

### 1. Context API Pattern

```
┌──────────────────────────────────────────┐
│           AppProvider                     │
│  (Wraps entire application)               │
└────────────┬─────────────────────────────┘
             │
    ┌────────┴────────┐
    │   AppContext    │
    │   (Global State) │
    └────────┬────────┘
             │
    ┌────────┴────────────────────┐
    │                              │
    ▼                              ▼
┌─────────┐                  ┌──────────┐
│ Header  │                  │ Catalog  │
└─────────┘                  └──────────┘
    │                              │
    ├─ useAppContext()            ├─ useAppContext()
    ├─ cart                       ├─ products
    ├─ favorites                  ├─ searchQuery
    └─ getCartItemsCount()        └─ selectedCategory
```

### 2. Component Hierarchy

```
App (Root)
├── AppProvider (Context)
│   └── AppContent
│       ├── Header
│       │   ├── Logo
│       │   ├── SearchBar
│       │   └── Navigation (Cart/Favorites)
│       │
│       ├── Catalog
│       │   ├── CategoryFilter
│       │   └── ProductCard[]
│       │       ├── Image
│       │       ├── Info
│       │       ├── FavoriteButton
│       │       └── AddToCartButton
│       │
│       ├── Cart
│       │   ├── CartItem[]
│       │   │   ├── Image
│       │   │   ├── QuantityControls
│       │   │   └── RemoveButton
│       │   └── OrderSummary
│       │       └── CheckoutButton
│       │
│       ├── Favorites
│       │   └── ProductCard[]
│       │
│       ├── Checkout
│       │   ├── PersonalInfoForm
│       │   ├── AddressForm
│       │   ├── PaymentForm
│       │   └── OrderSummary
│       │
│       ├── Footer
│       └── Toast (conditional)
```

### 3. Data Flow Pattern

```
┌─────────────────────────────────────────────┐
│         User Interaction                     │
│   (Click, Type, Submit)                      │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│         Event Handler                        │
│   (onClick, onChange, onSubmit)              │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│         Context Action                       │
│   (addToCart, toggleFavorite, etc)           │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│         State Update                         │
│   (setState with new value)                  │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│         Side Effect                          │
│   (LocalStorage sync via useEffect)          │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│         Component Re-render                  │
│   (All context consumers update)             │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│         UI Update                            │
│   (User sees changes)                        │
└─────────────────────────────────────────────┘
```

## State Management Strategy

### Global State (Context)
- **products**: Array de todos os produtos (imutável)
- **cart**: Array de itens no carrinho (mutável)
- **favorites**: Array de IDs favoritos (mutável)
- **searchQuery**: String de busca (mutável)
- **selectedCategory**: Categoria ativa (mutável)
- **toastMessage**: Mensagem de notificação (mutável)

### Local State (useState)
- **currentView**: View ativa (catalog/cart/favorites/checkout)
- **formData**: Dados do formulário de checkout
- **isProcessing**: Estado de loading no checkout
- **isComplete**: Checkout completo

### Derived State (Computed)
- **filteredProducts**: Calculado de products + searchQuery + selectedCategory
- **cartTotal**: Calculado via getCartTotal()
- **cartItemsCount**: Calculado via getCartItemsCount()
- **favoriteProducts**: Filtrado de products + favorites

## Persistence Strategy

### LocalStorage Schema

```javascript
// Key: 'cart'
// Value: CartItem[]
[
  {
    id: 1,
    name: "Smartphone Pro Max",
    description: "...",
    price: 4999.99,
    image: "📱",
    category: "Eletrônicos",
    rating: 4.8,
    stock: 15,
    quantity: 2  // Added by cart
  }
]

// Key: 'favorites'
// Value: number[]
[1, 3, 5, 7]
```

### Sync Strategy

```typescript
// Inicialização (Lazy)
const [cart, setCart] = useState<CartItem[]>(() => {
  const savedCart = localStorage.getItem('cart');
  return savedCart ? JSON.parse(savedCart) : [];
});

// Sincronização (Eager)
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart));
}, [cart]);
```

## Type System

### Interface Hierarchy

```typescript
Product (Base)
├─ id: number
├─ name: string
├─ description: string
├─ price: number
├─ image: string
├─ category: string
├─ rating: number
└─ stock: number

CartItem extends Product
└─ quantity: number

CheckoutForm (Separate)
├─ fullName: string
├─ email: string
├─ address: string
├─ city: string
├─ zipCode: string
├─ cardNumber: string
├─ expiryDate: string
└─ cvv: string
```

## Performance Optimizations

### 1. Context Splitting (Potential)
```
Atual: AppContext (tudo junto)

Otimizado:
├─ ProductContext (products - raramente muda)
├─ CartContext (cart operations)
├─ FavoritesContext (favorites operations)
└─ FilterContext (search, category)
```

### 2. Memoization Opportunities
```typescript
// ProductCard poderia ser memo
const ProductCard = React.memo(({ product }) => {
  // Only re-renders if product changes
});

// Computed values poderiam usar useMemo
const filteredProducts = useMemo(() => {
  return products.filter(/* ... */);
}, [products, searchQuery, selectedCategory]);
```

### 3. Lazy Loading
```typescript
// Checkout poderia ser lazy
const Checkout = lazy(() => import('./components/Checkout'));
```

## Scalability Considerations

### Para crescimento futuro:

#### 1. API Integration
```typescript
// Substituir mockProducts por:
const { data: products } = useQuery('products', fetchProducts);
```

#### 2. Routing
```typescript
// Adicionar React Router
<Routes>
  <Route path="/" element={<Catalog />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/checkout" element={<Checkout />} />
</Routes>
```

#### 3. Backend Sync
```typescript
// Sincronizar cart com backend
const syncCart = async (cart: CartItem[]) => {
  await fetch('/api/cart', {
    method: 'POST',
    body: JSON.stringify(cart)
  });
};
```

#### 4. Authentication
```typescript
// Adicionar AuthContext
interface AuthContext {
  user: User | null;
  login: (credentials) => Promise<void>;
  logout: () => void;
}
```

## Testing Strategy

### Unit Tests
```typescript
// Context
describe('AppContext', () => {
  test('addToCart adds product', () => {});
  test('toggleFavorite toggles state', () => {});
});

// Components
describe('ProductCard', () => {
  test('renders product info', () => {});
  test('calls addToCart on click', () => {});
});
```

### Integration Tests
```typescript
describe('Cart Flow', () => {
  test('add to cart -> update quantity -> checkout', () => {});
});
```

### E2E Tests
```typescript
describe('Purchase Flow', () => {
  test('complete purchase from catalog to confirmation', () => {});
});
```

## Build & Deployment

### Build Process
```bash
npm run build
├─ TypeScript Compilation
├─ Vite Bundling
├─ CSS Processing (Tailwind)
├─ Asset Optimization
└─ Single File Output (index.html)
```

### Production Optimizations
- ✅ Tree-shaking (unused code removed)
- ✅ Minification (JS & CSS)
- ✅ Gzip compression (~70% reduction)
- ✅ Single file bundle (easy deployment)
- ✅ CSS purging (Tailwind unused classes removed)

### Deployment Targets
- Static hosting (Netlify, Vercel, GitHub Pages)
- CDN distribution
- Edge computing platforms

## Security Considerations

### Current Implementation
- ✅ Client-side only (no sensitive data)
- ✅ Input validation (HTML5)
- ✅ XSS protection (React escaping)
- ✅ Type safety (TypeScript)

### Production Requirements
- 🔐 HTTPS only
- 🔐 CSP headers
- 🔐 API authentication
- 🔐 Rate limiting
- 🔐 Payment gateway integration (PCI compliance)

## Accessibility (a11y)

### Current Status
- ⚠️ Keyboard navigation (parcial)
- ⚠️ ARIA labels (não implementado)
- ⚠️ Screen reader support (não otimizado)
- ✅ Semantic HTML
- ✅ Color contrast

### Improvements Needed
```typescript
// Adicionar ARIA
<button aria-label="Add to cart">
  <ShoppingCart aria-hidden="true" />
</button>

// Focus management
const firstInputRef = useRef<HTMLInputElement>(null);
useEffect(() => {
  firstInputRef.current?.focus();
}, []);
```

## Monitoring & Analytics

### Potential Integrations
- Google Analytics (user behavior)
- Sentry (error tracking)
- LogRocket (session replay)
- Web Vitals (performance)

## Future Enhancements

### Phase 2
- [ ] Product details modal
- [ ] Product reviews & ratings
- [ ] Image carousel
- [ ] Related products
- [ ] Recently viewed

### Phase 3
- [ ] User authentication
- [ ] Order history
- [ ] Wishlist sharing
- [ ] Product comparison
- [ ] Advanced filters (price range, rating)

### Phase 4
- [ ] Real payment gateway
- [ ] Inventory management
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Multi-language support

---

## Conclusão

A arquitetura do ShopHub demonstra:
✅ Separação de responsabilidades clara
✅ State management escalável
✅ Type safety completa
✅ Padrões modernos React
✅ Código limpo e manutenível
✅ Performance otimizada
✅ Pronto para evolução

Esta base sólida permite crescimento gradual de uma prova de conceito para uma aplicação enterprise-grade.
