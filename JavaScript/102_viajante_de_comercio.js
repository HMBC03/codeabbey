var lineas = [];
while (true) {
    var linea = input();
    if (linea === undefined || linea === null || linea === "") {
        break;
    }
    linea = linea.replace(/\r/g, "").trim();
    if (linea !== "") {
        lineas.push(linea);
    }
}

var n = lineas.length;
var infinito = 1000000000;
var dist = [];
var i = 0;
while (i < n) {
    var fila = [];
    var j = 0;
    while (j < n) {
        fila.push(infinito);
        j = j + 1;
    }
    dist.push(fila);
    i = i + 1;
}

i = 0;
while (i < n) {
    var partes = lineas[i].split(/\s+/);
    var ciudad = parseInt(partes[0]);
    dist[ciudad][ciudad] = 0;
    var k = 1;
    while (k < partes.length) {
        var par = partes[k].split(":");
        var destino = parseInt(par[0]);
        var largo = parseInt(par[1]);
        dist[ciudad][destino] = largo;
        dist[destino][ciudad] = largo;
        k = k + 1;
    }
    i = i + 1;
}

var otros = n - 1;
var total = 1 << otros;
var dp = new Int32Array(total * otros);
var padre = new Int8Array(total * otros);

i = 0;
while (i < dp.length) {
    dp[i] = infinito;
    i = i + 1;
}
i = 0;
while (i < padre.length) {
    padre[i] = -1;
    i = i + 1;
}

var j = 0;
while (j < otros) {
    dp[(1 << j) * otros + j] = dist[0][j + 1];
    j = j + 1;
}

var mascara = 1;
while (mascara < total) {
    j = 0;
    while (j < otros) {
        if ((mascara & (1 << j)) !== 0) {
            var costo = dp[mascara * otros + j];
            if (costo < infinito) {
                var c = 0;
                while (c < otros) {
                    if ((mascara & (1 << c)) === 0) {
                        var nueva = mascara | (1 << c);
                        var posicion = nueva * otros + c;
                        var valor = costo + dist[j + 1][c + 1];
                        if (valor < dp[posicion]) {
                            dp[posicion] = valor;
                            padre[posicion] = j;
                        }
                    }
                    c = c + 1;
                }
            }
        }
        j = j + 1;
    }
    mascara = mascara + 1;
}

var completa = total - 1;
var mejor = -1;
var ultimo = 0;
j = 0;
while (j < otros) {
    var actual = dp[completa * otros + j];
    if (mejor < 0 || actual < mejor) {
        mejor = actual;
        ultimo = j;
    }
    j = j + 1;
}

var camino = [];
var m = completa;
var actual_nodo = ultimo;
while (actual_nodo >= 0) {
    camino.push(actual_nodo + 1);
    var anterior = padre[m * otros + actual_nodo];
    m = m ^ (1 << actual_nodo);
    actual_nodo = anterior;
}
camino.push(0);
camino.reverse();

output(camino.join(" ") + "\n");
