import React, { useState, useContext } from 'react';
import { useLazyQuery } from '@apollo/client';
import { LOCATION_BY_PINCODE } from '../graphql/queries';
import UserContext from '../utils/UserContext';

const LocationPopup = ({ togglePopup }) => {
  const [pincode, setPincode] = useState('');
  const { setLocation } = useContext(UserContext);

  const [fetchLocation, { loading, error }] = useLazyQuery(LOCATION_BY_PINCODE, {
    onCompleted: (data) => {
      if (data && data.Location.success) {
        const locationName = data.Location.data.location_name;
        setLocation(locationName);
        togglePopup();
      }
    },
    onError: (error) => {
      console.error('Error fetching location:', error);
    }
  });

  const handleProceed = () => {
    if (pincode.trim()) {
      fetchLocation({
        variables: { pincode: pincode.trim(), city_name: '' },
      });
    }
  };

  return (
    <div className="popup-container fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
      <div className="popup-content bg-white p-5 rounded shadow-lg w-96">
        <h2 className="text-xl mb-4">Enter Your Pincode</h2>
        <input
          type="text"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          placeholder="Enter pincode"
          className="border p-2 w-full mb-4"
        />
        <button
          onClick={handleProceed}
          className="bg-blue-500 text-white p-2 w-full rounded"
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Proceed'}
        </button>
        {error && <p className="text-red-500 mt-2">Error fetching location</p>}
        <button onClick={togglePopup} className="mt-4 p-2 text-gray-500">
          Close
        </button>
      </div>
    </div>
  );
};

export default LocationPopup;
