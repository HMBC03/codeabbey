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

var datos = [];
var i = 0;
while (i < 300) {
    datos.push(parseInt(leer_token()));
    i = i + 1;
}
var mayor = datos[0];
var menor = datos[0];
i = 0;
while (i < 299) {
    var x = datos[i];
    if (x > mayor) {
        mayor = x;
    }
    if (x < menor) {
        menor = x;
    }
    i = i + 1;
}
output(String(mayor) + " " + String(menor) + "\n");
