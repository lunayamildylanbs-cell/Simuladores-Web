
/* EJERCICIO 1 - TRANSFERENCIA DE CALOR */

function calcularTemperatura() {

    // Captura de datos
    let T0 = parseFloat(document.getElementById("t0").value);
    let Ts = parseFloat(document.getElementById("ts").value);
    let k = parseFloat(document.getElementById("k").value);
    let t = parseFloat(document.getElementById("time").value);

    // Validación
    if (
        isNaN(T0) ||
        isNaN(Ts) ||
        isNaN(k) ||
        isNaN(t)
    ) {
        alert("Por favor complete todos los campos.");
        return;
    }

    // Fórmula
    let T = Ts + (T0 - Ts) * Math.exp(-k * t);

    // Redondeo
    T = Math.round(T);

    // Mostrar resultado
    document.getElementById("resultadoTemperatura").innerHTML =
        `${T} °F`;
}

/* FUNCIÓN FACTORIAL */

function factorial(numero) {

    if (numero < 0) {
        return 0;
    }

    let resultado = 1;

    for (let i = 1; i <= numero; i++) {
        resultado *= i;
    }

    return resultado;
}

/* FUNCIÓN COMBINACIÓN */

function combinacion(n, r) {

    if (r > n) {
        return 0;
    }

    return factorial(n) / (
        factorial(r) * factorial(n - r)
    );
}

/* EJERCICIO 2 - COMBINACIONES */

function calcularCombinaciones() {

    // Captura de datos
    let n1 = parseInt(document.getElementById("n1").value);
    let r1 = parseInt(document.getElementById("r1").value);

    let n2 = parseInt(document.getElementById("n2").value);
    let r2 = parseInt(document.getElementById("r2").value);

    // Validaciones
    if (
        isNaN(n1) ||
        isNaN(r1) ||
        isNaN(n2) ||
        isNaN(r2)
    ) {
        alert("Complete todos los campos.");
        return;
    }

    if (r1 > n1 || r2 > n2) {
        alert("El valor de r no puede ser mayor que n.");
        return;
    }

    // Cálculos
    let grupo1 = combinacion(n1, r1);
    let grupo2 = combinacion(n2, r2);

    let total = grupo1 * grupo2;

    // Formateo
    total = total.toLocaleString("es-ES");

    // Mostrar resultado
    document.getElementById("resultadoCombinaciones").innerHTML =
        total;
}




