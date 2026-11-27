var pendientes = [];
var posicion_token = 0;

function leer_token() {
    while (posicion_token >= pendientes.length) {
        var linea = input();
        if (linea == null) {
            return null;
        }
        var partes = linea.split(/\s+/);
        pendientes = [];
        var i = 0;
        while (i < partes.length) {
            if (partes[i] != "") {
                pendientes.push(partes[i]);
            }
            i = i + 1;
        }
        posicion_token = 0;
    }
    var valor = pendientes[posicion_token];
    posicion_token = posicion_token + 1;
    return valor;
}

function factorial(numero) {
    var resultado = 1;
    var i = 1;
    while (i <= numero) {
        resultado = resultado * i;
        i = i + 1;
    }
    return resultado;
}

function permutacion(numero) {
    var letras = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
    var resultado = "";
    var quedan = 12;
    while (quedan > 0) {
        var factor = factorial(quedan - 1);
        var posicion = Math.floor(numero / factor);
        numero = numero % factor;
        resultado = resultado + letras[posicion];
        var i = posicion;
        while (i < letras.length - 1) {
            letras[i] = letras[i + 1];
            i = i + 1;
        }
        letras.pop();
        quedan = quedan - 1;
    }
    return resultado;
}

var t = 0;
var primer_token = leer_token();
if (primer_token != null) {
    t = parseInt(primer_token);
}

var respuestas = [];
var i = 0;
while (i < t) {
    var token = leer_token();
    if (token == null) {
        break;
    }
    respuestas.push(permutacion(parseInt(token)));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < respuestas.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + respuestas[i];
    i = i + 1;
}
output(salida + "\n");
