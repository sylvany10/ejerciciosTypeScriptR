
export const Ejercicio6 = () => {
    //interface
    interface Alumno {
        nombre: string;
        edad: number;
        calificacion: number;
    }
   
    //crear objeto
 const alumnos: Alumno[] = [
    {
        nombre: 'Viviana',
        edad: 19,
        calificacion: 10,
    },
    {
        nombre: 'Wendy',
        edad: 20,
        calificacion: 8,
    },
    {   nombre: 'Gerson',
        edad: 18,
        calificacion: 9,
}
];

const promedio = (arreglo: Alumno[]): number =>
    arreglo.reduce((acc, a) => acc + a.calificacion, 0) / arreglo.length;

  return (
    <div>
        <h5>Ejercicio 6</h5>
        <h5>Promedio</h5>
        <span>El promedio es:{promedio(alumnos)}</span>
    </div>
  );
};
