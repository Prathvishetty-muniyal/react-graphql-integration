import { createContext } from 'react';

// Minimal UserContext for managing location state globally
const UserContext = createContext({
  location: 'Location', // Default location text
  setLocation: () => {}, // Placeholder function to update location
});

export default UserContext;
