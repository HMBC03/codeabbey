function leer_linea() {
    var linea = input();
    if (linea === undefined || linea === null) {
        return "";
    }
    if (linea.length > 0 && linea.charAt(linea.length - 1) === "\r") {
        linea = linea.substring(0, linea.length - 1);
    }
    return linea;
}

function partir(cadena) {
    var bruto = cadena.trim().split(/\s+/);
    var res = [];
    var i = 0;
    while (i < bruto.length) {
        if (bruto[i] !== "") {
            res.push(bruto[i]);
        }
        i = i + 1;
    }
    return res;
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

var partes = partir(leer_linea());
while (partes.length < 2 || es_digito(partes[0]) === false || es_digito(partes[1]) === false) {
    partes = partir(leer_linea());
}

var ancho = parseInt(partes[0]);
var alto = parseInt(partes[1]);

var laberinto = [];
while (laberinto.length < alto) {
    var trozos = partir(leer_linea());
    var fila = "";
    var z = 0;
    while (z < trozos.length) {
        fila = fila + trozos[z];
        z = z + 1;
    }
    if (fila !== "") {
        laberinto.push(fila);
    }
}

var letras = ["U", "D", "L", "R"];
var dfs = [-1, 1, 0, 0];
var dcs = [0, 0, -1, 1];

var distancia = [];
var i = 0;
while (i < alto) {
    var fila_dist = [];
    var j = 0;
    while (j < ancho) {
        fila_dist.push(-1);
        j = j + 1;
    }
    distancia.push(fila_dist);
    i = i + 1;
}

distancia[0][0] = 0;
var cola_f = [0];
var cola_c = [0];
var cabeza = 0;
while (cabeza < cola_f.length) {
    var f = cola_f[cabeza];
    var c = cola_c[cabeza];
    cabeza = cabeza + 1;
    var k = 0;
    while (k < 4) {
        var nf = f + dfs[k];
        var nc = c + dcs[k];
        if (nf >= 0 && nf < alto && nc >= 0 && nc < ancho) {
            if (laberinto[nf][nc] === "1" && distancia[nf][nc] === -1) {
                distancia[nf][nc] = distancia[f][c] + 1;
                cola_f.push(nf);
                cola_c.push(nc);
            }
        }
        k = k + 1;
    }
}

function camino(f, c) {
    var pasos = [];
    while (distancia[f][c] > 0) {
        var encontrado = false;
        var k = 0;
        while (k < 4 && encontrado === false) {
            var nf = f + dfs[k];
            var nc = c + dcs[k];
            if (nf >= 0 && nf < alto && nc >= 0 && nc < ancho) {
                if (distancia[nf][nc] === distancia[f][c] - 1) {
                    pasos.push(letras[k]);
                    f = nf;
                    c = nc;
                    encontrado = true;
                }
            }
            k = k + 1;
        }
    }
    var comprimido = "";
    var a = 0;
    while (a < pasos.length) {
        var b = a;
        while (b < pasos.length && pasos[b] === pasos[a]) {
            b = b + 1;
        }
        comprimido = comprimido + String(b - a) + pasos[a];
        a = b;
    }
    return comprimido;
}

var resultado = "";
resultado = resultado + camino(0, ancho - 1);
resultado = resultado + " " + camino(alto - 1, 0);
resultado = resultado + " " + camino(alto - 1, ancho - 1);
output(resultado + "\n");
