var lineas = [];
var i = 0;
while (i < 14) {
    lineas.push(input());
    i = i + 1;
}

var grid = [];
i = 0;
while (i < 13) {
    grid.push(lineas[i].trim().split(/\s+/));
    i = i + 1;
}

var movimientos = lineas[13].trim().split(/\s+/);

var comida = [];
var y = 0;
while (y < 13) {
    var x = 0;
    while (x < 21) {
        if (grid[y][x] === "$") {
            comida.push([x, y]);
        }
        x = x + 1;
    }
    y = y + 1;
}

var serpiente = [[0, 0], [1, 0], [2, 0]];
var cuerpo = [[0, 0], [1, 0], [2, 0]];
var dx = 1;
var dy = 0;
var pasos = 0;
var res = null;

i = 0;
while (i < movimientos.length) {
    var token = movimientos[i];
    if (token === "U") {
        dx = 0;
        dy = -1;
    } else if (token === "D") {
        dx = 0;
        dy = 1;
    } else if (token === "L") {
        dx = -1;
        dy = 0;
    } else if (token === "R") {
        dx = 1;
        dy = 0;
    } else {
        var veces = parseInt(token);
        var j = 0;
        while (j < veces) {
            var cabeza = serpiente[serpiente.length - 1];
            var nx = cabeza[0] + dx;
            var ny = cabeza[1] + dy;
            pasos = pasos + 1;

            var lugar = -1;
            var k = 0;
            while (k < comida.length) {
                if (comida[k][0] === nx && comida[k][1] === ny) {
                    lugar = k;
                    break;
                }
                k = k + 1;
            }

            if (lugar >= 0) {
                comida.splice(lugar, 1);
            } else {
                var cola = serpiente.shift();
                k = 0;
                while (k < cuerpo.length) {
                    if (cuerpo[k][0] === cola[0] && cuerpo[k][1] === cola[1]) {
                        cuerpo.splice(k, 1);
                        break;
                    }
                    k = k + 1;
                }
            }

            var choca = false;
            k = 0;
            while (k < cuerpo.length) {
                if (cuerpo[k][0] === nx && cuerpo[k][1] === ny) {
                    choca = true;
                    break;
                }
                k = k + 1;
            }

            if (choca) {
                res = [nx, ny, pasos];
                break;
            }

            serpiente.push([nx, ny]);
            cuerpo.push([nx, ny]);
            j = j + 1;
        }
    }

    if (res !== null) {
        break;
    }
    i = i + 1;
}

output(res[0] + " " + res[1] + " " + res[2] + "\n");
