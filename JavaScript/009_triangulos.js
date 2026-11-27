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
    var mayor = 0;
    var total = 0;
    var j = 0;
    while (j < 3) {
        var x = parseInt(leer_token());
        if (x > mayor) {
            mayor = x;
        }
        total = total + x;
        j = j + 1;
    }
    total = total - mayor;
    if (total >= mayor) {
        output("1 ");
    } else {
        output("0 ");
    }
    i = i + 1;
}
