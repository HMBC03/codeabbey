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

var t = parseInt(leer_linea().trim());
var datos = partir(leer_linea());
var divisores = [];
var i = 0;
while (i < datos.length) {
    divisores.push(parseInt(datos[i]));
    i = i + 1;
}

var resultado = [];
i = 0;
while (i < t && i < divisores.length) {
    var m = divisores[i];
    var a = 0;
    var b = 1;
    var posicion = 1;
    while (b % m !== 0) {
        var aux = (a + b) % m;
        a = b;
        b = aux;
        posicion = posicion + 1;
    }
    resultado.push(String(posicion));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultado.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultado[i];
    i = i + 1;
}
output(salida + "\n");
