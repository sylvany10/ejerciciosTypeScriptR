
export const Ejercicio1= () => {

//1. Función área de un cuadrado
const areaCuadrado = (lado: number): number =>{
  return lado * lado;
}

  return (
    <div>
      <h3 className="text-primary">Ejercicios</h3>
      <h5>Ejercicio 1</h5>
      <h5>Función área de cuadrado</h5>
      <span>El resultado es: {areaCuadrado(4)}</span>
    </div>
  );
};