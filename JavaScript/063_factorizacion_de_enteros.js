function factorizar(n) {
    var factores = [];
    var p = 2;
    while (p * p <= n) {
        while (n % p == 0) {
            factores.push(String(p));
            n = Math.floor(n / p);
        }
        p = p + 1;
    }
    if (n > 1) {
        factores.push(String(n));
    }

    var cadena = "";
    var i = 0;
    while (i < factores.length) {
        if (i > 0) {
            cadena = cadena + "*";
        }
        cadena = cadena + factores[i];
        i = i + 1;
    }
    return cadena;
}

var cantidad = parseInt(input());
var resultados = "";
var i = 0;
while (i < cantidad) {
    var n = parseInt(input());
    if (i > 0) {
        resultados = resultados + " ";
    }
    resultados = resultados + factorizar(n);
    i = i + 1;
}

output(resultados + "\n");
