// import * as readline from "readline";

// class programa {
//     private readline: readline.Interface;

//     constructor() {
//         this.readline = readline.createInterface({
//             input: process.stdin,
//             output: process.stdout
//         });
//     }

//     iniciar(): void {
//         this.readline.question("Digite um número: ", (respuesta: string) => {
//             const numero = Number(respuesta);
//             this.evaluarNumero(numero);
//             this.cerrar();
//         });
//     }

//     evaluarNumero(numero: number): void {
//         if (numero > 10) {
//             console.log('es mayor que 10');
//         } else if (numero === 10) {
//             console.log('es igual a 10');
//         } else {
//             console.log('es menor que 10');
//         }
//     }
//     cerrar(): void {
//         this.readline.close();

//     }
// }
// const app = new programa();
// app.iniciar();

// 1. Desarrollar una aplicación en consola que permita ingresar la nota de un
// estudiante y determinar su estado académico.
// Usar if / else if para clasificar:
// • 9 – 10 = Excelente
// • 7 – 8.9 = Bueno
// • 6 – 6.9 = Regular
// • Menor a 6 = Reprobado


//EJERCICIOS DE LA CLASE 
// import * as readline from "readline";

// class Programa {
//     private readline: readline.Interface;
    
//     constructor() {
//         this.readline = readline.createInterface({
//             input: process.stdin,
//             output: process.stdout
//         });
//     }

//     iniciar(): void {
//         this.readline.question("Ponga su nota del estudiante: ", (respuesta: string) => {
//             const nota = Number(respuesta);
//             this.evaluarNota(nota);
//             this.cerrar();
//         });
//     }

//     evaluarNota(nota: number): void {
//         if (nota >= 9 && nota <= 10) {
//             console.log('Estado académico: Excelente');
//         } else if (nota >= 7 && nota < 9) {
//             console.log('Estado académico: Bueno');
//         } else if (nota >= 6 && nota < 7) {
//             console.log('Estado académico: Regular');
//         } else if (nota < 6) {
//             console.log('Estado académico: Reprobado');
//         } else {
//             console.log('Nota inválidaa. Por favo, ingrese una nota entre 0 y 10.');
//         }
//     }

//     cerrar(): void {
//         this.readline.close();
//     }
// }

// const app = new Programa();
// app.iniciar();

//EJERCICIO 2

import * as readline from "readline";

class SistemaAutenticacion {
    private rl: readline.Interface;

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    iniciar(): void {
        this.rl.question("Ingrese su nombre de usuario: ", (usuario: string) => {
            this.rl.question("Ingrese su contraseña: ", (password: string) => {
                this.validarCredenciales(usuario, password);
                this.cerrar();
            });
        });
    }

    validarCredenciales(usuario: string, password: string): void {
        const usuarios: any = {
            admin: { password: "admin123", rol: "Administrador" },
            cliente: { password: "cliente123", rol: "Cliente" },
            invitado: { password: "invitado123", rol: "Invitado" }
        };

        if (usuarios[usuario] && usuarios[usuario].password === password) {
            console.log(`Login exitoso. Rol: ${usuarios[usuario].rol}`);
        } else {
            console.log("Usuario incorrecto o contraseña inválida.");
        }
    }

    cerrar(): void {
        this.rl.close();
    }
}

const sistema = new SistemaAutenticacion();
sistema.iniciar();

