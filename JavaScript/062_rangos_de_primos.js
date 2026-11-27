var limite = 3000000;
var criba = new Uint8Array(limite + 1);
var i = 0;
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

var cantidad = parseInt(input());
var resultados = "";
var caso = 0;
while (caso < cantidad) {
    var linea = input().trim().split(/\s+/);
    var a = parseInt(linea[0]);
    var b = parseInt(linea[1]);

    var lo = 0;
    var hi = primos.length;
    while (lo < hi) {
        var medio = Math.floor((lo + hi) / 2);
        if (primos[medio] < a) {
            lo = medio + 1;
        } else {
            hi = medio;
        }
    }
    var izquierda = lo;

    lo = 0;
    hi = primos.length;
    while (lo < hi) {
        var medio2 = Math.floor((lo + hi) / 2);
        if (primos[medio2] <= b) {
            lo = medio2 + 1;
        } else {
            hi = medio2;
        }
    }
    var derecha = lo;

    if (caso > 0) {
        resultados = resultados + " ";
    }
    resultados = resultados + (derecha - izquierda);
    caso = caso + 1;
}

output(resultados + "\n");
