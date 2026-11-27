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

function josefo(n, k) {
    var pos = 0;
    var i = 2;
    while (i <= n) {
        pos = (pos + k) % i;
        i = i + 1;
    }
    return pos + 1;
}

var n = parseInt(siguiente_token());
var k = parseInt(siguiente_token());

output(String(josefo(n, k)) + "\n");
