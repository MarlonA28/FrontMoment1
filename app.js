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


function registrarSalidaVehiculo() {

    console.log("REGISTRO DE SALIDA");

    let placa = prompt("Ingrese la placa del vehiculo: ");
    placa = placa.toUpperCase().trim();

    let posicionVehiculo = vehiculosEstacionados.findIndex(
        vehiculo => vehiculo.placa === placa
    );

    if (posicionVehiculo !== -1) {

        let vehiculo = vehiculosEstacionados[posicionVehiculo];

        let horaSalida = new Date();

        let tiempoEstacionado = horaSalida - vehiculo.ingreso;

        let horasEstacionadas = Math.ceil(tiempoEstacionado / (1000 * 60 * 60));

        if (horasEstacionadas < 1) {
            horasEstacionadas = 1;
        }

        let valorPagar = calcularValorEstadia(
            horasEstacionadas,
            TARIFA_POR_HORA
        );

        console.log("CUENTA DEL VEHICULO");
        console.log("Placa: " + vehiculo.placa);
        console.log("Propietario: " + vehiculo.propietario);
        console.log("Horas estacionadas: " + horasEstacionadas);
        console.log("Valor a pagar: $" + valorPagar.toLocaleString("es-CO"));

        vehiculosEstacionados.splice(posicionVehiculo, 1);

        console.log("Salida registrada correctamente.");

    } else {

        console.log("No se encontro un vehiculo con esa placa.");

    }
}


function consultarVehiculosParqueados() {

    console.log("VEHICULOS ESTACIONADOS");

    if (vehiculosEstacionados.length === 0) {

        console.log("No hay vehiculos estacionados.");

    } else {

        for (let i = 0; i < vehiculosEstacionados.length; i++) {

            console.log("-------------------------");
            console.log("Vehiculo numero: " + (i + 1));
            console.log("Placa: " + vehiculosEstacionados[i].placa);
            console.log("Propietario: " + vehiculosEstacionados[i].propietario);
            console.log("Ingreso: " + vehiculosEstacionados[i].ingreso.toLocaleString());

        }
    }
}


function consultarEspaciosParqueadero() {

    let espaciosDisponibles = calcularEspaciosDisponibles(
        CAPACIDAD_PARQUEADERO,
        vehiculosEstacionados.length
    );

    console.log("ESTADO DEL PARQUEADERO");
    console.log("Capacidad total: " + CAPACIDAD_PARQUEADERO);
    console.log("Vehiculos estacionados: " + vehiculosEstacionados.length);
    console.log("Espacios disponibles: " + espaciosDisponibles);

}


function ejecutarOperacionesParqueadero() {

    let opcion;

    do {
        
        console.log("PARKING MARLON");
        console.log("1. Registrar ingreso de vehiculo");
        console.log("2. Registrar salida de vehiculo");
        console.log("3. Consultar vehiculos estacionados");
        console.log("4. Consultar espacios disponibles");
        console.log("5. Salir del sistema");
        
        opcion = prompt("Seleccione una opcion: ");

        switch (opcion) {

            case "1":
                registrarIngresoVehiculo();
                break;

            case "2":
                registrarSalidaVehiculo();
                break;

            case "3":
                consultarVehiculosParqueados();
                break;

            case "4":
                consultarEspaciosParqueadero();
                break;

            case "5":
                console.log("Gracias por utilizar PARKING MARLON.");
                break;

            default:
                console.log("Opcion no valida. Intente nuevamente.");
                break;
        }

    } while (opcion !== "5");

}


function iniciarSistemaParqueadero() {

    console.log(" BIENVENIDO A PARKING MARLON");
    
    let acceso = validarAccesoParqueadero();

    if (acceso === true) {

        ejecutarOperacionesParqueadero();

    } else {

        console.log("No puedes ingresar al sistema.");

    }
}


iniciarSistemaParqueadero();