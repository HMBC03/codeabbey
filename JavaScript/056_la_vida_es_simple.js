var vivos = [];
var f = 0;
while (f < 5) {
    var linea = input();
    var c = 0;
    while (c < 7) {
        if (linea[c] == "X") {
            vivos.push([f, c]);
        }
        c = c + 1;
    }
    f = f + 1;
}

var resultados = "";
var generacion = 0;
while (generacion < 5) {
    var cuentas = {};
    var orden = [];
    var i = 0;
    while (i < vivos.length) {
        var fila = vivos[i][0];
        var columna = vivos[i][1];
        var df = -1;
        while (df <= 1) {
            var dc = -1;
            while (dc <= 1) {
                if (df != 0 || dc != 0) {
                    var nf = fila + df;
                    var nc = columna + dc;
                    var clave = nf + "," + nc;
                    if (cuentas[clave] === undefined) {
                        cuentas[clave] = 1;
                        orden.push(clave);
                    } else {
                        cuentas[clave] = cuentas[clave] + 1;
                    }
                }
                dc = dc + 1;
            }
            df = df + 1;
        }
        i = i + 1;
    }

    var nuevos = [];
    i = 0;
    while (i < orden.length) {
        var clave_actual = orden[i];
        var n = cuentas[clave_actual];
        var partes = clave_actual.split(",");
        var nf_actual = parseInt(partes[0]);
        var nc_actual = parseInt(partes[1]);
        var guardar = false;
        if (n == 3) {
            guardar = true;
        } else {
            if (n == 2) {
                var j = 0;
                while (j < vivos.length) {
                    if (vivos[j][0] == nf_actual && vivos[j][1] == nc_actual) {
                        guardar = true;
                        break;
                    }
                    j = j + 1;
                }
            }
        }
        if (guardar) {
            nuevos.push([nf_actual, nc_actual]);
        }
        i = i + 1;
    }

    vivos = nuevos;
    if (generacion > 0) {
        resultados = resultados + " ";
    }
    resultados = resultados + vivos.length;
    generacion = generacion + 1;
}

output(resultados + "\n");
