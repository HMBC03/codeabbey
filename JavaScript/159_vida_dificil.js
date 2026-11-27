var datos = input().trim().split(/\s+/);
var gx = parseInt(datos[0]);
var gy = parseInt(datos[1]);

var acorn = [[1, 2], [3, 1], [0, 0], [1, 0], [4, 0], [5, 0], [6, 0]];
var glider = [[-1, 2], [0, 1], [-2, 0], [-1, 0], [0, 0]];

var vivos = {};
var i = 0;
while (i < acorn.length) {
    vivos[acorn[i][0] + "," + acorn[i][1]] = true;
    i = i + 1;
}
i = 0;
while (i < glider.length) {
    vivos[(gx + glider[i][0]) + "," + (gy + glider[i][1])] = true;
    i = i + 1;
}

function clave(x, y) {
    return x + "," + y;
}

var generacion = 0;
var conteos = [];

while (true) {
    var cuantos = 0;
    for (var k in vivos) {
        cuantos = cuantos + 1;
    }
    conteos.push(cuantos);

    var largo = conteos.length;
    if (largo >= 5) {
        if (conteos[largo - 1] === conteos[largo - 2] &&
            conteos[largo - 1] === conteos[largo - 3] &&
            conteos[largo - 1] === conteos[largo - 4] &&
            conteos[largo - 1] === conteos[largo - 5]) {
            output((generacion - 4) + " " + cuantos + "\n");
            break;
        }
    }

    var vecinos = {};
    for (var posicion in vivos) {
        var partes = posicion.split(",");
        var x = parseInt(partes[0]);
        var y = parseInt(partes[1]);
        var dx = -1;
        while (dx <= 1) {
            var dy = -1;
            while (dy <= 1) {
                if (dx !== 0 || dy !== 0) {
                    var c = clave(x + dx, y + dy);
                    if (vecinos[c] === undefined) {
                        vecinos[c] = 0;
                    }
                    vecinos[c] = vecinos[c] + 1;
                }
                dy = dy + 1;
            }
            dx = dx + 1;
        }
    }

    var siguiente = {};
    for (var celda in vecinos) {
        var cantidad = vecinos[celda];
        if (cantidad === 3 || (cantidad === 2 && vivos[celda] !== undefined)) {
            siguiente[celda] = true;
        }
    }

    vivos = siguiente;
    generacion = generacion + 1;
}
