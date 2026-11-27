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

var p = parseFloat(siguiente_token());
var r = parseFloat(siguiente_token());
var l = Math.floor(parseFloat(siguiente_token()));

r = r / 12 / 100;
var f = Math.pow(1 + r, l);
var m = p * r * f / (f - 1);

var entero = Math.floor(m);
if (m > entero) {
    entero = entero + 1;
}

output(String(entero) + "\n");
