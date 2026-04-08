// StoreConfigComponent.js
import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_STORE_CONFIG_FULL_DATA } from '../graphql/queries';
const StoreConfigComponent = () => {
  // Use Apollo Client's useQuery hook to fetch storeConfig data
  const { loading, error, data } = useQuery(GET_STORE_CONFIG_FULL_DATA);

  // Handle loading state
  if (loading) return <p>Loading...</p>;

  // Handle error state
  if (error) return <p>Error: {error.message}</p>;

  // Destructure the storeConfig data from the response
  const {
    store_name,
    base_url,
    base_media_url,
    secure_base_url,
    homepage_slider_id,
    default_title,
    campaign_videos,
    low_order_fee,
    razorpay_max_subtotal_limit,
  } = data.storeConfig;

  return (
    <div className="store-config">
      <h1>Store Configuration Details</h1>
      <ul>
        <li><strong>Store Name:</strong> {store_name}</li>
        <li><strong>Base URL:</strong> {base_url}</li>
        <li><strong>Base Media URL:</strong> {base_media_url}</li>
        <li><strong>Secure Base URL:</strong> {secure_base_url}</li>
        <li><strong>Homepage Slider ID:</strong> {homepage_slider_id}</li>
        <li><strong>Default Title:</strong> {default_title}</li>
        <li><strong>Low Order Fee:</strong> {low_order_fee}</li>
        <li><strong>Razorpay Max Subtotal Limit:</strong> {razorpay_max_subtotal_limit}</li>
      </ul>

      {/* Display campaign videos if available */}
      <h2>Campaign Videos</h2>
      {campaign_videos.length > 0 ? (
        <ul>
          {JSON.parse(campaign_videos).map((video, index) => (
            <li key={index}>
              <strong>{video.title}</strong>: <a href={video.url} target="_blank" rel="noopener noreferrer">{video.video_type}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p>No campaign videos available.</p>
      )}
    </div>
  );
};

export default StoreConfigComponent;
