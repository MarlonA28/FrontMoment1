const USUARIO_SISTEMA = "parqueadero_marlon";
const CLAVE_SISTEMA = "ParkingMarlon#28";

const MAX_INTENTOS = 3;
const CAPACIDAD_PARQUEADERO = 10;
const TARIFA_POR_HORA = 2000;

let vehiculosEstacionados = [];

function validarAccesoParqueadero() {

    let intentos = 0;
    let accesoPermitido = false;

    while (intentos < MAX_INTENTOS && accesoPermitido === false) {

        console.log("INICIO DE SESION");

        let usuarioIngresado = prompt("Ingrese su usuario: ");
        let claveIngresada = prompt("Ingrese su contraseña: ");

        if (usuarioIngresado === USUARIO_SISTEMA && claveIngresada === CLAVE_SISTEMA) {

            console.log("Bienvenido al sistema PARKING MARLON");
            accesoPermitido = true;

        } else {

            intentos++;

            let intentosRestantes = MAX_INTENTOS - intentos;

            if (intentosRestantes > 0) {

                console.log("Usuario o contraseña incorrectos.");
                console.log("Intentos restantes: " + intentosRestantes);

            } else {

                console.log("Acceso bloqueado. Agotaste los 3 intentos.");

            }
        }
    }

    return accesoPermitido;
}


const calcularEspaciosDisponibles = (capacidad, ocupados) => {

    let disponibles = capacidad - ocupados;

    return disponibles;

};


const calcularValorEstadia = (horas, tarifa) => {

    let totalPagar = horas * tarifa;

    return totalPagar;

};


function registrarIngresoVehiculo() {

    console.log("REGISTRO DE INGRESO");

    if (vehiculosEstacionados.length >= CAPACIDAD_PARQUEADERO) {

        console.log("El parqueadero esta lleno.");

    } else {

        let placa = prompt("Ingrese la placa del vehiculo: ");
        placa = placa.toUpperCase().trim();

        let vehiculoExiste = vehiculosEstacionados.some(
            vehiculo => vehiculo.placa === placa
        );

        if (vehiculoExiste) {

            console.log("Este vehiculo ya se encuentra estacionado.");

        } else {

            let nombrePropietario = prompt("Ingrese el nombre del propietario: ");

            let horaIngreso = new Date();

            let nuevoVehiculo = {
                placa: placa,
                propietario: nombrePropietario,
                ingreso: horaIngreso
            };

            vehiculosEstacionados.push(nuevoVehiculo);

            console.log("Vehiculo registrado correctamente.");
            console.log("Placa: " + placa);
            console.log("Hora de ingreso: " + horaIngreso.toLocaleString());

        }
    }
}
