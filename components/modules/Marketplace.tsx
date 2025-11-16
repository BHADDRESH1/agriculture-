
import React, { useEffect, useState } from 'react';
import { Product } from '../../types';
import { Icons } from '../icons';
import { useAppContext } from '../../context/AppContext';

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-96">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const { user, createOrder } = useAppContext();
    const handleBuyNow = () => {
        if (!user) {
            alert("Please log in to make a purchase.");
            return;
        }
        const order = {
            buyerId: user.id,
            buyerName: user.name,
            items: [{ productId: product.id, name: product.name, quantity: 1, price: product.pricePerKg }],
            totalAmount: product.pricePerKg,
            status: 'Completed' as const
        };
        createOrder(order);
        alert(`Successfully purchased ${product.name}!`);
    };

    return (
        <div className="bg-surface rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
            <img className="w-full h-48 object-cover" src={`${product.imageUrl}?${product.id}`} alt={product.name} />
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-text-primary">{product.name}</h3>
                <p className="text-sm text-text-secondary mt-1">{product.farmerName} - {product.location}</p>
                <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-bold text-primary">${product.pricePerKg.toFixed(2)}<span className="text-sm font-normal text-text-secondary">/kg</span></p>
                    <p className="text-sm text-text-secondary">{product.stockKg} kg available</p>
                </div>
                <button 
                  onClick={handleBuyNow}
                  className="w-full mt-auto pt-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors duration-300 mt-4">
                    Buy Now
                </button>
            </div>
        </div>
    );
}


const Marketplace: React.FC = () => {
  const { allProducts } = useAppContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (allProducts.length > 0) {
      setLoading(false);
    }
  }, [allProducts]);

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <Icons.Marketplace className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-text-primary ml-3">Marketplace</h1>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : allProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="text-text-secondary text-center py-10">Could not fetch products. Please try again later.</p>
      )}
    </div>
  );
};

export default Marketplace;
