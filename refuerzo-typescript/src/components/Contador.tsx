import { useState } from "react";

export const Contador = () => {
  //hook useState:
  const [valor, setValor] = useState<number>(0);

  //Función cambiar el valor del contador
  const contador = (numero: number) => {
    setValor(valor + numero);
  };
  return (
    <div className="text-center">
      <h5 className="text-start">Ejercicio 7</h5>
      <h5>Contador</h5>
      <h3 className="mb-3">
        <button className="btn btn-info">{valor}</button>
      </h3>
      <div className="d-flex justify-content-center gap-3">
      <button 
        className="btn btn-primary" 
        onClick={() => contador(5)}>
        +5
      </button>
      {" "}
      <button 
        className="btn btn-primary"
        onClick={() => contador(-5)}>
        -5
      </button>
      </div>
    </div>
  );
};
