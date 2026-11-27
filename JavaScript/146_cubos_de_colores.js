var n = parseInt(input().trim());
var lineas = [];
var i = 0;
while (i < n) {
    lineas.push(input().trim().replace(/\s/g, ""));
    i = i + 1;
}

var columnas = [];
var x = 0;
while (x < n) {
    var columna = [];
    var y = 0;
    while (y < n) {
        columna.push(parseInt(lineas[n - 1 - y].charAt(x)));
        y = y + 1;
    }
    columnas.push(columna);
    x = x + 1;
}

var cantidad_movimientos = parseInt(input().trim());
var resto = "";
var linea = input();
while (linea !== undefined && linea !== null && linea !== "") {
    resto = resto + " " + linea;
    linea = input();
}
var datos_movimientos = resto.replace(/,/g, " ").trim().split(/\s+/);

var puntaje = 0;
var movimiento = 0;
while (movimiento < cantidad_movimientos) {
    var mx = parseInt(datos_movimientos[movimiento * 2]);
    var my = parseInt(datos_movimientos[movimiento * 2 + 1]);
    movimiento = movimiento + 1;

    var color = columnas[mx][my];
    var pila = [[mx, my]];
    var vistos = {};
    vistos[mx + "," + my] = true;
    var grupo = [];

    while (pila.length > 0) {
        var actual = pila.pop();
        var ax = actual[0];
        var ay = actual[1];
        grupo.push(actual);

        var vecinos = [[ax - 1, ay], [ax + 1, ay], [ax, ay - 1], [ax, ay + 1]];
        var v = 0;
        while (v < 4) {
            var nx = vecinos[v][0];
            var ny = vecinos[v][1];
            v = v + 1;

            if (nx < 0 || nx >= columnas.length) {
                continue;
            }
            if (ny < 0 || ny >= columnas[nx].length) {
                continue;
            }
            if (columnas[nx][ny] !== color) {
                continue;
            }
            var clave = nx + "," + ny;
            if (vistos[clave] === undefined) {
                vistos[clave] = true;
                pila.push([nx, ny]);
            }
        }
    }

    var por_columna = {};
    i = 0;
    while (i < grupo.length) {
        var gx = grupo[i][0];
        var gy = grupo[i][1];
        if (por_columna[gx] === undefined) {
            por_columna[gx] = {};
        }
        por_columna[gx][gy] = true;
        i = i + 1;
    }

    var nuevas_columnas = [];
    x = 0;
    while (x < columnas.length) {
        if (por_columna[x] !== undefined) {
            var nueva = [];
            var y = 0;
            while (y < columnas[x].length) {
                if (por_columna[x][y] === undefined) {
                    nueva.push(columnas[x][y]);
                }
                y = y + 1;
            }
            if (nueva.length > 0) {
                nuevas_columnas.push(nueva);
            }
        } else {
            if (columnas[x].length > 0) {
                nuevas_columnas.push(columnas[x]);
            }
        }
        x = x + 1;
    }
    columnas = nuevas_columnas;

    var cantidad = grupo.length;
    puntaje = puntaje + cantidad * (cantidad + 1) / 2;
}

output(puntaje + "\n");
