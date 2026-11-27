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

function pasos_collatz(num) {
    var contador = 0;
    var continuar = true;
    while (continuar) {
        contador = contador + 1;
        if (num % 2 == 0) {
            num = Math.floor(num / 2);
        } else {
            num = 3 * num + 1;
        }
        if (num == 1) {
            continuar = false;
        }
    }
    return contador;
}

var n = parseInt(siguiente_token());

var i = 0;
while (i < n) {
    var contador = pasos_collatz(parseInt(siguiente_token()));
    output(String(contador) + "  \n");
    i = i + 1;
}
