
class Persona{
    nombre:string;
    edad:number;
    constructor(nombre:string, edad:number){
        this.nombre=nombre;
        this.edad=edad;
    }
    imprimir(){
        console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}`);
    }
}

const persona1 = new Persona('0', 0);
//El constructor funciona para poder inicializar los datos que están dentro de una clase
persona1.imprimir();
persona1.nombre = 'Juan';
persona1.edad = 30;
persona1.imprimir();
