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

function cortar(k, cadena) {
    var nueva = cadena.slice(k) + cadena.slice(0, k);
    return nueva;
}

var casos = parseInt(siguiente_token());

var i = 0;
while (i < casos) {
    var k = parseInt(siguiente_token());
    var cadena = siguiente_token();
    var resultado = cortar(k, cadena);
    output(resultado + "  \n");
    i = i + 1;
}
