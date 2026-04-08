// src/CategoryList.js
import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_CATEGORIES_SHORT } from '../graphql/queries';

const CategoryList = () => {
  const { loading, error, data } = useQuery(GET_CATEGORIES_SHORT);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error fetching categories: {error.message}</p>;

  const categories = data.categories.items;

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap space-x-4 mt-4">
        {categories.map((category) => (
          <div key={category.uid} className="flex flex-col items-center">
          

            <div className="flex flex-wrap justify-center mt-2 bg-white border rounded shadow-lg">
              {category.children.map((child) => (
                <div key={child.uid} className="flex items-center p-2 hover:bg-gray-100">
                  <img src={child.image} alt={child.name} className="w-10 h-10 mr-2" />
                  <a href={`/${child.url_key}`} className="text-black">{child.name}</a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
