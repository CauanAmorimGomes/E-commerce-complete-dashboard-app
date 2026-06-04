import { useAppContext } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { Heart } from 'lucide-react';

export const Favorites = () => {
  const { products, favorites } = useAppContext();

  const favoriteProducts = products.filter(product => 
    favorites.includes(product.id)
  );

  if (favoriteProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="text-8xl mb-4">💝</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Nenhum favorito ainda
          </h2>
          <p className="text-gray-600 mb-6">
            Clique no ícone de coração nos produtos que você gosta!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
        <Heart className="fill-red-500 text-red-500" />
        Meus Favoritos
      </h2>

      <div className="mb-4">
        <p className="text-gray-600">
          {favoriteProducts.length} {favoriteProducts.length === 1 ? 'produto favoritado' : 'produtos favoritados'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favoriteProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
