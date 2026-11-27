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
    var division = a / b;
    var signo = 1;
    if (division < 0) {
        signo = -1;
    }
    var valor = division;
    if (valor < 0) {
        valor = -valor;
    }
    var entero = Math.floor(valor);
    var decimal = valor - entero;
    var res = 0;
    if (decimal >= 0.5) {
        res = signo * (entero + 1);
    } else {
        res = signo * entero;
    }
    output(String(res) + "\n");
    output(" \n");
    i = i + 1;
}
