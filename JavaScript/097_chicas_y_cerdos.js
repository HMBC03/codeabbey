var t = parseInt(input().trim());
var resultados = [];

var i = 0;
while (i < t) {
    var partes = input().trim().split(/\s+/);
    var l = parseInt(partes[0]);
    var b = parseInt(partes[1]);
    var diff = b - l;

    var max_p = Math.floor((l - 1) / 4);

    var cont = 0;
    var j = 1;
    while (j * j <= diff) {
        if (diff % j === 0) {
            var p1 = j;
            var p2 = Math.floor(diff / j);

            if (p1 <= max_p && Math.floor(diff / p1) % 2 === 0) {
                cont = cont + 1;
            }

            if (p1 !== p2 && p2 <= max_p && Math.floor(diff / p2) % 2 === 0) {
                cont = cont + 1;
            }
        }

        j = j + 1;
    }

    resultados.push(cont);
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultados.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + String(resultados[i]);
    i = i + 1;
}
output(salida + "\n");
