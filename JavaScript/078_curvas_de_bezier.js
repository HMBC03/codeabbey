function redondear(x) {
    var piso = Math.floor(x);
    var frac = x - piso;
    if (frac > 0.5) {
        return piso + 1;
    }
    if (frac < 0.5) {
        return piso;
    }
    if (piso % 2 === 0) {
        return piso;
    }
    return piso + 1;
}

function dividir_linea(linea) {
    var partes = [];
    var trozos = linea.trim().split(/\s+/);
    var i = 0;
    while (i < trozos.length) {
        if (trozos[i] !== "") {
            partes.push(trozos[i]);
        }
        i = i + 1;
    }
    return partes;
}

function es_digitos(cadena) {
    if (cadena.length === 0) {
        return false;
    }
    var i = 0;
    while (i < cadena.length) {
        var c = cadena[i];
        if (c < "0" || c > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

var linea = dividir_linea(input());
while (linea.length < 2 || !es_digitos(linea[0])) {
    linea = dividir_linea(input());
}
var m = parseInt(linea[0]);
var n = parseInt(linea[1]);
var numeros = [];
var i = 2;
while (i < linea.length) {
    numeros.push(linea[i]);
    i = i + 1;
}
while (numeros.length < 2 * m) {
    var extra = dividir_linea(input());
    i = 0;
    while (i < extra.length) {
        numeros.push(extra[i]);
        i = i + 1;
    }
}
var puntos = [];
i = 0;
while (i < m) {
    var x = parseFloat(numeros[2 * i]);
    var y = parseFloat(numeros[2 * i + 1]);
    puntos.push([x, y]);
    i = i + 1;
}
var resultado = [];
var k = 0;
while (k < n) {
    var alfa = k / (n - 1);
    var actuales = [];
    i = 0;
    while (i < puntos.length) {
        actuales.push([puntos[i][0], puntos[i][1]]);
        i = i + 1;
    }
    while (actuales.length > 1) {
        var nuevos = [];
        i = 0;
        while (i < actuales.length - 1) {
            var x1 = actuales[i][0];
            var y1 = actuales[i][1];
            var x2 = actuales[i + 1][0];
            var y2 = actuales[i + 1][1];
            var nuevo_x = (1 - alfa) * x1 + alfa * x2;
            var nuevo_y = (1 - alfa) * y1 + alfa * y2;
            nuevos.push([nuevo_x, nuevo_y]);
            i = i + 1;
        }
        actuales = nuevos;
    }
    var rx = redondear(actuales[0][0]);
    var ry = redondear(actuales[0][1]);
    resultado.push(String(rx) + " " + String(ry));
    k = k + 1;
}
output(resultado.join(" ") + "\n");
