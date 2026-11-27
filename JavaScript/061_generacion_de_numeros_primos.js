var n = parseInt(input());
var linea = input().trim().split(/\s+/);

var indices = [];
var i = 0;
while (i < linea.length) {
    indices.push(parseInt(linea[i]));
    i = i + 1;
}

var limite = 2750200;
var criba = new Uint8Array(limite + 1);
i = 0;
while (i <= limite) {
    criba[i] = 1;
    i = i + 1;
}
criba[0] = 0;
criba[1] = 0;

i = 2;
while (i * i <= limite) {
    if (criba[i] == 1) {
        var j = i * i;
        while (j <= limite) {
            criba[j] = 0;
            j = j + i;
        }
    }
    i = i + 1;
}

var primos = [];
i = 2;
while (i <= limite) {
    if (criba[i] == 1) {
        primos.push(i);
    }
    i = i + 1;
}

var resultado = "";
i = 0;
while (i < n && i < indices.length) {
    var k = indices[i];
    if (i > 0) {
        resultado = resultado + " ";
    }
    resultado = resultado + primos[k - 1];
    i = i + 1;
}

output(resultado + "\n");
