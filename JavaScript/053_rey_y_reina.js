var pendientes = [];
var pos = 0;

function siguiente_token() {
    while (pos >= pendientes.length) {
        var linea = input();
        pendientes = linea.trim().split(/\s+/);
        pos = 0;
    }
    var token = pendientes[pos];
    pos = pos + 1;
    return token;
}

var t = parseInt(siguiente_token());
var resultado = "";
var i = 0;
while (i < t) {
    var rey = siguiente_token();
    var reina = siguiente_token();

    var dx = rey.charCodeAt(0) - reina.charCodeAt(0);
    var dy = parseInt(rey[1]) - parseInt(reina[1]);

    var letra = "N";
    if (dx == 0) {
        letra = "Y";
    } else {
        if (dy == 0) {
            letra = "Y";
        } else {
            if (Math.abs(dx) == Math.abs(dy)) {
                letra = "Y";
            }
        }
    }

    if (i > 0) {
        resultado = resultado + " ";
    }
    resultado = resultado + letra;
    i = i + 1;
}

output(resultado + "\n");
