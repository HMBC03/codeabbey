function leer_linea() {
    var linea = input();
    if (linea === undefined || linea === null) {
        return "";
    }
    if (linea.length > 0 && linea.charAt(linea.length - 1) === "\r") {
        linea = linea.substring(0, linea.length - 1);
    }
    return linea;
}

function formato(valor) {
    var texto = valor.toFixed(6);
    while (texto.length < 7) {
        texto = " " + texto;
    }
    return texto;
}

var casos = parseInt(leer_linea().trim());
var i = 0;
while (i < casos) {
    var partes = leer_linea().trim().split(/\s+/);
    var s = parseInt(partes[0]);
    var a = parseInt(partes[1]);
    var b = parseInt(partes[2]);
    var res = (s * a) / (a + b);
    output(formato(res) + " \n");
    i = i + 1;
}
