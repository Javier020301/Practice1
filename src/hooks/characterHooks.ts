// Custom hook to manage character data fetching and state
import { useState, useEffect } from 'react';
import type { Character } from '../models/characterModels';
import {getCharacters} from '../services/characterService';

// Hook that fetches characters from the API and manages state
export function useCharacters() {
  // State to store the list of characters
  const [characters, setCharacters] = useState<Character[]>([]);

  // Effect to fetch data when the component mounts
  useEffect(() => {
    // Call the service to get characters and update state
    getCharacters().then((data) => setCharacters(data));
  }, []);

  // Return the characters array to the component
  return characters;
}
