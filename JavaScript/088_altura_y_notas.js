var sostenido = String.fromCharCode(35);
var nombres = ["C", "C" + sostenido, "D", "D" + sostenido, "E", "F", "F" + sostenido, "G", "G" + sostenido, "A", "A" + sostenido, "B"];

function redondear(valor) {
    var piso = Math.floor(valor);
    var diferencia = valor - piso;
    if (diferencia < 0.5) {
        return piso;
    }
    if (diferencia > 0.5) {
        return piso + 1;
    }
    if (piso % 2 == 0) {
        return piso;
    }
    return piso + 1;
}

function buscar(nombre) {
    var i = 0;
    while (i < nombres.length) {
        if (nombres[i] == nombre) {
            return i;
        }
        i = i + 1;
    }
    return -1;
}

function calcular(nota) {
    var octava = parseInt(nota[nota.length - 1]);
    var nombre = nota.substring(0, nota.length - 1);
    var posicion = octava * 12 + buscar(nombre);
    var frecuencia = 440 * Math.pow(2, (posicion - 57) / 12);
    return redondear(frecuencia);
}

var n = parseInt(input());
var linea = input();
var datos = [];
if (linea != null) {
    var partes = linea.split(/\s+/);
    var i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            datos.push(partes[i]);
        }
        i = i + 1;
    }
}

var resultados = [];
i = 0;
while (i < datos.length) {
    resultados.push(String(calcular(datos[i])));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultados.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultados[i];
    i = i + 1;
}
output(salida + "\n");
