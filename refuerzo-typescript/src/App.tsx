import { Ejercicio1,} from "./typescript/Ejercicio1";
import { Ejercicio2 } from "./typescript/Ejercicio2";
import { Ejercicio3 } from "./typescript/Ejercicio3";
import { Contador } from "./components/Contador";
import { Ejercicio4 } from "./typescript/Ejercicio4";
import { Ejercicio5 } from "./typescript/Ejercicio5";
import { Ejercicio6 } from "./typescript/Ejercicio6";



const App = () => {
  return (
    <div className="mt-2">
      <h1 className="text-primary">Introduccion TS - React</h1>
      <hr/>
      <Ejercicio1/>
      <Ejercicio2/>
      <Ejercicio3/>
      <Ejercicio4/>
      <Ejercicio5/>
      <Ejercicio6/>
      <Contador/>
    </div>
  );  
};

export default App;