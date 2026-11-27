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

var casos = parseInt(leer_linea().trim());
var i = 0;
while (i < casos) {
    var n = parseInt(leer_linea().trim());
    var posicion = Math.log(n * (Math.pow(5, 1) / 2)) / 0.4812;
    output(String(Math.floor(posicion)) + "  \n");
    i = i + 1;
}
