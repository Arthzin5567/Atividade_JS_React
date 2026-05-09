import './App.css';
import AdivinhaNum from './components/Adivi_num';
import Lista from './components/Lista_tarefas';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <AdivinhaNum />
        <Lista/>
      </header>
    </div>
  );
}

export default App;
