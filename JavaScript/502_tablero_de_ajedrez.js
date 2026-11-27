function repetir(caracter, cantidad) {
    var texto = "";
    var i = 0;
    while (i < cantidad) {
        texto = texto + caracter;
        i = i + 1;
    }
    return texto;
}

function separar(linea) {
    var temporales = linea.split(" ");
    var partes = [];
    var i = 0;
    while (i < temporales.length) {
        if (temporales[i] != "") {
            partes.push(temporales[i]);
        }
        i = i + 1;
    }
    return partes;
}

var datos = [];
while (datos.length < 5) {
    var partes = separar(input());
    var i = 0;
    while (i < partes.length) {
        datos.push(partes[i]);
        i = i + 1;
    }
}

var cw = parseInt(datos[0]);
var ch = parseInt(datos[1]);
var n = parseInt(datos[2]);
var bh = parseInt(datos[3]);
var bv = parseInt(datos[4]);

var ancho_total = n * cw + 2 * bh;
var borde_vertical = repetir("-", ancho_total);

var lineas = [];

i = 0;
while (i < bv) {
    lineas.push(borde_vertical);
    i = i + 1;
}

var fila = 0;
while (fila < n) {
    var linea = repetir("-", bh);

    var col = 0;
    while (col < n) {
        var negra = false;
        if (((n - 1 - fila) + col) % 2 == 0) {
            negra = true;
        }

        if (negra) {
            linea = linea + repetir("X", cw);
        } else {
            linea = linea + repetir(" ", cw);
        }

        col = col + 1;
    }

    linea = linea + repetir("-", bh);

    var repeticion = 0;
    while (repeticion < ch) {
        lineas.push(linea);
        repeticion = repeticion + 1;
    }

    fila = fila + 1;
}

i = 0;
while (i < bv) {
    lineas.push(borde_vertical);
    i = i + 1;
}

var salida = "";
i = 0;
while (i < lineas.length) {
    if (i > 0) {
        salida = salida + "\n";
    }
    salida = salida + lineas[i];
    i = i + 1;
}

output(salida + "\n");
