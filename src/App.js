import logo from './logo.svg';
import './App.css';
//importar Testimonio para usarlo
import Testimonio from './componentes/Testimonio';

function App() {
  return (
    <div className="App">
      <div className='contenedor-principal'>
        <h1>Esto es lo que dicen estos personajes</h1>
        <Testimonio 
        nombre='Goku'
        pais='Colombia'
        imagen='goku'
        cargo='Granjero'
        empresa='Namek'
        testimonio='ihvuifdbvhibdfvfbojvbdfobvdkfnvvjo'/>

        <Testimonio 
        nombre='saitama'
        pais='venezuela'
        imagen='saitama'
        cargo='policia'
        empresa='maracaibo'
        testimonio='kdsbfjkkbfoirifbhuirfbuifbibbsyvvyuvciu'/>

        <Testimonio 
        nombre='clark kent'
        pais='peru'
        imagen='superman'
        cargo='Contratista'
        empresa='inca kola'
        testimonio='hkdjddhdhjcydjdksiudksolsuxhydhririfkdkski'/>
      </div>
    </div>
  );
}

export default App;
