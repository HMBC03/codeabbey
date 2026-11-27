var codigos = {};

function ordenar_items(items) {
    var i = 0;
    while (i < items.length) {
        var mejor = i;
        var j = i + 1;
        while (j < items.length) {
            var letra_j = items[j][0];
            var cuenta_j = items[j][1];
            var letra_m = items[mejor][0];
            var cuenta_m = items[mejor][1];
            if (cuenta_j > cuenta_m) {
                mejor = j;
            } else {
                if (cuenta_j == cuenta_m && letra_j.charCodeAt(0) < letra_m.charCodeAt(0)) {
                    mejor = j;
                }
            }
            j = j + 1;
        }
        if (mejor != i) {
            var aux = items[i];
            items[i] = items[mejor];
            items[mejor] = aux;
        }
        i = i + 1;
    }
}

function shannon_fano(items, prefijo) {
    var pila = [];
    pila.push([0, items.length, prefijo]);
    while (pila.length > 0) {
        var rango = pila.pop();
        var inicio = rango[0];
        var fin = rango[1];
        var pre = rango[2];
        var largo = fin - inicio;

        if (largo == 1) {
            codigos[items[inicio][0]] = pre;
        } else {
            if (largo > 1) {
                var total = 0;
                var k = inicio;
                while (k < fin) {
                    total = total + items[k][1];
                    k = k + 1;
                }

                var mejor_k = inicio + 1;
                var min_diff = -1;
                var acumulado = 0;
                k = inicio;
                while (k < fin - 1) {
                    acumulado = acumulado + items[k][1];
                    var resto = total - acumulado;
                    var diff = acumulado - resto;
                    if (diff < 0) {
                        diff = -diff;
                    }
                    if (min_diff < 0 || diff < min_diff) {
                        min_diff = diff;
                        mejor_k = k + 1;
                    }
                    k = k + 1;
                }

                pila.push([mejor_k, fin, pre + "I"]);
                pila.push([inicio, mejor_k, pre + "O"]);
            }
        }
    }
}

function mostrar(items) {
    var resultado = [];
    var i = 0;
    while (i < items.length) {
        var letra = items[i][0];
        resultado.push(String(letra.charCodeAt(0)) + " " + codigos[letra]);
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
}

var texto = input();
if (texto.length > 0) {
    if (texto.charAt(texto.length - 1) == "\r") {
        texto = texto.slice(0, texto.length - 1);
    }
}

var conteo = {};
var i = 0;
while (i < texto.length) {
    var c = texto[i];
    if (Object.prototype.hasOwnProperty.call(conteo, c)) {
        conteo[c] = conteo[c] + 1;
    } else {
        conteo[c] = 1;
    }
    i = i + 1;
}

var items = [];
for (var letra in conteo) {
    if (Object.prototype.hasOwnProperty.call(conteo, letra)) {
        items.push([letra, conteo[letra]]);
    }
}

ordenar_items(items);
if (items.length > 0) {
    shannon_fano(items, "");
}
mostrar(items);
