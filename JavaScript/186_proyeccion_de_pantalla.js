var n = parseInt(input().trim());
var respuestas = [];
var i = 0;
while (i < n) {
    var partes = input().trim().split(/\s+/);
    var x = parseFloat(partes[0]);
    var y = parseFloat(partes[1]);
    var altura = parseFloat(partes[2]);

    var k = 0.5 / x;
    var sx = -y * k;
    var sy = -1.0 * k;
    var sh = altura * k;

    var rx = Math.round(240 + sx * 1200);
    var ry1 = Math.round(180 - sy * 1200);
    var ry2 = Math.round(180 - (sy + sh) * 1200);

    respuestas.push(rx + " " + ry1 + " " + ry2);
    i = i + 1;
}

output(respuestas.join(" ") + "\n");
