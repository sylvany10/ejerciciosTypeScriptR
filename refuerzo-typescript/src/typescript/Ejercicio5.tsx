
export const Ejercicio5 = () => {
    const datos: (number | string)[] = [7,5, "sistemas", "hola", "adiós", 2];

    let textoMayor: string = "";
    let numeros: number[] =[];

    for (let i = 0; i < datos.length; i++) {
    if (typeof datos[i] === "string") {
      const texto = datos[i] as string; // se asegura que es string
      if (texto.length > textoMayor.length) {
        textoMayor = texto;
      }
    } else {
       const num = datos[i] as number; // se asegura que es número
      numeros.push(num);
    }
  }

  return (
    <div>
        <h5>Ejercicio 5</h5>
        <h5>Texto mayor, resultado de operaciones</h5>
         <span className="d-block mb-2">Texto mayor: {textoMayor}</span>
         <span className="d-block mb-2">Suma: {numeros[0] + numeros[1] + numeros[2]}</span>
         <span className="d-block mb-2">Resta: {numeros[0] - numeros[1] - numeros[2]}</span>
         <span className="d-block mb-2">Multiplicación: {numeros[0] * numeros[1] * numeros[2]}</span>
         <span className="d-block mb-2">División: {numeros[0] / numeros[1] / numeros[2]}</span>
         <span className="d-block">Residuo: {numeros[0] % numeros[1] % numeros[2]}</span>
    </div>
  );
};
