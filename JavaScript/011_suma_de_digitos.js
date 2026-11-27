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

var rondas = parseInt(leer_token());
var i = 0;
while (i < rondas) {
    var a = parseInt(leer_token());
    var b = parseInt(leer_token());
    var c = parseInt(leer_token());
    var numero = a * b + c;
    var total = 0;
    while (true) {
        var cociente = Math.floor(numero / 10);
        var digito = numero - cociente * 10;
        total = total + digito;
        numero = cociente;
        if (numero === 0) {
            break;
        }
    }
    output(String(total) + " \n");
    i = i + 1;
}
