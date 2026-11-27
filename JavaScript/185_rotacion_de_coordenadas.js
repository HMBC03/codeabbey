var n = parseInt(input().trim());
var jugador = input().trim().split(/\s+/);
var px = parseFloat(jugador[0]);
var py = parseFloat(jugador[1]);
var angulo = parseFloat(jugador[2]);

var coseno = Math.cos(angulo);
var seno = Math.sin(angulo);

var i = 0;
while (i < n) {
    var partes = input().trim().split(/\s+/);
    var x = parseFloat(partes[0]);
    var y = parseFloat(partes[1]);

    var dx = x - px;
    var dy = y - py;
    var local_x = dx * coseno + dy * seno;
    var local_y = -dx * seno + dy * coseno;

    if (local_x > 0.5 && local_x < 60 && Math.abs(local_y) <= 0.4 * local_x) {
        output(String(local_x) + " " + String(local_y) + "\n");
    }

    i = i + 1;
}
