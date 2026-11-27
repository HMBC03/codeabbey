function arreglar(palabra) {
    var salida = [];
    var mayusculas = [];
    var minusculas = [];

    var i = 0;
    while (i < palabra.length) {
        var c = palabra[i];

        if (c == "B") {
            if (mayusculas.length > 0) {
                var posicion = mayusculas[mayusculas.length - 1];
                mayusculas.pop();
                salida[posicion] = null;
            }
        } else {
            if (c == "b") {
                if (minusculas.length > 0) {
                    var posicion_min = minusculas[minusculas.length - 1];
                    minusculas.pop();
                    salida[posicion_min] = null;
                }
            } else {
                if (c >= "A" && c <= "Z") {
                    mayusculas.push(salida.length);
                } else {
                    minusculas.push(salida.length);
                }
                salida.push(c);
            }
        }

        i = i + 1;
    }

    var resultado = "";
    i = 0;
    while (i < salida.length) {
        if (salida[i] !== null) {
            resultado = resultado + salida[i];
        }
        i = i + 1;
    }

    return resultado;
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
while (true) {
    var linea = input();
    if (linea === null || linea === undefined || linea === "") {
        break;
    }
    var partes = separar(linea);
    var i = 0;
    while (i < partes.length) {
        datos.push(partes[i]);
        i = i + 1;
    }
}

var t = parseInt(datos[0]);

var resultado = [];
var i = 0;
while (i < t) {
    var palabra = datos[i + 1];
    resultado.push(arreglar(palabra));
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
