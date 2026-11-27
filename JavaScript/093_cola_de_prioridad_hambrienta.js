var partes = input().split(/\s+/);
var datos = [];
var i = 0;
while (i < partes.length) {
    if (partes[i] != "") {
        datos.push(partes[i]);
    }
    i = i + 1;
}

function sacar(cola) {
    var posicion = 0;
    var i = 1;
    while (i < cola.length) {
        if (cola[i][0] > cola[posicion][0]) {
            posicion = i;
        } else if (cola[i][0] == cola[posicion][0] && cola[i][1] < cola[posicion][1]) {
            posicion = i;
        }
        i = i + 1;
    }

    var tarea = cola[posicion];
    i = posicion;
    while (i < cola.length - 1) {
        cola[i] = cola[i + 1];
        i = i + 1;
    }
    cola.pop();
    return tarea;
}

var N = parseInt(datos[0]);
var X = parseInt(datos[1]);

var A = 445;
var C = 700001;
var M = 2097152;

var cola = [];
var total = 0;
var t = 0;
while (t <= 2 * N) {
    if (t > 0 && t % 2 == 0 && cola.length > 0) {
        var tarea = sacar(cola);
        total = total + tarea[0] * (t - tarea[1]);
    }
    if (t < N) {
        X = (A * X + C) % M;
        var grado = (X % 999) + 1;
        cola.push([grado, t]);
    }
    t = t + 1;
}

output(total + "\n");
