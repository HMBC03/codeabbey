var buffer = [];
var indice = 0;

function siguiente_token() {
    if (indice >= buffer.length) {
        var linea = input();
        buffer = linea.trim().split(/\s+/);
        indice = 0;
    }
    var token = buffer[indice];
    indice = indice + 1;
    return token;
}

function obtener_mediana(a, b, c) {
    if (a > b) {
        var aux = a;
        a = b;
        b = aux;
    }

    if (b > c) {
        var aux2 = b;
        b = c;
        c = aux2;
    }

    if (a > b) {
        var aux3 = a;
        a = b;
        b = aux3;
    }

    return b;
}

var rows = parseInt(siguiente_token());
var i = 0;
while (i < rows) {
    var a = parseInt(siguiente_token());
    var b = parseInt(siguiente_token());
    var c = parseInt(siguiente_token());

    var mediana = obtener_mediana(a, b, c);
    var texto = String(mediana) + " ";
    output(texto + "\n");
    i = i + 1;
}
