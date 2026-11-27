function leer_linea() {
    var linea = input();
    if (linea === undefined || linea === null) {
        return "";
    }
    if (linea.length > 0 && linea.charAt(linea.length - 1) === "\r") {
        linea = linea.substring(0, linea.length - 1);
    }
    return linea;
}

var semilla = parseInt(leer_linea().trim());

var A = 445;
var C = 700001;
var M = 2097152;

var consonantes = "bcdfghjklmnprstvwxz";
var vocales = "aeiou";

var x = semilla;
var conteo = {};
var i = 0;
while (i < 900000) {
    var palabra = "";
    var j = 0;
    while (j < 6) {
        x = (A * x + C) % M;
        if (j % 2 === 0) {
            palabra = palabra + consonantes.charAt(x % 19);
        } else {
            palabra = palabra + vocales.charAt(x % 5);
        }
        j = j + 1;
    }
    if (Object.prototype.hasOwnProperty.call(conteo, palabra)) {
        conteo[palabra] = conteo[palabra] + 1;
    } else {
        conteo[palabra] = 1;
    }
    i = i + 1;
}

var mejor = "";
var mejor_cantidad = -1;
for (var palabra_actual in conteo) {
    if (conteo[palabra_actual] > mejor_cantidad) {
        mejor_cantidad = conteo[palabra_actual];
        mejor = palabra_actual;
    }
}
output(mejor + "\n");
