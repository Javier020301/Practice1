// Page component that displays a list of Rick and Morty characters
import {useCharacters} from '../hooks/characterHooks';
import CharacterCard from '../components/card';

function ListPage(props: any) {
  // Get character list from custom hook
  const characters = useCharacters();
  // Array to store characters with added local ID for stable keys
  const charactersWithLocalId: any[] = [];
  // Callback function to handle character selection
  const { onCharacterSelect } = props;

  // Add a local id for stable keys to avoid issues with API IDs
  for (let i = 0; i < characters.length; i++) {
    charactersWithLocalId.push({ ...characters[i], id_local: i });
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Rick and Morty Characters</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
        {charactersWithLocalId.map((character) => (
          <div key={character.id_local}>
            {/* Render each character card and handle click to open details */}
            <CharacterCard 
              character={character}
              onClick={() => onCharacterSelect(character)} 
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListPage;