var tokens = [];
var pos_tokens = 0;

function siguiente_token() {
    while (pos_tokens >= tokens.length) {
        var linea = input();
        if (linea === undefined || linea === null) {
            return "";
        }
        linea = linea.trim();
        if (linea === "") {
            tokens = [];
        } else {
            tokens = linea.split(/\s+/);
        }
        pos_tokens = 0;
    }
    var token = tokens[pos_tokens];
    pos_tokens = pos_tokens + 1;
    return token;
}

var n = parseInt(siguiente_token());
var nodos = [];
var adyacentes = Object.create(null);
var grados = Object.create(null);

var i = 0;
while (i < n) {
    var a = siguiente_token();
    var b = siguiente_token();
    if (grados[a] === undefined) {
        grados[a] = 0;
        adyacentes[a] = [];
        nodos.push(a);
    }
    if (grados[b] === undefined) {
        grados[b] = 0;
        adyacentes[b] = [];
        nodos.push(b);
    }
    adyacentes[a].push(b);
    grados[b] = grados[b] + 1;
    i = i + 1;
}

var cola = [];
i = 0;
while (i < nodos.length) {
    if (grados[nodos[i]] === 0) {
        cola.push(nodos[i]);
    }
    i = i + 1;
}

var orden = [];
var pos = 0;
while (pos < cola.length) {
    var u = cola[pos];
    pos = pos + 1;
    orden.push(u);
    var lista = adyacentes[u];
    var j = 0;
    while (j < lista.length) {
        var v = lista[j];
        grados[v] = grados[v] - 1;
        if (grados[v] === 0) {
            cola.push(v);
        }
        j = j + 1;
    }
}

var salida = "";
i = 0;
while (i < orden.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + orden[i];
    i = i + 1;
}
output(salida + "\n");
