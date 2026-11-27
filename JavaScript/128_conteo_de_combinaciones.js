var t = parseInt(input());

function contar_combinaciones(n, k) {
    if (k > n - k) {
        k = n - k;
    }
    var c = BigInt(1);
    var i = 1;
    while (i <= k) {
        var factor = BigInt(n - k + i);
        var divisor = BigInt(i);
        c = c * factor / divisor;
        i = i + 1;
    }
    return c;
}

function mostrar(resultado) {
    var salida = "";
    var i = 0;
    while (i < resultado.length) {
        if (i > 0) {
            salida = salida + " ";
        }
        salida = salida + resultado[i];
        i = i + 1;
    }
    output(salida + "\n");
}

var resultado = [];
var caso = 0;
while (caso < t) {
    var datos = input().trim().split(/\s+/);
    var n = parseInt(datos[0]);
    var k = parseInt(datos[1]);
    var c = contar_combinaciones(n, k);
    resultado.push(String(c));
    caso = caso + 1;
}

mostrar(resultado);
