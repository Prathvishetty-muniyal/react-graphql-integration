import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_TRENDING_CATEGORIES } from '../graphql/queries'; // Ensure the path is correct
 
const TrendingCategories = () => {
  const { loading, error, data } = useQuery(GET_TRENDING_CATEGORIES, {
    variables: { is_trending: "true" } // Adjust this value based on your needs
  });
 
  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;
 
  return (
    <div className="p-4 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4 text-gray-800 text-center">Trending Categories</h1>
      <div className="flex flex-wrap justify-center gap-4">
        {data.categoryList.length > 0 ? (
          data.categoryList.map(category => (
            <div key={category.uid} className="bg-white border rounded-lg overflow-hidden shadow-md flex-shrink-0 w-36 h-36">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-20 object-cover"
              />
              <div className="p-2 text-center">
                <h2 className="text-sm font-semibold mb-1 text-gray-800 truncate">{category.name}</h2>
                
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600">No trending categories found.</p>
        )}
      </div>
    </div>
  );
};
 
export default TrendingCategories;
 