var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var partes = input().trim().split(/\s+/);
    var m = parseInt(partes[0]);
    var k = parseInt(partes[1]);
    var regla = partes[2];

    var movimiento = 0;
    if (regla === "n") {
        if (m % (k + 1) !== 0) {
            movimiento = m % (k + 1);
        }
    } else {
        if (m % (k + 1) !== 1) {
            var objetivo = 1 + Math.floor((m - 2) / (k + 1)) * (k + 1);
            movimiento = m - objetivo;
        }
    }

    respuestas.push(movimiento);
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
