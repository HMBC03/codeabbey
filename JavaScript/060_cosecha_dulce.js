var cantidad = parseInt(input());
var resultados = "";

var caso = 0;
while (caso < cantidad) {
    var linea = input().trim().split(/\s+/);
    var islas = [];
    var i = 0;
    while (i < linea.length) {
        islas.push(parseInt(linea[i]));
        i = i + 1;
    }

    var n = islas.length;
    var nada = -Infinity;
    var mejor = [];
    i = 0;
    while (i < n) {
        mejor.push(nada);
        i = i + 1;
    }
    mejor[0] = islas[0];

    i = 1;
    while (i < n) {
        var previo;
        if (i >= 2) {
            previo = mejor[i - 2];
        } else {
            previo = nada;
        }

        if (i >= 3) {
            var otro = mejor[i - 3];
            if (otro > previo) {
                previo = otro;
            }
        }

        if (previo != nada) {
            mejor[i] = previo + islas[i];
        }
        i = i + 1;
    }

    var final;
    if (n >= 2) {
        final = mejor[n - 2];
        if (mejor[n - 1] > final) {
            final = mejor[n - 1];
        }
    } else {
        final = mejor[n - 1];
    }

    if (caso > 0) {
        resultados = resultados + " ";
    }
    resultados = resultados + final;
    caso = caso + 1;
}

output(resultados + "\n");
