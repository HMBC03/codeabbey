var datos = input().trim().split(/\s+/);
var ancho = parseFloat(datos[0]);
var alto = parseFloat(datos[1]);
var x = parseFloat(datos[2]);
var y = parseFloat(datos[3]);
var radio = parseFloat(datos[4]);
var vx = parseFloat(datos[5]);
var vy = parseFloat(datos[6]);
var frenado = parseFloat(datos[7]);

var dt = 0.01;

while (true) {
    x = x + vx * dt;
    y = y + vy * dt;

    if (x < radio) {
        x = x + 2 * (radio - x);
        vx = -vx;
    } else if (x > ancho - radio) {
        x = x - 2 * (x - (ancho - radio));
        vx = -vx;
    }

    if (y < radio) {
        y = y + 2 * (radio - y);
        vy = -vy;
    } else if (y > alto - radio) {
        y = y - 2 * (y - (alto - radio));
        vy = -vy;
    }

    var velocidad = Math.sqrt(vx * vx + vy * vy);
    var nueva = velocidad - frenado * dt;
    if (nueva <= 0) {
        break;
    }

    vx = vx * nueva / velocidad;
    vy = vy * nueva / velocidad;
}

output(Math.round(x) + " " + Math.round(y) + "\n");
