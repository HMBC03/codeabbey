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

var casos = parseInt(leer_token());
var i = 0;
while (i < casos) {
    var a = parseInt(leer_token());
    var b = parseInt(leer_token());
    var n = parseInt(leer_token());
    var total = 0;
    var j = 0;
    while (j < n) {
        total = total + a + j * b;
        j = j + 1;
    }
    output(String(total) + " \n");
    i = i + 1;
}
