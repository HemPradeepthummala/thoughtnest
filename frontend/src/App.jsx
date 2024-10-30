import './App.css';
import Authentication from './components/Authentication/Authentication';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Home from './Home/Home';
import Data from './Home/profilecontext';

function App() {
  return (
    <>
      <Data>
        <h1>Medium</h1>
        <Home />
        <Authentication />
        <NewStoryPage />
      </Data>
    </>
  );
}

export default App;

