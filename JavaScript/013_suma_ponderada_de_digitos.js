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
    var numero = parseInt(leer_token());
    var digitos = [];
    while (numero > 0) {
        var digito = numero % 10;
        digitos.push(digito);
        numero = Math.floor(numero / 10);
    }
    var total = 0;
    var j = digitos.length - 1;
    var posicion = 1;
    while (j >= 0) {
        total = total + digitos[j] * posicion;
        posicion = posicion + 1;
        j = j - 1;
    }
    output(String(total) + "  \n");
    i = i + 1;
}
