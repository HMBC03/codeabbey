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

function lanzar_dado(numero) {
    numero = parseFloat(numero);
    numero = numero * 6;
    numero = parseInt(numero);
    numero = numero + 1;
    return numero;
}

var n = parseInt(siguiente_token());
var i = 0;
while (i < n) {
    var texto = siguiente_token();
    var numero = lanzar_dado(texto);
    output(String(numero) + "  \n");
    i = i + 1;
}
