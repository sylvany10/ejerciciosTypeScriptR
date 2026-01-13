
export const Ejercicio3 = () => {
  const arr: number[] = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  const dividirParaCinco = (num:number): number =>{
    return num / 5;
  };
  const val: number[] = arr.map(dividirParaCinco);

  return(
    <div>
      <h5>Ejercicio 3</h5>
      <h5>Valores divididos para 5</h5>
      <ul>
        {val.map((num, index) => (
          <li key={index}>{num}</li>
        ))}
      </ul>
    </div>
  );
};
