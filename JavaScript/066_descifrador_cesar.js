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

var frecuencias = [8.167, 1.492, 2.782, 4.253, 12.702, 2.228, 2.015, 6.094, 6.966,
                   0.153, 0.772, 4.025, 2.406, 6.749, 7.507, 1.929, 0.095, 5.987,
                   6.327, 9.056, 2.758, 0.978, 2.360, 0.150, 1.974, 0.074];

function descifrar(texto, clave) {
    var resultado = "";
    var i = 0;
    while (i < texto.length) {
        var c = texto.charAt(i);
        if (c === " ") {
            resultado = resultado + c;
        } else {
            var valor = texto.charCodeAt(i) - 65 - clave;
            valor = valor % 26;
            if (valor < 0) {
                valor = valor + 26;
            }
            valor = valor + 65;
            resultado = resultado + String.fromCharCode(valor);
        }
        i = i + 1;
    }
    return resultado;
}

function calcular_error(texto) {
    var contadores = [];
    var i = 0;
    while (i < 26) {
        contadores.push(0);
        i = i + 1;
    }
    var total = 0;
    i = 0;
    while (i < texto.length) {
        var c = texto.charAt(i);
        if (c !== " ") {
            var posicion = texto.charCodeAt(i) - 65;
            contadores[posicion] = contadores[posicion] + 1;
            total = total + 1;
        }
        i = i + 1;
    }
    var suma = 0.0;
    i = 0;
    while (i < 26) {
        var observada = 100 * contadores[i] / total;
        var diferencia = observada - frecuencias[i];
        suma = suma + diferencia * diferencia;
        i = i + 1;
    }
    return suma;
}

var cantidad = parseInt(leer_linea().trim());
var resultados = [];
var i = 0;
while (i < cantidad) {
    var linea = leer_linea();
    var mejor = 1;
    var mejor_error = -1;
    var clave = 1;
    while (clave < 26) {
        var texto_claro = descifrar(linea, clave);
        var valor = calcular_error(texto_claro);
        if (mejor_error < 0 || valor < mejor_error) {
            mejor_error = valor;
            mejor = clave;
        }
        clave = clave + 1;
    }
    var descifrado = descifrar(linea, mejor);
    var palabras = descifrado.split(/\s+/);
    var res = "";
    var j = 0;
    while (j < palabras.length && j < 3) {
        if (palabras[j] !== "") {
            if (res !== "") {
                res = res + " ";
            }
            res = res + palabras[j];
        }
        j = j + 1;
    }
    res = res + " " + String(mejor);
    resultados.push(res);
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
