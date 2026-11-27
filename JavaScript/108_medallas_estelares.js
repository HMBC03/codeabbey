var cantidad = parseInt(input().trim());
var resultados = [];

var i = 0;
while (i < cantidad) {
    var partes = input().trim().split(/\s+/);
    var n = BigInt(partes[0]);
    var t = BigInt(partes[1]);

    var k = BigInt(0);
    if (t < n - t) {
        k = t;
    } else {
        k = n - t;
    }

    resultados.push(String(n * (k - BigInt(1))));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultados.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultados[i];
    i = i + 1;
}
output(salida + "\n");
