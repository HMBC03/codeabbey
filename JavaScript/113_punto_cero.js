function resolver_sistema(a, b) {
    var n = b.length;
    var i = 0;
    while (i < n) {
        var pivote = i;
        var fila = i + 1;
        while (fila < n) {
            if (Math.abs(a[fila][i]) > Math.abs(a[pivote][i])) {
                pivote = fila;
            }
            fila = fila + 1;
        }

        var temporal = a[i];
        a[i] = a[pivote];
        a[pivote] = temporal;
        var cambio = b[i];
        b[i] = b[pivote];
        b[pivote] = cambio;

        fila = i + 1;
        while (fila < n) {
            var factor = a[fila][i] / a[i][i];
            var columna = i;
            while (columna < n) {
                a[fila][columna] = a[fila][columna] - factor * a[i][columna];
                columna = columna + 1;
            }
            b[fila] = b[fila] - factor * b[i];
            fila = fila + 1;
        }
        i = i + 1;
    }

    var solucion = [];
    i = 0;
    while (i < n) {
        solucion.push(0);
        i = i + 1;
    }

    i = n - 1;
    while (i >= 0) {
        var suma = b[i];
        var j = i + 1;
        while (j < n) {
            suma = suma - a[i][j] * solucion[j];
            j = j + 1;
        }
        solucion[i] = suma / a[i][i];
        i = i - 1;
    }
    return solucion;
}

var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var partes = input().trim().split(";");
    var cantidad = parseInt(partes[0]);

    var xs = [];
    var ys = [];
    var ts = [];
    var suma_x = 0;
    var suma_y = 0;
    var minimo_t = 0;

    var i = 1;
    while (i <= cantidad) {
        var datos = partes[i].trim().split(/\s+/);
        var x = parseFloat(datos[0]);
        var y = parseFloat(datos[1]);
        var t = parseFloat(datos[2]);
        xs.push(x);
        ys.push(y);
        ts.push(t);
        suma_x = suma_x + x;
        suma_y = suma_y + y;
        if (i === 1 || t < minimo_t) {
            minimo_t = t;
        }
        i = i + 1;
    }

    var pos_x = suma_x / cantidad;
    var pos_y = suma_y / cantidad;
    var tiempo = minimo_t;
    var factor = 0.001;

    var iteracion = 0;
    while (iteracion < 100) {
        var matriz = [];
        var vector = [];
        i = 0;
        while (i < 4) {
            var fila = [];
            var j = 0;
            while (j < 4) {
                fila.push(0);
                j = j + 1;
            }
            matriz.push(fila);
            vector.push(0);
            i = i + 1;
        }

        i = 0;
        while (i < cantidad) {
            var dx = pos_x - xs[i];
            var dy = pos_y - ys[i];
            var distancia = Math.sqrt(dx * dx + dy * dy);
            var residual = tiempo + factor * distancia - ts[i];

            var jacobiano = [];
            jacobiano.push(factor * dx / distancia);
            jacobiano.push(factor * dy / distancia);
            jacobiano.push(1);
            jacobiano.push(distancia);

            var r = 0;
            while (r < 4) {
                vector[r] = vector[r] - jacobiano[r] * residual;
                var col = 0;
                while (col < 4) {
                    matriz[r][col] = matriz[r][col] + jacobiano[r] * jacobiano[col];
                    col = col + 1;
                }
                r = r + 1;
            }
            i = i + 1;
        }

        var delta = resolver_sistema(matriz, vector);
        pos_x = pos_x + delta[0];
        pos_y = pos_y + delta[1];
        tiempo = tiempo + delta[2];
        factor = factor + delta[3];

        var mayor = 0;
        i = 0;
        while (i < 4) {
            if (Math.abs(delta[i]) > mayor) {
                mayor = Math.abs(delta[i]);
            }
            i = i + 1;
        }
        if (mayor < 1e-12) {
            break;
        }
        iteracion = iteracion + 1;
    }

    respuestas.push(Math.round(pos_x) + " " + Math.round(pos_y) + " " + tiempo.toFixed(1));
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
