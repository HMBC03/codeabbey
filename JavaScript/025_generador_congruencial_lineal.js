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

function multiplicar_mod(a, b, m) {
    var resultado = 0;
    a = a % m;
    while (b > 0) {
        if (b % 2 == 1) {
            resultado = (resultado + a) % m;
        }
        a = (a * 2) % m;
        b = Math.floor(b / 2);
    }
    return resultado;
}

function avanzar(a, c, m, x, k) {
    var j = 0;
    while (j < k) {
        var aa = a % m;
        var xx = x % m;
        var producto = aa * xx;
        if (producto > 9007199254740991) {
            x = (multiplicar_mod(aa, xx, m) + (c % m)) % m;
        } else {
            x = ((producto % m) + (c % m)) % m;
        }
        j = j + 1;
    }
    return x;
}

function unir_textos(lista, separador) {
    var salida = "";
    var i = 0;
    while (i < lista.length) {
        if (i > 0) {
            salida = salida + separador;
        }
        salida = salida + lista[i];
        i = i + 1;
    }
    return salida;
}

var n = parseInt(siguiente_token());
var resultados = [];

var i = 0;
while (i < n) {
    var a = parseInt(siguiente_token());
    var c = parseInt(siguiente_token());
    var m = parseInt(siguiente_token());
    var x = parseInt(siguiente_token());
    var k = parseInt(siguiente_token());

    resultados.push(String(avanzar(a, c, m, x, k)));
    i = i + 1;
}

output(unir_textos(resultados, " ") + "\n");
