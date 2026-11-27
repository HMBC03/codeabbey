var t = parseInt(input());

var resultado = [];
var caso = 0;
while (caso < t) {
    var s = input().trim().toUpperCase();

    var candidatos = [s];

    var i = 0;
    while (i < s.length) {
        var j = i + 1;
        while (j < s.length) {
            var nuevo = s.slice(0, i) + s[j] + s.slice(i + 1, j) + s[i] + s.slice(j + 1);

            if (nuevo[0] != "0") {
                var repetido = false;
                var k = 0;
                while (k < candidatos.length) {
                    if (candidatos[k] == nuevo) {
                        repetido = true;
                    }
                    k = k + 1;
                }

                if (repetido == false) {
                    candidatos.push(nuevo);
                }
            }

            j = j + 1;
        }
        i = i + 1;
    }

    var menor = candidatos[0];
    var mayor = candidatos[0];

    i = 1;
    while (i < candidatos.length) {
        var valor = BigInt("0x" + candidatos[i]);
        if (valor < BigInt("0x" + menor)) {
            menor = candidatos[i];
        }
        if (valor > BigInt("0x" + mayor)) {
            mayor = candidatos[i];
        }
        i = i + 1;
    }

    resultado.push(menor);
    resultado.push(mayor);
    caso = caso + 1;
}

var salida = "";
i = 0;
while (i < resultado.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultado[i];
    i = i + 1;
}

output(salida + "\n");
