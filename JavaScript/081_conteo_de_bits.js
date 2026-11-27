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
var valores = [];
var i = 0;
while (i < n) {
    valores.push(parseInt(leer_token()));
    i = i + 1;
}
var res = [];
i = 0;
while (i < valores.length) {
    var v = valores[i] >>> 0;
    var cont = 0;
    while (v !== 0) {
        cont = cont + (v & 1);
        v = v >>> 1;
    }
    res.push(String(cont));
    i = i + 1;
}
output(res.join(" ") + "\n");
