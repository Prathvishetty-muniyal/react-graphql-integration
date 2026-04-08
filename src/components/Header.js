import React, { useContext } from 'react';
import CartIcon from '../assets/icons/image.svg';
import ITCLogo from '../assets/icons/itc-logo.svg';
import LoginIcon from '../assets/icons/login.svg';
import WishlistIcon from '../assets/icons/wishlist.svg';
import SearchIcon from '../assets/icons/search1.png';
import LocationIcon from '../assets/icons/location.png'; // Import the location icon
import UserContext from '../utils/UserContext';

const Header = ({ togglePopup }) => { // Accept togglePopup as a prop
  const { location } = useContext(UserContext);

  return (
    <header className="relative flex justify-between items-center p-1 bg-white text-black">
      <div className="flex items-center space-x-6">
        <img src={ITCLogo} alt="ITC Logo" className="w-40 h-auto" />
      </div>
      <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center border border-gray-300 rounded bg-white p-1">
        <img src={SearchIcon} alt="Search" className="w-8 h-8 mr-2" />
        <input
          type="text"
          placeholder="Hey Search for products here..."
          className="px-3 py-1 w-64 outline-none"
        />
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex items-center cursor-pointer" onClick={togglePopup}> {/* Toggle popup on click */}
          <img src={LocationIcon} alt="Location" className="w-6 h-6 mr-2" />
          <span>{location}</span>
        </div>
        <img src={CartIcon} alt="Cart" className="w-8 h-8 cursor-pointer" />
        <img src={WishlistIcon} alt="Wishlist" className="w-8 h-8 cursor-pointer" />
        <img src={LoginIcon} alt="Login" className="w-13 h-14 cursor-pointer mt-7" />
      </div>
    </header>
  );
};

export default Header;
