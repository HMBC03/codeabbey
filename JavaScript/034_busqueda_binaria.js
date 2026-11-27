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

var t = parseInt(siguiente_token());
var resultados = [];

var i = 0;
while (i < t) {
    var a = parseFloat(siguiente_token());
    var b = parseFloat(siguiente_token());
    var c = parseFloat(siguiente_token());
    var d = parseFloat(siguiente_token());

    var izq = 0.0;
    var der = 100.0;
    var j = 0;
    while (j < 100) {
        var x = (izq + der) / 2;
        var raiz = Math.sqrt(Math.pow(x, 3));
        var f = a * x + b * raiz - c * Math.exp(-x / 50) - d;
        if (f < 0) {
            izq = x;
        } else {
            der = x;
        }
        j = j + 1;
    }

    var valor = (izq + der) / 2;
    resultados.push(valor.toFixed(12));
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
