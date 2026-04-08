import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CategoryList from './components/CategoryList';
import PLP from './components/PLP';
import UserContext from './utils/UserContext';
import LocationPopup from './components/LocationPopup';

function App() {
  const [location, setLocation] = useState('Location');
  const [showPopup, setShowPopup] = useState(false); // Start with popup hidden

  const togglePopup = () => {
    setShowPopup((prev) => !prev);
  };

  return (
    <UserContext.Provider value={{ location, setLocation }}>
      <div className="App">
        <Header togglePopup={togglePopup} /> {/* Pass togglePopup to Header */}
        {showPopup && <LocationPopup togglePopup={togglePopup} />} {/* Show popup conditionally */}
        <PLP />
        <CategoryList />
        <HomePage />
      </div>
    </UserContext.Provider>
  );
}

export default App;
