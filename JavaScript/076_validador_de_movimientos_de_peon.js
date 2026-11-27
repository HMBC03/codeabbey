function tablero_inicial() {
    var tablero = {};
    var piezas = "rnbqkbnr";
    var c = 0;
    while (c < 8) {
        var pieza = piezas[c];
        tablero[c + ",0"] = pieza.toUpperCase();
        tablero[c + ",1"] = "P";
        tablero[c + ",6"] = "p";
        tablero[c + ",7"] = pieza;
        c = c + 1;
    }
    return tablero;
}

function es_mayuscula(pieza) {
    if (pieza >= "A" && pieza <= "Z") {
        return true;
    }
    return false;
}

function peon_valido(tablero, origen, destino, blanca) {
    var c1 = origen[0];
    var r1 = origen[1];
    var c2 = destino[0];
    var r2 = destino[1];
    var paso;
    var fila_inicial;
    if (blanca) {
        paso = 1;
        fila_inicial = 1;
    } else {
        paso = -1;
        fila_inicial = 6;
    }
    var dc = c2 - c1;
    var dr = r2 - r1;
    var objetivo = tablero[c2 + "," + r2];
    if (dc === 0) {
        if (objetivo !== undefined) {
            return false;
        }
        if (dr === paso) {
            return true;
        }
        if (dr === 2 * paso && r1 === fila_inicial) {
            if (tablero[c1 + "," + (r1 + paso)] === undefined) {
                return true;
            }
        }
        return false;
    }
    if (dc === 1 || dc === -1) {
        if (dr === paso) {
            if (objetivo !== undefined && es_mayuscula(objetivo) !== blanca) {
                return true;
            }
        }
    }
    return false;
}

function primer_error(movimientos) {
    var tablero = tablero_inicial();
    var turno_blanco = true;
    var i = 0;
    while (i < movimientos.length) {
        var mov = movimientos[i];
        var c1 = mov.charCodeAt(0) - 97;
        var r1 = parseInt(mov[1]) - 1;
        var c2 = mov.charCodeAt(2) - 97;
        var r2 = parseInt(mov[3]) - 1;
        var claveOrigen = c1 + "," + r1;
        var claveDestino = c2 + "," + r2;
        var pieza = tablero[claveOrigen];
        if (pieza === undefined || es_mayuscula(pieza) !== turno_blanco) {
            return i + 1;
        }
        if (pieza.toLowerCase() === "p") {
            if (!peon_valido(tablero, [c1, r1], [c2, r2], turno_blanco)) {
                return i + 1;
            }
        }
        delete tablero[claveOrigen];
        tablero[claveDestino] = pieza;
        turno_blanco = !turno_blanco;
        i = i + 1;
    }
    return 0;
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

function leer_linea() {
    var linea = input();
    while (linea !== undefined && linea !== null) {
        linea = linea.trim();
        if (linea !== "") {
            return linea;
        }
        linea = input();
    }
    return "";
}

var linea = leer_linea();
while (!es_digitos(linea)) {
    linea = leer_linea();
}
var cantidad = parseInt(linea);
var res = [];
var caso = 0;
while (caso < cantidad) {
    var movimientos = leer_linea().split(/\s+/);
    res.push(String(primer_error(movimientos)));
    caso = caso + 1;
}
output(res.join(" ") + "\n");
