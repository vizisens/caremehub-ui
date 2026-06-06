// Version: 2.0.0 — caremeHUB App
import Header from './components/Header';
import Prompt from './components/Prompt';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="app-main">
        <Prompt />
      </main>
    </div>
  );
}

export default App;
