var n = parseInt(input());

var flujo = "";
var i = 0;
while (i < n) {
    flujo = flujo + input().trim();
    i = i + 1;
}

var fib = [1, 2];
i = 0;
while (i < 20) {
    fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    i = i + 1;
}

var texto = "";
var suma = 0;
var k = 0;
var previo = "0";

i = 0;
while (i < flujo.length) {
    var bit = flujo[i];
    if (bit == "1" && previo == "1") {
        texto = texto + String.fromCharCode(suma);
        suma = 0;
        k = 0;
        previo = "0";
    } else {
        if (bit == "1") {
            suma = suma + fib[k];
        }
        k = k + 1;
        previo = bit;
    }
    i = i + 1;
}

output(texto + "\n");
