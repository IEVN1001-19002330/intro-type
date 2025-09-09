
interface alumno{
    nombre: string;
    edad: number;
    curso: string;
    email?: string; //propiedad opcional
    nota: number | string; // puede ser number o string
}


const alumno={
    edad: 23,
    nombre: "Juan",
    curso: "Typescript",
    email: "juan@gmail.com",
    nota: 7.5,
}

console.log(`El alumno ${alumno.nombre} tiene ${alumno.edad} años y su nota es ${alumno.nota}`);


    let mascotas:string[]=['Perro', 'Gato', 'Hámster'];
    mascotas [1]='Pájaro';
    mascotas.push('Tortuga');
    console.log(mascotas);

    let notas:(number|string)[]=[7, 8, 9, 'Aprobado'];
    notas.push(10);
    notas.push('Sobresaliente');
    console.log(notas);

