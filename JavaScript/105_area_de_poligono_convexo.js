var n = parseInt(input().trim());
var puntos_x = [];
var puntos_y = [];

var i = 0;
while (i < n) {
    var partes = input().trim().split(/\s+/);
    var x = parseInt(partes[0]);
    var y = parseInt(partes[1]);
    puntos_x.push(x);
    puntos_y.push(y);
    i = i + 1;
}

var suma = 0;
i = 0;
while (i < n) {
    var j = (i + 1) % n;
    var x1 = puntos_x[i];
    var y1 = puntos_y[i];
    var x2 = puntos_x[j];
    var y2 = puntos_y[j];
    suma = suma + x1 * y2 - x2 * y1;
    i = i + 1;
}

var area = Math.abs(suma) / 2;
var salida = String(area);
if (area % 1 === 0) {
    salida = salida + ".0";
}
output(salida + "\n");
