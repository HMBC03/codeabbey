var partes = input().trim().split(/\s+/);
var n = parseInt(partes[0]);
var m = parseInt(partes[1]);

var salidas = [];
var entradas = [];
var i = 0;
while (i < n) {
    salidas.push(0);
    entradas.push([]);
    i = i + 1;
}

i = 0;
while (i < m) {
    var datos = input().trim().split(/\s+/);
    var origen = parseInt(datos[0]);
    var destino = parseInt(datos[1]);
    salidas[origen] = salidas[origen] + 1;
    entradas[destino].push(origen);
    i = i + 1;
}

var rango = [];
i = 0;
while (i < n) {
    rango.push(1 / n);
    i = i + 1;
}

var beta = 0.8;
var iteracion = 0;
while (iteracion < 10000) {
    var nuevo = [];
    i = 0;
    while (i < n) {
        var suma = 0;
        var j = 0;
        while (j < entradas[i].length) {
            var fuente = entradas[i][j];
            if (salidas[fuente] > 0) {
                suma = suma + rango[fuente] / salidas[fuente];
            }
            j = j + 1;
        }
        nuevo.push((1 - beta) / n + beta * suma);
        i = i + 1;
    }

    var diferencia = 0;
    i = 0;
    while (i < n) {
        diferencia = diferencia + Math.abs(nuevo[i] - rango[i]);
        i = i + 1;
    }
    rango = nuevo;
    if (diferencia < 1e-14) {
        break;
    }
    iteracion = iteracion + 1;
}

var respuestas = [];
i = 0;
while (i < n) {
    respuestas.push((rango[i] * 100).toFixed(2));
    i = i + 1;
}

output(respuestas.join(" ") + "\n");
