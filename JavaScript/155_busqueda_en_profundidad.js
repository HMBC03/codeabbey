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

function leer_linea() {
    var linea = input();
    if (linea === undefined || linea === null) {
        return "";
    }
    return linea;
}

function es_digitos(texto) {
    if (texto.length === 0) {
        return false;
    }
    var i = 0;
    while (i < texto.length) {
        var c = texto[i];
        if (c < "0" || c > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

function agregar(lista, valor) {
    var i = 0;
    while (i < lista.length) {
        if (lista[i] === valor) {
            return;
        }
        i = i + 1;
    }
    lista.push(valor);
}

function ordenar(lista) {
    var i = 0;
    while (i < lista.length) {
        var j = 0;
        while (j < lista.length - 1 - i) {
            if (lista[j] > lista[j + 1]) {
                var aux = lista[j];
                lista[j] = lista[j + 1];
                lista[j + 1] = aux;
            }
            j = j + 1;
        }
        i = i + 1;
    }
}

var partes = [];
while (true) {
    var linea = leer_linea().trim();
    if (linea === "") {
        continue;
    }
    partes = linea.split(/\s+/);
    if (partes.length >= 2 && es_digitos(partes[0])) {
        break;
    }
}
var n = parseInt(partes[0]);
var m = parseInt(partes[1]);

var numeros = [];
var i = 2;
while (i < partes.length) {
    numeros.push(partes[i]);
    i = i + 1;
}
while (numeros.length < 2 * m) {
    numeros.push(siguiente_token());
}

var vecinos = [];
i = 0;
while (i < n) {
    vecinos.push([]);
    i = i + 1;
}

i = 0;
while (i < m) {
    var a = parseInt(numeros[2 * i]);
    var b = parseInt(numeros[2 * i + 1]);
    agregar(vecinos[a], b);
    agregar(vecinos[b], a);
    i = i + 1;
}

i = 0;
while (i < n) {
    ordenar(vecinos[i]);
    i = i + 1;
}

var visto = [];
var padre = [];
i = 0;
while (i < n) {
    visto.push(false);
    padre.push(-1);
    i = i + 1;
}

var pila_nodo = [0];
var pila_padre = [-1];
while (pila_nodo.length > 0) {
    var actual = pila_nodo.pop();
    var desde = pila_padre.pop();
    if (visto[actual]) {
        continue;
    }
    visto[actual] = true;
    padre[actual] = desde;
    var lista = vecinos[actual];
    var j = lista.length - 1;
    while (j >= 0) {
        var v = lista[j];
        if (!visto[v]) {
            pila_nodo.push(v);
            pila_padre.push(actual);
        }
        j = j - 1;
    }
}

var salida = "";
i = 0;
while (i < n) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + String(padre[i]);
    i = i + 1;
}
output(salida + "\n");
