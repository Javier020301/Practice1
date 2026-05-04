// Main application component that handles navigation between different pages
import { useState } from 'react';
import SumPage from './pages/SumPage';
import CalculatorPage from './pages/CalculatorPage';
import ListPage from './pages/ListPage';
import Button from './components/button';
import DetailsPage from './pages/detailsPage';

// Main component that manages navigation between different pages
function App() {
  // Current page name; null shows the menu, '1' for sum, '2' for calculator, '3' for list, '3-info' for details
  const [page, setPage] = useState<string | null>(null);
  // Selected character to display in details page
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  // Set the selected character and switch to details page
  const SelectCharacter = (character: any) => {
    setSelectedCharacter(character);
    setPage('3-info');
  };

  // Navigate between pages
  const goTo = (pageName: string | null) => {
    setPage(pageName);
  };

  return (
    <div>
      {/* Show menu if no page is selected */}
      {page === null ? (
        <div>
          <h1>Simple React Pages</h1>
          <Button onClick={() => goTo('1')} text="Sum Two Numbers" />
          <br />
          <Button onClick={() => goTo ('2')} text="Calculator" />
          <br />
          <Button onClick={() => goTo('3')} text="Characters of Rick and Morty" />
        </div>
      ) : (
        <div>
          <Button onClick={() => goTo(null)} text="Back to main" />
          <br />
          {page === '1' && <SumPage />}
          {page === '2' && <CalculatorPage />}
          {page === '3' && <ListPage onCharacterSelect={SelectCharacter} />}
          {page === '3-info' && (<div> 
            <Button onClick={() => goTo('3')} text="Back to List" />
            <DetailsPage character={selectedCharacter} />
            </div> 
          )}
        </div>
      )}
    </div>
  );
}

export default App
