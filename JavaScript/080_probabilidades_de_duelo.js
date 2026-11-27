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
    var pa = parseInt(leer_token());
    var pb = parseInt(leer_token());
    var numerador = 10000 * pa;
    var denominador = 10000 - (100 - pa) * (100 - pb);
    var porcentaje = Math.floor((2 * numerador + denominador) / (2 * denominador));
    res.push(String(porcentaje));
    caso = caso + 1;
}
output(res.join(" ") + "\n");
