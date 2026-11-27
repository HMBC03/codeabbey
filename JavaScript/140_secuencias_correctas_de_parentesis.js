function numero_catalan(n) {
    var c = BigInt(1);
    var k = 0;
    while (k < n) {
        var numerador = c * BigInt(2) * BigInt(2 * k + 1);
        var denominador = BigInt(k + 2);
        c = numerador / denominador;
        k = k + 1;
    }
    return c;
}

var n = parseInt(input());
var c = numero_catalan(n);
output(String(c) + "\n");
