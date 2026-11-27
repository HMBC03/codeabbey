function separar(linea) {
    var temporales = linea.split(" ");
    var partes = [];
    var i = 0;
    while (i < temporales.length) {
        if (temporales[i] != "") {
            partes.push(temporales[i]);
        }
        i = i + 1;
    }
    return partes;
}

var datos = [];
while (true) {
    var linea = input();
    if (linea === null || linea === undefined || linea === "") {
        break;
    }
    var partes = separar(linea);
    var i = 0;
    while (i < partes.length) {
        datos.push(partes[i]);
        i = i + 1;
    }
}

var n = parseInt(datos[0]);
var m = parseInt(datos[1]);

var nombres = [];
var aristas = [];

var i = 0;
while (i < m) {
    var a = datos[2 + 3 * i];
    var b = datos[3 + 3 * i];
    var r = parseFloat(datos[4 + 3 * i]);

    var ia = -1;
    var j = 0;
    while (j < nombres.length) {
        if (nombres[j] == a) {
            ia = j;
        }
        j = j + 1;
    }
    if (ia == -1) {
        ia = nombres.length;
        nombres.push(a);
    }

    var ib = -1;
    j = 0;
    while (j < nombres.length) {
        if (nombres[j] == b) {
            ib = j;
        }
        j = j + 1;
    }
    if (ib == -1) {
        ib = nombres.length;
        nombres.push(b);
    }

    aristas.push([ia, ib, r]);
    i = i + 1;
}

var k = nombres.length;

var distancias = [];
var predecesores = [];
i = 0;
while (i < k) {
    distancias.push(1.0);
    predecesores.push(-1);
    i = i + 1;
}

var x = -1;
var paso = 0;
while (paso < k) {
    x = -1;
    i = 0;
    while (i < aristas.length) {
        var u = aristas[i][0];
        var v = aristas[i][1];
        var tasa = aristas[i][2];
        if (distancias[u] * tasa > distancias[v] * (1.0 + 1e-12)) {
            distancias[v] = distancias[u] * tasa;
            predecesores[v] = u;
            x = v;
        }
        i = i + 1;
    }
    if (x == -1) {
        break;
    }
    paso = paso + 1;
}

if (x != -1) {
    i = 0;
    while (i < k) {
        x = predecesores[x];
        i = i + 1;
    }

    var ciclo = [x];
    var y = predecesores[x];
    while (y != x) {
        ciclo.push(y);
        y = predecesores[y];
    }

    var inicio = 0;
    var fin = ciclo.length - 1;
    while (inicio < fin) {
        var aux = ciclo[inicio];
        ciclo[inicio] = ciclo[fin];
        ciclo[fin] = aux;
        inicio = inicio + 1;
        fin = fin - 1;
    }

    ciclo.push(ciclo[0]);

    var salida = "";
    i = 0;
    while (i < ciclo.length) {
        if (i > 0) {
            salida = salida + " ";
        }
        salida = salida + nombres[ciclo[i]];
        i = i + 1;
    }

    output(salida + "\n");
}
