import logo from './logo.svg';
import './App.css';
//importar Testimonio para usarlo
import Testimonio from './componentes/Testimonio';

function App() {
  return (
    <div className="App">
      <div className='contenedor-principal'>
        <h1>Esto es lo que dicen estos personajes</h1>
        <Testimonio />
      </div>
    </div>
  );
}

export default App;
