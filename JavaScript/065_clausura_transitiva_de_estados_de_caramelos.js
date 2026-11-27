function leer_linea() {
    var linea = "";
    while (true) {
        var leida = input();
        if (leida === undefined || leida === null) {
            return "";
        }
        linea = leida;
        if (linea.length > 0 && linea.charAt(linea.length - 1) === "\r") {
            linea = linea.substring(0, linea.length - 1);
        }
        linea = linea.trim();
        if (linea !== "") {
            return linea;
        }
    }
}

function es_digito(cadena) {
    if (cadena.length === 0) {
        return false;
    }
    var i = 0;
    while (i < cadena.length) {
        var c = cadena.charAt(i);
        if (c < "0" || c > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

function tiene(objeto, clave) {
    return Object.prototype.hasOwnProperty.call(objeto, clave);
}

var linea = leer_linea();
while (es_digito(linea) === false) {
    linea = leer_linea();
}
var cantidad_caminos = parseInt(linea);

var vecinos = {};
var i = 0;
while (i < cantidad_caminos) {
    var partes = leer_linea().split("-");
    var a = partes[0].trim();
    var b = partes[1].trim();
    if (tiene(vecinos, a)) {
        vecinos[a].push(b);
    } else {
        vecinos[a] = [b];
    }
    if (tiene(vecinos, b)) {
        vecinos[b].push(a);
    } else {
        vecinos[b] = [a];
    }
    i = i + 1;
}

var cantidad_rutas = parseInt(leer_linea());
var SIN_RUTA = 10000000;
var distancias = {};

function distancias_desde(origen) {
    var dist = {};
    dist[origen] = 0;
    var cola = [origen];
    var cabeza = 0;
    while (cabeza < cola.length) {
        var actual = cola[cabeza];
        cabeza = cabeza + 1;
        var lista;
        if (tiene(vecinos, actual)) {
            lista = vecinos[actual];
        } else {
            lista = [];
        }
        var j = 0;
        while (j < lista.length) {
            var v = lista[j];
            if (tiene(dist, v) === false) {
                dist[v] = dist[actual] + 1;
                cola.push(v);
            }
            j = j + 1;
        }
    }
    return dist;
}

var resultados = [];
i = 0;
while (i < cantidad_rutas) {
    var rutas = leer_linea().split("-");
    var origen = rutas[0].trim();
    var destino = rutas[1].trim();
    if (tiene(distancias, origen) === false) {
        distancias[origen] = distancias_desde(origen);
    }
    var res;
    if (tiene(distancias[origen], destino)) {
        res = distancias[origen][destino];
    } else {
        res = SIN_RUTA;
    }
    resultados.push(String(res));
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
