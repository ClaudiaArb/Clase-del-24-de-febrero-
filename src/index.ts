//import * as readline from "readline";
//
//class Programa {
//    private rl: readline.Interface;
//
//    constructor() {
//        this.rl = readline.createInterface({
//            input: process.stdin,
//            output: process.stdout
//        });
//    }
//
//    iniciar(): void {
//        this.pedirNumero();
//    }
//
//    pedirNumero(): void {
//        this.rl.question("Ingresa un número: ", (respuesta: string) => {
//            const numero = Number(respuesta);
//            this.evaluarparoimpar(numero);
//            this.cerrar();
//        });
//    }
//
//    evaluarparoimpar(numero: number): void {
//        if (numero % 2) {
//            console.log("Numero impar");
//        } else {
//            console.log("Numero par");
//        }
//    }
//
//    cerrar(): void {
//        this.rl.close();
//    }
//}
//
//const app = new Programa();
//app.iniciar();

//1. Desarrollar una aplicación en consola que permita ingresar la nota de un estudiante y determinar su estado académico.
//Usar if / else if para clasificar: • 9 – 10 = Excelente • 7 – 8.9 = Bueno • 6 – 6.9 = Regular • Menor a 6 = Reprobado

//import * as readline from "readline";
//
//class Registro{
//    private rl: readline.Interface;
//     
//    constructor(){
//        this.rl =readline.createInterface({
//             input: process.stdin,
//            output: process.stdout
//        });
//    }
//
//
//iniciar(): void {
//    this.pedirnota();
//
//}
//
//pedirnota(): void{
//this.rl.question("Ingrese su nota: ", (respuesta: string) => {
//      const nota = Number(respuesta);
//        this.evaluarpromedio(nota);
//         this.cerrar();
//});
//
//}
//
//evaluarpromedio(numero: number): void{
//     if (numero >= 9 && numero <=10) {
//        console.log(" Excelente ");
//       } else if(numero >= 7){
//        console.log("Bueno");
//       } else if(numero >= 6){
//        console.log("Regular");
//       }else{
//        console.log("Reprobado");
//
//       }
//
//}
//  cerrar(): void {
//       this.rl.close();
//   }
//
//}
//
//   const app = new Registro();
//app.iniciar();



// Desarrollar un sistema de autenticación que valide usuario, contraseña.
//Si el login es correcto, mostrar el rol al que pertenece el usuario: • 1 = Administrador• 2 = Cliente • 3 =1 Invitado Si el usuario no existe, mostrar mensaje de usuario incorrecto.

import * as readline from "readline";

class Sistema{
    private rl: readline.Interface;
     
    constructor(){
        this.rl =readline.createInterface({
             input: process.stdin,
            output: process.stdout
        });

    }

    iniciar(): void {
    this.pedirusuario();

}

pedirusuario(): void{
this.rl.question("Ingrese su usuario: ", (usuario: string) => {
           this.pedircontraseña(usuario);
         
});

}

pedircontraseña(usuario: string): void {
        this.rl.question("Ingrese su contraseña: ", (contrasena: string) => {
            this.validar(usuario, contrasena);
            this.cerrar();
        });
    }

    validar(usuario: string, contraseña: string): void {

        
        if (usuario === "admin" && contraseña === "1234") {
            console.log("Rol: Administrador");
        } else if (usuario === "cliente" && contraseña === "1234") {
            console.log("Rol: Cliente");
        } else if (usuario === "invitado" && contraseña === "1234") {
            console.log("Rol: Invitado ");
        } else {
            console.log("Usuario o contraseña incorrectos");
        }
    }

cerrar(): void {
        this.rl.close();
    }
}

const app = new Sistema();
app.iniciar();


