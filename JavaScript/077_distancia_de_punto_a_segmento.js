var linea_actual = "";
var partes = [];
var pos = 0;

function leer_token() {
    while (pos >= partes.length) {
        linea_actual = input();
        var temporales = linea_actual.split(/\s+/);
        partes = [];
        var i = 0;
        while (i < temporales.length) {
            if (temporales[i] !== "") {
                partes.push(temporales[i]);
            }
            i = i + 1;
        }
        pos = 0;
    }
    var valor = partes[pos];
    pos = pos + 1;
    return valor;
}

var n = parseInt(leer_token());
var res = [];
var caso = 0;
while (caso < n) {
    var x1 = parseFloat(leer_token());
    var y1 = parseFloat(leer_token());
    var x2 = parseFloat(leer_token());
    var y2 = parseFloat(leer_token());
    var xp = parseFloat(leer_token());
    var yp = parseFloat(leer_token());
    var dx = x2 - x1;
    var dy = y2 - y1;
    var largo2 = dx * dx + dy * dy;
    var t;
    if (largo2 === 0) {
        t = 0.0;
    } else {
        t = ((xp - x1) * dx + (yp - y1) * dy) / largo2;
        if (t < 0) {
            t = 0.0;
        }
        if (t > 1) {
            t = 1.0;
        }
    }
    var cx = x1 + t * dx;
    var cy = y1 + t * dy;
    var distancia = Math.sqrt((xp - cx) * (xp - cx) + (yp - cy) * (yp - cy));
    res.push(distancia.toFixed(9));
    caso = caso + 1;
}
output(res.join(" ") + "\n");
