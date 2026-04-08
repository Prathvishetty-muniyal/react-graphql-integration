import React, { useRef } from 'react';
import { useQuery } from '@apollo/client';
import { GET_NEWLY_LAUNCHED_PRODUCTS } from '../graphql/queries'; // Adjust import path as needed
import nextArrow from '../assets/icons/next-arrow.png'; // Adjust path as needed
import prevArrow from '../assets/icons/prev-arrow.png'; // Adjust path as needed

const NewlyLaunchedProducts = () => {
  const containerRef = useRef(null); // Ref for the container

  // Scroll function for forward and backward
  const handleScroll = (direction) => {
    if (containerRef.current) {
      const scrollAmount = containerRef.current.offsetWidth / 2; // Adjust scroll amount as needed
      containerRef.current.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Define query variables
  const pageSize = 10; // Adjust as needed
  const currentPage = 1; // Adjust as needed
  const filters = {}; // Define filters as needed

  // Fetch data using the useQuery hook
  const { loading, error, data } = useQuery(GET_NEWLY_LAUNCHED_PRODUCTS, {
    variables: { pageSize, currentPage, filters }
  });

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;

  return (
    <div className="p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Try Out Newly Launched Products</h1>
      <div className="relative">
        {/* Previous button */}
        <button 
          onClick={() => handleScroll('prev')}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 p-2 z-10 bg-gray-200 rounded-full shadow-lg hover:bg-gray-300 transition-colors flex items-center justify-center w-12 h-12"
          aria-label="Scroll backward"
        >
          <img src={prevArrow} alt="Previous" className="w-6 h-6" />
        </button>

        {/* Container for scrollable items */}
        <div 
          ref={containerRef}
          className="flex overflow-x-auto space-x-4 pb-6 scroll-smooth"
          style={{ 
            scrollbarWidth: 'none', // Firefox
            msOverflowStyle: 'none', // IE and Edge
          }}
        >
          {data.products.items.length > 0 ? (
            data.products.items.map(product => (
              <div key={product.uid} className="flex-shrink-0 border rounded-lg overflow-hidden shadow-md bg-white w-48">
                <img 
                  src={product.small_image.url} 
                  alt={product.name} 
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-lg font-semibold mb-2 text-gray-800">{product.name}</h2>
                  <p className="text-gray-700 mb-2">
                    Price: <span className="font-semibold">{product.price_range.minimum_price.final_price.value} {product.price_range.minimum_price.final_price.currency}</span>
                  </p>
                  <p className="text-gray-500 text-sm">Stock Status: <span className="font-medium">{product.stock_status}</span></p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">No products found.</p>
          )}
        </div>

        {/* Next button */}
        <button 
          onClick={() => handleScroll('next')}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 p-2 z-10 bg-gray-200 rounded-full shadow-lg hover:bg-gray-300 transition-colors flex items-center justify-center w-12 h-12"
          aria-label="Scroll forward"
        >
          <img src={nextArrow} alt="Next" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default NewlyLaunchedProducts;
