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

function contar_valores(m, n, datos) {
    var contadores = [];
    var i = 0;
    while (i < n) {
        contadores.push(0);
        i = i + 1;
    }

    i = 0;
    while (i < m) {
        var valor = parseInt(datos[i]);
        if (valor >= 1 && valor <= n) {
            contadores[valor - 1] = contadores[valor - 1] + 1;
        }
        i = i + 1;
    }

    return contadores;
}

var m = parseInt(siguiente_token());
var n = parseInt(siguiente_token());
var datos = [];
var i = 0;
while (i < m) {
    datos.push(siguiente_token());
    i = i + 1;
}

var contadores = contar_valores(m, n, datos);

var salida = "";
i = 0;
while (i < n) {
    salida = salida + String(contadores[i]) + " ";
    i = i + 1;
}
output(salida);
