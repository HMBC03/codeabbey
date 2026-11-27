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

var n = parseInt(leer_token());
var i = 0;
while (i < n) {
    var texto_a = leer_token();
    var texto_b = leer_token();
    var a = parseInt(texto_a);
    var b = parseInt(texto_b);
    var res = "";
    if (a < b) {
        res = texto_a + " ";
    } else {
        res = texto_b + " ";
    }
    output(res + "\n");
    i = i + 1;
}
