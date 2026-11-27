var primeros = input().trim().split(/\s+/);
var n = parseInt(primeros[0]);
var m = parseInt(primeros[1]);
var origen = parseInt(primeros[2]);
var destino = parseInt(primeros[3]);

var capacidad = [];
var i = 0;
while (i < n) {
    var fila = [];
    var j = 0;
    while (j < n) {
        fila.push(0);
        j = j + 1;
    }
    capacidad.push(fila);
    i = i + 1;
}

i = 0;
while (i < m) {
    var datos = input().trim().split(/\s+/);
    var a = parseInt(datos[0]);
    var b = parseInt(datos[1]);
    var c = parseInt(datos[2]);
    capacidad[a][b] = capacidad[a][b] + c;
    capacidad[b][a] = capacidad[b][a] + c;
    i = i + 1;
}

var flujo = 0;

while (true) {
    var anterior = [];
    var visto = [];
    i = 0;
    while (i < n) {
        anterior.push(-1);
        visto.push(false);
        i = i + 1;
    }

    var cola = [origen];
    visto[origen] = true;
    var cabeza = 0;
    while (cabeza < cola.length) {
        var actual = cola[cabeza];
        cabeza = cabeza + 1;
        var j = 0;
        while (j < n) {
            if (!visto[j] && capacidad[actual][j] > 0) {
                visto[j] = true;
                anterior[j] = actual;
                cola.push(j);
            }
            j = j + 1;
        }
    }

    if (!visto[destino]) {
        break;
    }

    var minimo = -1;
    var nodo = destino;
    while (nodo !== origen) {
        var previo = anterior[nodo];
        if (minimo < 0 || capacidad[previo][nodo] < minimo) {
            minimo = capacidad[previo][nodo];
        }
        nodo = previo;
    }

    nodo = destino;
    while (nodo !== origen) {
        var previo = anterior[nodo];
        capacidad[previo][nodo] = capacidad[previo][nodo] - minimo;
        capacidad[nodo][previo] = capacidad[nodo][previo] + minimo;
        nodo = previo;
    }

    flujo = flujo + minimo;
}

output(flujo + "\n");
