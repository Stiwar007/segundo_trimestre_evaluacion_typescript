import promptSync from 'prompt-sync';

const prompt = promptSync()

interface Persona {
    nombre: string;
    numeroCuenta: string;
    saldo: number;
}
const listaUsuarios: Persona[] = [
    {
        nombre: "Cristian",
        numeroCuenta: "123",
        saldo: 15000
    },
    {
        nombre: "Laura",
        numeroCuenta: "1234",
        saldo: 32000
    }
];
//undefined: Es algo que no existe porque no se ha definido o no se encontró.
function buscarUsuario(numCuenta: string): Persona | undefined {
    const usuarioEncontrado = listaUsuarios.find(u => u.numeroCuenta === numCuenta);

    if (usuarioEncontrado) {
        return usuarioEncontrado;
    } else {
        console.log(`Error: El usuario con número de cuenta "${numCuenta}" no existe.`);
        return undefined;
    }
}

//void sirve para indicar que una función no devuelve ningún valor.
function Depositar(numCuenta: string, monto: number): void {
    const usuario = listaUsuarios.find(u => u.numeroCuenta === numCuenta);

    if (usuario) {
        usuario.saldo += monto;

        console.log('Deposito exitoso')
        console.log(`Nuevo saldo de ${usuario.nombre}: ${usuario.saldo}`);
    }
    else {
        console.log(`No se pudo realizar el deposito: La cuenta ${numCuenta} no existe.`)
    }
}


function Retirar(numCuenta: string, monto: number): void {
    // Reutilizamos tu lógica de búsqueda
    const usuario = buscarUsuario(numCuenta);

    if (usuario) {
        // VALIDACIÓN: Verificar si tiene saldo suficiente
        if (monto > usuario.saldo) {
            console.log(` Error para ${usuario.nombre}: Saldo insuficiente.`);
            console.log(`Saldo actual: ${usuario.saldo} | Monto a retirar: ${monto}`);
        }
        else if (monto <= 0) {
            console.log(" El monto a retirar debe ser mayor a cero.");
        }
        else {
            // Si pasa las validaciones, restamos el saldo
            usuario.saldo -= monto;
            console.log(` Retiro exitoso para ${usuario.nombre}`);
            console.log(`Retiraste: ${monto} | Nuevo saldo: ${usuario.saldo}`);
        }
    }
    // No hace falta el else de "cuenta no existe" porque buscarUsuario ya imprime ese error
}

while (true) {
    console.log("\n--- CAJERO AUTOMÁTICO ---");
    console.log("1. Buscar Usuario");
    console.log("2. Depositar");
    console.log("3. Retirar");
    console.log("4. Salir");

    const opcion = prompt("Selecciona una opción: ");

    //.inclusides() Devuelve un valor booleano: true (si lo encuentra) o false (si no).
    if (!["1", "2", "3", "4"].includes(opcion)) {
        console.log(" Error: Opción no válida. Por favor, elige del 1 al 4.");
        continue; // Reinicia el ciclo sin pedir el número de cuenta
    }

    if (opcion === "4") {
        console.log("Saliendo del sistema... ¡Hasta luego!");
        break;
    }

    const cuenta = prompt("Ingresa el número de cuenta: ");

    switch (opcion) {
        case "1": {
            const usuario = buscarUsuario(cuenta);
            if (usuario) {
                console.log(`\nDatos del Usuario:`);
                console.log(`Nombre: ${usuario.nombre}`);
                console.log(`Saldo actual: ${usuario.saldo}`);
            }
            break;
        }

        case "2": {
            const montoDep = parseFloat(prompt("Monto a depositar: "));
            if (!isNaN(montoDep) && montoDep > 0) {
                Depositar(cuenta, montoDep);
            } else {
                console.log("Monto inválido.");
            }
            break;
        }

        case "3": {
            const montoRet = parseFloat(prompt("Monto a retirar: "));
            if (!isNaN(montoRet) && montoRet > 0) {
                Retirar(cuenta, montoRet);
            } else {
                console.log("Monto inválido.");
            }
            break;
        }

        default:
            console.log("Opción no válida, intenta de nuevo.");
            break;
    }
}