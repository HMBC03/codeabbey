function distancia(a, b) {
    var anterior = [];
    var j = 0;
    while (j <= b.length) {
        anterior.push(j);
        j = j + 1;
    }
    var i = 1;
    while (i <= a.length) {
        var actual = [i];
        j = 1;
        while (j <= b.length) {
            var costo;
            if (a[i - 1] === b[j - 1]) {
                costo = 0;
            } else {
                costo = 1;
            }
            var borrado = anterior[j] + 1;
            var insercion = actual[j - 1] + 1;
            var cambio = anterior[j - 1] + costo;
            var mejor = borrado;
            if (insercion < mejor) {
                mejor = insercion;
            }
            if (cambio < mejor) {
                mejor = cambio;
            }
            actual.push(mejor);
            j = j + 1;
        }
        anterior = actual;
        i = i + 1;
    }
    return anterior[b.length];
}

var linea_actual = "";
var partes = [];
var pos = 0;

function leer_token() {
    while (pos >= partes.length) {
        linea_actual = input();
        var temporales = linea_actual.split(/\s+/);
        partes = [];
        var i = 0;
        while (i < temporales.length) {
            if (temporales[i] !== "") {
                partes.push(temporales[i]);
            }
            i = i + 1;
        }
        pos = 0;
    }
    var valor = partes[pos];
    pos = pos + 1;
    return valor;
}

var n = parseInt(leer_token());
var res = [];
var caso = 0;
while (caso < n) {
    var a = leer_token();
    var b = leer_token();
    res.push(String(distancia(a, b)));
    caso = caso + 1;
}
output(res.join(" ") + "\n");
