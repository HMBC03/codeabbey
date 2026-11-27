function es_digito(cadena) {
    if (cadena.length == 0) {
        return false;
    }
    var i = 0;
    while (i < cadena.length) {
        if (cadena[i] < "0" || cadena[i] > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

function dividir(linea) {
    var partes = linea.split(/\s+/);
    var resultado = [];
    var i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            resultado.push(partes[i]);
        }
        i = i + 1;
    }
    return resultado;
}

function mover_izquierda(fila) {
    var fichas = [];
    var i = 0;
    while (i < fila.length) {
        if (fila[i] != 0) {
            fichas.push(fila[i]);
        }
        i = i + 1;
    }

    var nueva = [];
    i = 0;
    while (i < fichas.length) {
        if (i + 1 < fichas.length && fichas[i] == fichas[i + 1]) {
            nueva.push(fichas[i] * 2);
            i = i + 2;
        } else {
            nueva.push(fichas[i]);
            i = i + 1;
        }
    }

    while (nueva.length < 4) {
        nueva.push(0);
    }
    return nueva;
}

var tablero = [];
var i = 0;
while (i < 4) {
    var linea = input();
    if (linea == null) {
        linea = "";
    }
    var datos = dividir(linea);
    var fila = [];
    var j = 0;
    while (j < 4) {
        if (j < datos.length && es_digito(datos[j])) {
            fila.push(parseInt(datos[j]));
        } else {
            fila.push(0);
        }
        j = j + 1;
    }
    tablero.push(fila);
    i = i + 1;
}

var movimientos = [];
var linea_mov = input();
if (linea_mov == null) {
    linea_mov = "";
}
i = 0;
while (i < linea_mov.length) {
    var c = linea_mov[i];
    if (c == "U" || c == "D" || c == "L" || c == "R") {
        movimientos.push(c);
    }
    i = i + 1;
}

var m = 0;
while (m < movimientos.length) {
    var orden = movimientos[m];
    var lineas_tablero = [];

    if (orden == "L") {
        var r = 0;
        while (r < 4) {
            var fila_l = [];
            var c_l = 0;
            while (c_l < 4) {
                fila_l.push(tablero[r][c_l]);
                c_l = c_l + 1;
            }
            lineas_tablero.push(fila_l);
            r = r + 1;
        }
    } else if (orden == "R") {
        r = 0;
        while (r < 4) {
            var fila_r = [];
            var c_r = 0;
            while (c_r < 4) {
                fila_r.push(tablero[r][3 - c_r]);
                c_r = c_r + 1;
            }
            lineas_tablero.push(fila_r);
            r = r + 1;
        }
    } else if (orden == "U") {
        var c_u = 0;
        while (c_u < 4) {
            var fila_u = [];
            r = 0;
            while (r < 4) {
                fila_u.push(tablero[r][c_u]);
                r = r + 1;
            }
            lineas_tablero.push(fila_u);
            c_u = c_u + 1;
        }
    } else {
        var c_d = 0;
        while (c_d < 4) {
            var fila_d = [];
            r = 0;
            while (r < 4) {
                fila_d.push(tablero[3 - r][c_d]);
                r = r + 1;
            }
            lineas_tablero.push(fila_d);
            c_d = c_d + 1;
        }
    }

    var nuevas = [];
    i = 0;
    while (i < 4) {
        nuevas.push(mover_izquierda(lineas_tablero[i]));
        i = i + 1;
    }

    if (orden == "L") {
        tablero = nuevas;
    } else if (orden == "R") {
        tablero = [];
        r = 0;
        while (r < 4) {
            var fila_rr = [];
            var c_rr = 0;
            while (c_rr < 4) {
                fila_rr.push(nuevas[r][3 - c_rr]);
                c_rr = c_rr + 1;
            }
            tablero.push(fila_rr);
            r = r + 1;
        }
    } else if (orden == "U") {
        tablero = [];
        r = 0;
        while (r < 4) {
            var fila_uu = [];
            var c_uu = 0;
            while (c_uu < 4) {
                fila_uu.push(nuevas[c_uu][r]);
                c_uu = c_uu + 1;
            }
            tablero.push(fila_uu);
            r = r + 1;
        }
    } else {
        tablero = [];
        r = 0;
        while (r < 4) {
            var fila_dd = [];
            var c_dd = 0;
            while (c_dd < 4) {
                fila_dd.push(nuevas[c_dd][3 - r]);
                c_dd = c_dd + 1;
            }
            tablero.push(fila_dd);
            r = r + 1;
        }
    }

    m = m + 1;
}

var fichas = [];
var r2 = 0;
while (r2 < 4) {
    var c2 = 0;
    while (c2 < 4) {
        if (tablero[r2][c2] != 0) {
            fichas.push(tablero[r2][c2]);
        }
        c2 = c2 + 1;
    }
    r2 = r2 + 1;
}

var mayor = 0;
i = 0;
while (i < fichas.length) {
    if (fichas[i] > mayor) {
        mayor = fichas[i];
    }
    i = i + 1;
}

var cuentas = [];
var valor = 2;
while (valor <= mayor) {
    var cont = 0;
    i = 0;
    while (i < fichas.length) {
        if (fichas[i] == valor) {
            cont = cont + 1;
        }
        i = i + 1;
    }
    cuentas.push(String(cont));
    valor = valor * 2;
}

var salida = "";
i = 0;
while (i < cuentas.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + cuentas[i];
    i = i + 1;
}
output(salida + "\n");
