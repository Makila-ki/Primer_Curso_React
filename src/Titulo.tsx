function Titulo(){
  const nombre = "Maki";
  // jsx -> React.createElement
  if(nombre){
    return <h1>Hola {nombre}</h1>;
  }
  return <h1>Hola Mundoooooooooo</h1>;
}

export default Titulo;