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
var x = parseInt(leer_token());

function siguiente() {
    x = (445 * x + 700001) % 2097152;
    return x % n + 1;
}

var aristas = [];
var suma = [];
var i = 0;
while (i <= n) {
    suma.push(0);
    i = i + 1;
}
i = 1;
while (i <= n) {
    var repeticion = 0;
    while (repeticion < 2) {
        var v = siguiente();
        var d = siguiente();
        if (v !== i) {
            var existe = 0;
            var j = 0;
            while (j < aristas.length) {
                var a = aristas[j][0];
                var b = aristas[j][1];
                if (a === i && b === v) {
                    existe = 1;
                }
                if (a === v && b === i) {
                    existe = 1;
                }
                j = j + 1;
            }
            if (existe === 0) {
                aristas.push([i, v]);
                suma[i] = suma[i] + d;
                suma[v] = suma[v] + d;
            }
        }
        repeticion = repeticion + 1;
    }
    i = i + 1;
}
var res = [];
i = 1;
while (i <= n) {
    res.push(String(suma[i]));
    i = i + 1;
}
output(res.join(" ") + "\n");
