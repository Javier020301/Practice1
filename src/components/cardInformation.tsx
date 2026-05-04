// Component that renders full character details
function CardInformation(props:any) {
  // Extract character data from props
  const {character} = props;
  return (
    <div style={{ border: '1px solid #ccc', padding: '5px', cursor: 'pointer' }}>
      {/* Display character image */}
      <img src={character.image} alt={character.name} style={{ width: '500px' }} />
      <br /><br />
      {/* Display character name */}
      <h3>{character.name}</h3>
      {/* List character details */}
      <ul>
        <li>{character.status}</li>
        <li>{character.species}</li>
        <li>{character.gender}</li>
        <li>{character.episode.length} episodes</li>
      </ul>
    </div>
  );
};

export default CardInformation ;
