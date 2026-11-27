function separar(linea) {
    var temporales = linea.split(" ");
    var partes = [];
    var i = 0;
    while (i < temporales.length) {
        if (temporales[i] != "") {
            partes.push(temporales[i]);
        }
        i = i + 1;
    }
    return partes;
}

var t = parseInt(input());

var resultado = [];
var i = 0;
while (i < t) {
    var partes = separar(input());
    var n = BigInt(partes[0]);
    var m = BigInt(partes[1]);
    var x = BigInt(partes[2]);

    var q = n / m;
    var r = n % m;
    var total = m * (q * x + BigInt(1000) * q * (q - BigInt(1)) / BigInt(2)) + r * (x + BigInt(1000) * q);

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
