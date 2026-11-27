var tokens = [];
var pos = 0;

function siguiente() {
    while (pos >= tokens.length) {
        var linea = input();
        if (linea === undefined || linea === null || linea === "") {
            return "";
        }
        linea = linea.trim();
        if (linea === "") {
            return "";
        }
        tokens = linea.split(/\s+/);
        pos = 0;
    }
    var valor = tokens[pos];
    pos = pos + 1;
    return valor;
}

var bytes = [];
var valor = siguiente();
while (valor !== "") {
    bytes.push(parseInt(valor, 16));
    valor = siguiente();
}

var salida = "";
var i = 0;
while (i < bytes.length) {
    var primero = bytes[i];
    var segundo = bytes[i + 1];
    i = i + 2;

    if (primero === 0) {
        salida = salida + String.fromCharCode(segundo);
    } else {
        var longitud = primero >> 4;
        var desplazamiento = ((primero & 15) << 8) + segundo;
        var inicio = salida.length - desplazamiento - 1;
        var j = 0;
        while (j < longitud) {
            salida = salida + salida.charAt(inicio + j);
            j = j + 1;
        }
    }
}

output(salida + "\n");
