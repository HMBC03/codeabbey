var primera = input();
var partes = primera.trim().split(/\s+/);
var inicio = parseInt(partes[0]);
var fin = parseInt(partes[1]);
var n = fin - inicio + 1;

var sx = 0;
var sy = 0;
var sxy = 0;
var sxx = 0;
var i = 0;
while (i < n) {
    var datos = input().trim().split(/\s+/);
    var x = parseInt(datos[1]);
    var y = parseInt(datos[2]);
    sx = sx + x;
    sy = sy + y;
    sxy = sxy + x * y;
    sxx = sxx + x * x;
    i = i + 1;
}

var k = (n * sxy - sx * sy) / (n * sxx - sx * sx);
var b = (sy - k * sx) / n;

output(k.toFixed(10) + " " + b.toFixed(10) + "\n");
