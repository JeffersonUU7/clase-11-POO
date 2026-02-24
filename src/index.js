"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
class programa {
    constructor() {
        this.readline = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }
    iniciar() {
        this.readline.question("Digite um número: ", (respuesta) => {
            const numero = Number(respuesta);
            this.evaluarNumero(numero);
            this.cerrar();
        });
    }
    evaluarNumero(numero) {
        if (numero > 10) {
            console.log('es mayor que 10');
        }
        else if (numero === 10) {
            console.log('es igual a 10');
        }
        else {
            console.log('es menor que 10');
        }
    }
    cerrar() {
        this.readline.close();
    }
}
const app = new programa();
app.iniciar();
//# sourceMappingURL=index.js.map