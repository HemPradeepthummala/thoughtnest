import './App.css';
import Authentication from './Components/Authentication/Authentication';
import NewStoryPage from './components/DraftAPost/NewStoryPage';

function App() {
  return (
    <>
      <h1>Medium</h1>
       <Authentication />
      <NewStoryPage /> 
    </>
  );
}

export default App;

