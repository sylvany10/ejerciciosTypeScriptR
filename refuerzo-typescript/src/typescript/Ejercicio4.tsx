import React, { useState } from 'react'

export const Ejercicio4 = () => {
    const[numeros] = useState<number[]>([1,4,5,8,10]);

    const resultado = numeros.map((num) =>
        num % 2 === 0? "par": "impar"
);

  return (
    <div>
        <h5>Ejercicio 4</h5>
      <h5>Resultado número par o impar</h5>
      <ul>
      {resultado.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    </div>    
  );
};
