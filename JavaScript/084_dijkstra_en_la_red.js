var datos = [];
var partes = input().split(/\s+/);
var i = 0;
while (i < partes.length) {
    if (partes[i] != "") {
        datos.push(partes[i]);
    }
    i = i + 1;
}
while (datos.length < 3) {
    var linea = input();
    if (linea == null) {
        break;
    }
    partes = linea.split(/\s+/);
    i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            datos.push(partes[i]);
        }
        i = i + 1;
    }
}

var n = parseInt(datos[0]);
var x = parseInt(datos[1]);
var s = parseInt(datos[2]);

var A = 445;
var C = 700001;
var M = 2097152;

var aristas_a = [];
var aristas_b = [];
var aristas_p = [];

function siguiente() {
    x = (A * x + C) % M;
    return x % n + 1;
}

function agregar_arista(i, v, d) {
    if (v == i) {
        return;
    }
    var a = i;
    var b = v;
    if (a > b) {
        var aux = a;
        a = b;
        b = aux;
    }
    var k = 0;
    while (k < aristas_a.length) {
        if (aristas_a[k] == a && aristas_b[k] == b) {
            return;
        }
        k = k + 1;
    }
    aristas_a.push(a);
    aristas_b.push(b);
    aristas_p.push(d);
}

i = 1;
while (i <= n) {
    var v1 = siguiente();
    var d1 = siguiente();
    var v2 = siguiente();
    var d2 = siguiente();
    agregar_arista(i, v1, d1);
    agregar_arista(i, v2, d2);
    i = i + 1;
}

var adj = [];
i = 0;
while (i <= n) {
    adj.push([]);
    i = i + 1;
}

var k = 0;
while (k < aristas_a.length) {
    var a = aristas_a[k];
    var b = aristas_b[k];
    var p = aristas_p[k];
    adj[a].push([b, p]);
    adj[b].push([a, p]);
    k = k + 1;
}

var infinito = Infinity;
var dist = [];
var hecho = [];
i = 0;
while (i <= n) {
    dist.push(infinito);
    hecho.push(false);
    i = i + 1;
}
dist[s] = 0;

var cont = 0;
while (cont < n) {
    var u = -1;
    i = 1;
    while (i <= n) {
        if (hecho[i] == false) {
            if (u == -1) {
                u = i;
            } else if (dist[i] < dist[u]) {
                u = i;
            }
        }
        i = i + 1;
    }
    if (u == -1) {
        break;
    }
    if (dist[u] == infinito) {
        break;
    }
    hecho[u] = true;
    var lista = adj[u];
    k = 0;
    while (k < lista.length) {
        var v = lista[k][0];
        var p2 = lista[k][1];
        if (dist[u] + p2 < dist[v]) {
            dist[v] = dist[u] + p2;
        }
        k = k + 1;
    }
    cont = cont + 1;
}

var salida = "";
i = 1;
while (i <= n) {
    if (i > 1) {
        salida = salida + " ";
    }
    if (dist[i] == infinito) {
        salida = salida + "inf";
    } else {
        salida = salida + String(dist[i]);
    }
    i = i + 1;
}
output(salida + "\n");
