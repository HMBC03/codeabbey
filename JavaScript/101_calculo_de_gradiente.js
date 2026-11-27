function redondear(v) {
    var abajo = Math.floor(v);
    var diferencia = v - abajo;
    if (diferencia > 0.5) {
        return abajo + 1;
    }
    if (diferencia < 0.5) {
        return abajo;
    }
    if (abajo % 2 === 0) {
        return abajo;
    }
    return abajo + 1;
}

function solve() {
    var primera = input();
    if (primera === null || primera === undefined || primera.trim() === "") {
        return;
    }

    var linea_actual = primera;
    var partes = linea_actual.trim().split(/\s+/);
    var pos = 0;

    function leer_token() {
        while (pos >= partes.length) {
            var linea = input();
            partes = linea.trim().split(/\s+/);
            pos = 0;
        }
        var valor = partes[pos];
        pos = pos + 1;
        return valor;
    }

    var n = parseInt(leer_token());
    var a = parseFloat(leer_token());
    var b = parseFloat(leer_token());
    var c = parseFloat(leer_token());

    var resultados = [];
    var i = 0;
    while (i < n) {
        var x = parseFloat(leer_token());
        var y = parseFloat(leer_token());

        var termino = Math.exp(-Math.pow(x + a, 2) - Math.pow(y + b, 2));

        var dx = 2 * (x - a) - 2 * c * (x + a) * termino;
        var dy = 2 * (y - b) - 2 * c * (y + b) * termino;

        var angulo = Math.atan2(-dy, -dx);
        var grados = angulo * 180 / Math.PI;

        var final = redondear(grados) % 360;
        final = (final + 360) % 360;

        resultados.push(String(final));
        i = i + 1;
    }

    output(resultados.join(" ") + "\n");
}

solve();
