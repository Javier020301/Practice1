// Service module for fetching character data from external API
// Fetch characters from the Rick and Morty API
export const getCharacters = async() => {
  // Make HTTP request to the API endpoint
  const response = await fetch('https://rickandmortyapi.com/api/character/?page=1'); 
  // Parse the JSON response
  const data = await response.json();
  // Return the results array containing character data
  return data.results 
}

