// Clickable card component that displays character information
function CharacterCard(props:any) {
  // Extract character data and onClick handler from props
  const { character, onClick } = props;
  return (
    <div
      // Make the card clickable and trigger onClick when pressed
      style={{ border: '1px solid #ccc', padding: '5px', cursor: 'pointer' }}
      onClick={onClick}
    >
      {/* Render character image, name, and status/species */}
      <img src={character.image} alt={character.name} style={{ width: '100%' }} />
      <h3>{character.name}</h3>
      <p>{character.status} - {character.species}</p>
    </div>
  );
};

export default CharacterCard ;
