// import Card from "./components/Card";
import { useState } from "react";
import Button from "./components/Button";
import Card, { CardBody } from "./components/Card";
import List from "./components/List";

/*
truthy 
false = 0, '', false, undefined, null, en javaScrip dan false, en react no es asi
**/

function App() {
  const [data, setData] = useState(["Goku", "Ben 10", "Pikachu"]);
  // const [isLoading, setIsLoading] = useState(false);
  // const handleClick = () => setIsLoading(!isLoading);

  // const list: string[] = ["Goku", "Ben 10", "Pikachu"];
  // const handleSelect = (elemento: string) => {
  //   console.log("imprimiendo", elemento);
  // };

  // return (
  //   <Card>

  //     {/* {"" && "string vacio"}
  //     {undefined && "indefinido"}
  //     {null && "null"}
  //     {false && "false"} */}
  //     {/* numericos siempre de tipo !== 0*/}
  //     {/* {0 && "numero 0"} */}
  //     <CardBody title="hola mundo" text="Este es el texto"></CardBody>
  //     {list.length !== 0 ? (
  //       <List data={list} onSelect={handleSelect} />
  //     ) : (
  //       "Sin datos"
  //     )}

  //     <Button isLoading={isLoading} onClick={handleClick}>
  //       Hola mundo
  //     </Button>
  //   </Card>
  // );

  const addMinion = () => setData([...data, "Minion"]);
  const delMinion = () => setData(data.slice(0, -1));

  return (
    <Card>
      <Button isLoading={true} onClick={addMinion}>
        Agregar
      </Button>
      <Button isLoading={false} onClick={delMinion}>
        Eliminar
      </Button>
      <List data={data} />
    </Card>
  );
}

export default App;
