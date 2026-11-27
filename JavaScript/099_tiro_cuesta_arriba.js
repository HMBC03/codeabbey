var linea_actual = input();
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

var g = 9.81;
var res = [];
var caso = 0;
while (caso < 3) {
    var h = [];
    var i = 0;
    while (i < 40) {
        h.push(parseInt(leer_token()));
        i = i + 1;
    }

    var tiro = 0;
    while (tiro < 3) {
        var v = parseFloat(leer_token());
        var a = parseFloat(leer_token()) * Math.PI / 180;
        var tn = Math.tan(a);
        var coseno = Math.cos(a);
        var k = g / (2 * v * v * Math.pow(coseno, 2));
        var golpe = null;

        i = 0;
        while (i < 40) {
            var altura_pilar = 4 * h[i];
            var x0 = 4 * i;
            var x1 = 4 * i + 4;

            if (i > 0) {
                var altura = x0 * tn - k * x0 * x0;
                if (altura <= altura_pilar) {
                    golpe = x0;
                    break;
                }
            }

            var d = tn * tn - 4 * k * altura_pilar;
            if (d >= 0) {
                var xr = (tn + Math.sqrt(d)) / (2 * k);
                if (x0 <= xr && xr < x1) {
                    golpe = xr;
                    break;
                }
            }

            i = i + 1;
        }

        res.push(String(Math.floor(golpe)));
        tiro = tiro + 1;
    }
    caso = caso + 1;
}

output(res.join(" ") + "\n");
