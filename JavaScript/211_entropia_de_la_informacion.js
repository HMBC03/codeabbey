function es_numero(linea) {
    if (linea.length == 0) {
        return false;
    }
    var i = 0;
    while (i < linea.length) {
        var c = linea[i];
        if (c < "0" || c > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

var linea = input().trim();
while (!es_numero(linea)) {
    linea = input().trim();
}
var cantidad = parseInt(linea);

var resultados = [];
var i = 0;
while (i < cantidad) {
    var mensaje = input();
    var total = mensaje.length;

    var letras = [];
    var cuentas = [];
    var j = 0;
    while (j < mensaje.length) {
        var letra = mensaje[j];
        var posicion = -1;
        var k = 0;
        while (k < letras.length) {
            if (letras[k] == letra) {
                posicion = k;
            }
            k = k + 1;
        }
        if (posicion >= 0) {
            cuentas[posicion] = cuentas[posicion] + 1;
        } else {
            letras.push(letra);
            cuentas.push(1);
        }
        j = j + 1;
    }

    var entropia = 0.0;
    var p = 0;
    while (p < letras.length) {
        var veces = cuentas[p];
        var probabilidad = veces / total;
        entropia = entropia - probabilidad * Math.log2(probabilidad);
        p = p + 1;
    }

    resultados.push(entropia.toFixed(10));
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
