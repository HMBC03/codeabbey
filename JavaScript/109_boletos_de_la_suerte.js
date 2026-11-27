var t = parseInt(input().trim());
var resultado = [];

var i = 0;
while (i < t) {
    var partes = input().trim().split(/\s+/);
    var n = parseInt(partes[0]);
    var b = parseInt(partes[1]);
    var h = Math.floor(n / 2);

    var formas = [BigInt(1)];
    var paso = 0;
    while (paso < h) {
        var nuevo = [];
        var llenar = 0;
        while (llenar < formas.length + b - 1) {
            nuevo.push(BigInt(0));
            llenar = llenar + 1;
        }
        var s = 0;
        while (s < formas.length) {
            var d = 0;
            while (d < b) {
                nuevo[s + d] = nuevo[s + d] + formas[s];
                d = d + 1;
            }
            s = s + 1;
        }
        formas = nuevo;
        paso = paso + 1;
    }

    var total = BigInt(0);
    var s = 0;
    while (s < formas.length) {
        total = total + formas[s] * formas[s];
        s = s + 1;
    }

    if (n % 2 === 1) {
        total = total * BigInt(b);
    }

    resultado.push(String(total));
    i = i + 1;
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
