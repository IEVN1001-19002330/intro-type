

class Persona3{

    //public amaterno:string; //private, public y protected son 3 métodos que se utilizan para declarar variables
    //private apaterno:string;
    protected nombre1:string;
    protected edad:number;
    protected direccion:string;
    constructor(nombre1:string, edad:number, direccion:string){
        this.nombre1=nombre1;
        this.edad=edad;
        this.direccion=direccion;

    }
    mostrarPersona(){
        console.log(`Nombre: ${this.nombre1},
            Edad: ${this.edad},
            Dirección: ${this.direccion}`);
    }
}

class Empleado3 extends Persona3{
    private sueldo:number;
    constructor(nombre1:string, edad:number, direccion:string, sueldo:number){
        super(nombre1, edad, direccion); //La palabra super permite llamar valores desde un padre hasta un hijo
        this.sueldo=sueldo;
    }
    mostrarEmpleado(){
        this.mostrarPersona();
        console.log(`Sueldo: ${this.sueldo}`);
    }
}

const empleado3 = new Empleado3 ('Ana', 28, 'Calle falsa 123', 2000);
empleado3.mostrarEmpleado();
