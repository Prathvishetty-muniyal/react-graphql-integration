import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ONLY_TRENDING_PRODUCTS } from '../graphql/queries'; // Adjust the path as needed
import nextArrow from '../assets/icons/next-arrow.png'; // Adjust path as needed
import prevArrow from '../assets/icons/prev-arrow.png'; // Adjust path as needed

const TrendingProducts = () => {
  const handleScroll = (direction) => {
    const container = document.querySelector('.scroll-container');
    if (container) {
      const scrollAmount = container.offsetWidth / 2; // Adjust the scroll amount as needed
      container.scrollLeft += direction === 'next' ? scrollAmount : -scrollAmount;
    }
  };

  const { loading, error, data } = useQuery(GET_ONLY_TRENDING_PRODUCTS, {
    variables: { is_trending: '1' },
  });

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;

  const hideScrollbarStyle = {
    overflowX: 'auto',
    scrollBehavior: 'smooth',
    scrollbarWidth: 'none', /* Firefox */
  };

  return (
    <div className="p-4 bg-gray-100 mt-4"> {/* Added mt-4 for spacing */}
      <h1 className="text-xl font-bold mb-4 text-gray-800">Trending Products</h1>
      <div className="relative flex items-center">
        <button 
          onClick={() => handleScroll('prev')}
          className="absolute left-0 p-2 z-10 bg-gray-200 rounded-full shadow-lg hover:bg-gray-300 transition-colors flex items-center justify-center w-12 h-12"
          aria-label="Scroll backward"
        >
          <img src={prevArrow} alt="Previous" className="w-6 h-6" />
        </button>

        <div 
          className="scroll-container flex space-x-4 pb-4"
          style={hideScrollbarStyle}
        >
          {data.products.items.length > 0 ? (
            data.products.items.map(product => (
              <div 
                key={product.uid} 
                className="flex-shrink-0 border rounded-md overflow-hidden shadow-sm bg-white w-56"
              >
                <img
                  src={product.image.url}
                  alt={product.image.label || product.name}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-base font-semibold mb-1 text-gray-800">{product.name}</h2>
                  <p className="text-gray-700 text-sm">
                    Price: <span className="font-semibold">{product.price_range.minimum_price.final_price.value} {product.price_range.minimum_price.final_price.currency}</span>
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">No trending products found.</p>
          )}
        </div>

        <button 
          onClick={() => handleScroll('next')}
          className="absolute right-0 p-2 z-10 bg-gray-200 rounded-full shadow-lg hover:bg-gray-300 transition-colors flex items-center justify-center w-12 h-12"
          aria-label="Scroll forward"
        >
          <img src={nextArrow} alt="Next" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default TrendingProducts;
