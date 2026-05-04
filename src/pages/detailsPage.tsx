// Page component that displays detailed information for a selected character
import CardInformation from '../components/cardInformation';

function DetailsPage(props:any) {
  // Extract the selected character from props
  const { character } = props;

  return (
    <div style={{ padding: '20px' }}>
      <div>
        {/* Pass selected character to CardInformation component for detailed display */}
        <CardInformation character={character} />
      </div>
    </div>
  );
}

export default DetailsPage;