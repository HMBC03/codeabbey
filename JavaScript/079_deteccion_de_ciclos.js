function raiz(padre, x) {
    while (padre[x] !== x) {
        padre[x] = padre[padre[x]];
        x = padre[x];
    }
    return x;
}

function dividir_linea(linea) {
    var partes = [];
    var trozos = linea.trim().split(/\s+/);
    var i = 0;
    while (i < trozos.length) {
        if (trozos[i] !== "") {
            partes.push(trozos[i]);
        }
        i = i + 1;
    }
    return partes;
}

function es_digitos(cadena) {
    if (cadena.length === 0) {
        return false;
    }
    var i = 0;
    while (i < cadena.length) {
        var c = cadena[i];
        if (c < "0" || c > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

var linea = dividir_linea(input());
while (linea.length === 0 || !es_digitos(linea[0])) {
    linea = dividir_linea(input());
}
var cantidad = parseInt(linea[0]);
var res = [];
var caso = 0;
while (caso < cantidad) {
    var datos = dividir_linea(input());
    while (datos.length === 0) {
        datos = dividir_linea(input());
    }
    var n = parseInt(datos[0]);
    var caminos = [];
    var i = 1;
    while (i < datos.length) {
        caminos.push(datos[i]);
        i = i + 1;
    }
    while (caminos.length < n) {
        var extra = dividir_linea(input());
        i = 0;
        while (i < extra.length) {
            caminos.push(extra[i]);
            i = i + 1;
        }
    }
    var padre = {};
    var hay_ciclo = 0;
    i = 0;
    while (i < n) {
        var camino = caminos[i];
        var partes = camino.split("-");
        var a = partes[0];
        var b = partes[1];
        if (padre[a] === undefined) {
            padre[a] = a;
        }
        if (padre[b] === undefined) {
            padre[b] = b;
        }
        var ra = raiz(padre, a);
        var rb = raiz(padre, b);
        if (ra === rb) {
            hay_ciclo = 1;
        } else {
            padre[ra] = rb;
        }
        i = i + 1;
    }
    res.push(String(hay_ciclo));
    caso = caso + 1;
}
output(res.join(" ") + "\n");
