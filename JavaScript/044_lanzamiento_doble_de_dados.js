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
    var valor = numero % 6;
    if (valor < 0) {
        valor = valor + 6;
    }
    valor = valor + 1;
    return valor;
}

function unir_enteros(lista) {
    var salida = "";
    var i = 0;
    while (i < lista.length) {
        if (i > 0) {
            salida = salida + " ";
        }
        salida = salida + String(lista[i]);
        i = i + 1;
    }
    return salida;
}

var n = parseInt(siguiente_token());
var resultado = [];
var i = 0;
while (i < n) {
    var a = parseInt(siguiente_token());
    var b = parseInt(siguiente_token());
    var res = lanzar_dado(a) + lanzar_dado(b);
    resultado.push(res);
    i = i + 1;
}

output(unir_enteros(resultado) + "\n");
