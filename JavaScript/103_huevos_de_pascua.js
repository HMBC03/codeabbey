var primera = input();
var partes = primera.trim().split(/\s+/);
var n = partes.length;
var estado = [];
var i = 0;
while (i < n) {
    estado.push(parseInt(partes[i]));
    i = i + 1;
}

var toggles = [];
i = 0;
while (i < n) {
    var fila = [];
    var j = 0;
    while (j < n) {
        fila.push(0);
        j = j + 1;
    }
    toggles.push(fila);
    i = i + 1;
}

i = 0;
while (i < n) {
    var linea = input().trim();
    if (linea !== "") {
        var campos = linea.split(":");
        var fila_toggle = parseInt(campos[0]);
        var resto = campos[1].trim().split(/\s+/);
        var k = 0;
        while (k < resto.length) {
            var e = parseInt(resto[k]);
            if (toggles[fila_toggle][e] === 0) {
                toggles[fila_toggle][e] = 1;
            } else {
                toggles[fila_toggle][e] = 0;
            }
            k = k + 1;
        }
    }
    i = i + 1;
}

var filas = [];
var e = 0;
while (e < n) {
    var fila = [];
    var j = 0;
    while (j < n) {
        fila.push(toggles[j][e]);
        j = j + 1;
    }
    fila.push(estado[e]);
    filas.push(fila);
    e = e + 1;
}

var pivotes = [];
var rango = 0;
var col = 0;
while (col < n) {
    var p = -1;
    i = rango;
    while (i < n) {
        if (filas[i][col] === 1) {
            p = i;
            break;
        }
        i = i + 1;
    }

    if (p === -1) {
        col = col + 1;
        continue;
    }

    var aux = filas[rango];
    filas[rango] = filas[p];
    filas[p] = aux;

    i = 0;
    while (i < n) {
        if (i !== rango && filas[i][col] === 1) {
            var k = 0;
            while (k <= n) {
                filas[i][k] = (filas[i][k] + filas[rango][k]) % 2;
                k = k + 1;
            }
        }
        i = i + 1;
    }

    pivotes.push(col);
    rango = rango + 1;
    col = col + 1;
}

var x = [];
i = 0;
while (i < n) {
    x.push(0);
    i = i + 1;
}

i = 0;
while (i < pivotes.length) {
    col = pivotes[i];
    x[col] = filas[i][n];
    i = i + 1;
}

var salida = [];
var j = 0;
while (j < n) {
    if (x[j] !== 0) {
        salida.push(String(j));
    }
    j = j + 1;
}

output(salida.join(" ") + "\n");
