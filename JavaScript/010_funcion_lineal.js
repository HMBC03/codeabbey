var linea_actual = "";
var partes = [];
var pos = 0;

function leer_token() {
    while (pos >= partes.length) {
        linea_actual = input();
        linea_actual = linea_actual.replace(/\r/g, "");
        var temporales = linea_actual.split(" ");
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

var t = parseInt(leer_token());
var res = "";
var i = 0;
while (i < t) {
    var x1 = parseInt(leer_token());
    var y1 = parseInt(leer_token());
    var x2 = parseInt(leer_token());
    var y2 = parseInt(leer_token());
    var a = Math.floor((y2 - y1) / (x2 - x1));
    var b = y1 - a * x1;
    if (i > 0) {
        res = res + " ";
    }
    res = res + "(" + String(a) + " " + String(b) + ")";
    i = i + 1;
}
output(res + "\n");
