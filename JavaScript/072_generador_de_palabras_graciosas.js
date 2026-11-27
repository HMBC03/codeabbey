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

function partir(cadena) {
    var bruto = cadena.trim().split(/\s+/);
    var res = [];
    var i = 0;
    while (i < bruto.length) {
        if (bruto[i] !== "") {
            res.push(bruto[i]);
        }
        i = i + 1;
    }
    return res;
}

var datos = partir(leer_linea());
var n = parseInt(datos[0]);
var x = parseInt(datos[1]);

datos = partir(leer_linea());
var largos = [];
var i = 0;
while (i < datos.length) {
    largos.push(parseInt(datos[i]));
    i = i + 1;
}

var consonantes = "bcdfghjklmnprstvwxz";
var vocales = "aeiou";

var palabras = [];
i = 0;
while (i < n && i < largos.length) {
    var largo = largos[i];
    var palabra = "";
    var j = 0;
    while (j < largo) {
        x = (445 * x + 700001) % 2097152;
        if (j % 2 === 0) {
            palabra = palabra + consonantes.charAt(x % 19);
        } else {
            palabra = palabra + vocales.charAt(x % 5);
        }
        j = j + 1;
    }
    palabras.push(palabra);
    i = i + 1;
}

var salida = "";
i = 0;
while (i < palabras.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + palabras[i];
    i = i + 1;
}
output(salida + "\n");
