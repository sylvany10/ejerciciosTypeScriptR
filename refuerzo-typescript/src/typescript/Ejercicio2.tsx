
//2.Función que suma los elementos del arreglo.
export const Ejercicio2 = () => {
 const sumar = (num1: number, num2: number, num3: number): number => {
    return num1 + num2;
 }
    return(
      <div>
        <h5>Ejercicio 2</h5>
        <h5>Función suma</h5>
        <span>El resultado de la suma es:{sumar(5,10,20)}</span>
      </div>
    );
};

