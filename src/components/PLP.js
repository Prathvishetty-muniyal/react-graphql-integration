import React, { useContext } from 'react';
import { useQuery } from '@apollo/client';
import { GET_CATEGORIES } from '../graphql/queries';
import UserContext from '../utils/UserContext';

const PLP = () => {
  const { location } = useContext(UserContext);
  
  // Add debug log to check location and source_code
  console.log("Current location:", location);
  const sourceCode = location === 'Location' ? "BLR1" : location;
  console.log("Source Code being sent to query:", sourceCode);

  const { loading, error, data } = useQuery(GET_CATEGORIES, {
    variables: {
      "currentPage": 1,
      "id": "MTQ1OA==", // Ensure this is the correct category ID for Mumbai
      "filters": {
        "category_uid": {
          "eq": "MTQ1OA=="
        }
      },
      "pageSize": 13,
      "sort": {}
    },
    context: {
      headers: {
        source_code: sourceCode,
        operationName: 'categories',
        vin_instance: 'ITC',
        browser_code: "Desktop_Website_Chrome_129.0.0.0",
        cacheControl: "no-cache",
        delivery_method: "courier,standard,express",
      },
    },
  });

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error: {error.message}</div>;
  console.log("Current location:", location); // From your state/context
console.log("Using source code:", sourceCode); // The source code being used to fetch products


  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products in Category: MTQ1OA==</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.products.items.length > 0 ? (
          data.products.items.map(product => (
            <div key={product.id} className="border p-4 rounded shadow">
              <img src={product.small_image.url} alt={product.name} className="w-32 h-auto mb-2" />
              <h2 className="font-semibold">{product.name}</h2>

              <p className="font-bold">
                {product.price_range.minimum_price.final_price.value} {product.price_range.minimum_price.final_price.currency}
              </p>
              <p className="text-sm text-gray-400">SKU: {product.sku}</p>
              <p className="text-sm text-gray-400">Stock Status: {product.stock_status}</p>
            </div>
          ))
        ) : (
          <div>No products found in this category.</div>
        )}
      </div>
    </div>
  );
};

export default PLP;
