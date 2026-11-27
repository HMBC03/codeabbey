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

var x = BigInt(leer_token());
var signos = [];
var valores = [];
var m = BigInt(0);
var terminar = false;
while (terminar === false) {
    var signo = leer_token();
    var valor = BigInt(leer_token());
    if (signo === "%") {
        m = valor;
        terminar = true;
    } else {
        signos.push(signo);
        valores.push(valor);
    }
}
var cero = BigInt(0);
x = x % m;
if (x < cero) {
    x = x + m;
}
var i = 0;
while (i < signos.length) {
    if (signos[i] === "+") {
        x = x + valores[i];
    } else {
        x = x * valores[i];
    }
    x = x % m;
    if (x < cero) {
        x = x + m;
    }
    i = i + 1;
}
output(String(x) + "\n");
