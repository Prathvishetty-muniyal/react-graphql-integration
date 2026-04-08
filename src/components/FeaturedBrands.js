import React, { useRef } from 'react';
import { useQuery } from '@apollo/client';
import { GET_FEATURED_BRANDS } from '../graphql/queries';
import nextArrow from '../assets/icons/next-arrow.png'; // Adjust path as needed
import prevArrow from '../assets/icons/prev-arrow.png'; // Adjust path as needed

const FeaturedBrands = () => {
  const containerRef = useRef(null); // Ref for the container
  const itemRef = useRef(null); // Ref for a single item

  // Scroll function for forward and backward
  const handleScroll = (direction) => {
    if (containerRef.current && itemRef.current) {
      const scrollAmount = itemRef.current.offsetWidth;
      containerRef.current.scrollBy({
        left: direction === 'next' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const { loading, error, data } = useQuery(GET_FEATURED_BRANDS);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;

  return (
    <div className="p-6 bg-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Featured Brands</h2>
      <div className="relative flex items-center">
        {/* Previous button */}
        <button 
          onClick={() => handleScroll('prev')}
          className="absolute left-0 p-2 z-10 bg-gray-200 rounded-full shadow-lg hover:bg-gray-300 transition-colors flex items-center justify-center w-12 h-12"
          aria-label="Scroll backward"
        >
          <img src={prevArrow} alt="Previous" className="w-6 h-6" />
        </button>
        
        {/* Container for scrollable items */}
        <div 
          ref={containerRef}
          className="flex overflow-x-auto gap-6 pb-6"
          style={{ 
            scrollbarWidth: 'none', // Firefox
            msOverflowStyle: 'none', // IE and Edge
          }}
        >
          {data.brandList.map((brand, index) => (
            <div 
              key={brand.value} 
              ref={index === 0 ? itemRef : null} // Assign ref to the first item
              className="flex-shrink-0 border rounded-full overflow-hidden shadow-md bg-white p-4 w-48 h-48 flex flex-col items-center justify-center"
              style={{ 
                height: '12rem', // Adjust height as needed
                width: '12rem',  // Adjust width as needed
              }}
            >
              <img 
                src={brand.featured_image || brand.img || brand.image} 
                alt={brand.label} 
                className="w-full h-24 object-cover mb-4 rounded-full" 
              />
              <h3 className="text-lg font-semibold text-gray-800 text-center">{brand.label}</h3>
            </div>
          ))}
        </div>

        {/* Next button */}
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

export default FeaturedBrands;
