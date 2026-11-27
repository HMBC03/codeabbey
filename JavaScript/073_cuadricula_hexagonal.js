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

var t = parseInt(leer_linea().trim());
var resultado = [];
var i = 0;
while (i < t) {
    var cadena = leer_linea().trim();
    var x = 0.0;
    var y = 0.0;
    var j = 0;
    while (j < cadena.length) {
        var c = cadena.charAt(j);
        var indice = cadena.charCodeAt(j) - 65;
        var angulo = indice * Math.PI / 3;
        x = x + Math.cos(angulo);
        y = y + Math.sin(angulo);
        j = j + 1;
    }
    var distancia = Math.sqrt(x * x + y * y);
    resultado.push(distancia.toFixed(10));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultado.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultado[i];
    i = i + 1;
}
output(salida + "\n");
