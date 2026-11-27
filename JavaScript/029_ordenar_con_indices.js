var buffer = [];
var indice = 0;

function siguiente_token() {
    if (indice >= buffer.length) {
        var linea = input();
        buffer = linea.trim().split(/\s+/);
        indice = 0;
    }
    var token = buffer[indice];
    indice = indice + 1;
    return token;
}

function ordenar_pares(pares) {
    var i = 0;
    while (i < pares.length - 1) {
        var j = 0;
        while (j < pares.length - 1 - i) {
            if (pares[j][0] > pares[j + 1][0]) {
                var aux = pares[j];
                pares[j] = pares[j + 1];
                pares[j + 1] = aux;
            }
            j = j + 1;
        }
        i = i + 1;
    }
    return pares;
}

function unir_textos(lista, separador) {
    var salida = "";
    var i = 0;
    while (i < lista.length) {
        if (i > 0) {
            salida = salida + separador;
        }
        salida = salida + lista[i];
        i = i + 1;
    }
    return salida;
}

var n = parseInt(siguiente_token());

var valores = [];
var i = 0;
while (i < n) {
    valores.push(parseInt(siguiente_token()));
    i = i + 1;
}

var pares = [];
i = 0;
while (i < n) {
    pares.push([valores[i], i + 1]);
    i = i + 1;
}

pares = ordenar_pares(pares);

var indices = [];
i = 0;
while (i < pares.length) {
    indices.push(String(pares[i][1]));
    i = i + 1;
}

output(unir_textos(indices, " ") + "\n");
