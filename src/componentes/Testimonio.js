//importar react para usarlo
import react from 'react';
import '../hojas-de-estilo/Testimonio.css';

//Definir componente funcional que retorna un elemento jsx(combinacion HTML con JS)
function Testimonio(){
  return(
    <div className='contenedor-testimonio'>
      <img 
        className='imagen-testimonio'
        src={require('../imagenes/testimonio-goku.jpg')} alt='goku'/>
      <div className='contenedor-texto-testimonio'>
        <p className='nombre-testimonio'>Goku</p>
        <p className='cargo-testimonio'>granjero en namekusei</p>
        <p className='texto-testimonio'>Yo trabajo y piccoro cuida a mis hijos</p>
      </div>
    </div>
  );
}

//exportar por defecto
export default Testimonio;