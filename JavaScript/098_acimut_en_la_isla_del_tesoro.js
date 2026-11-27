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

input();

var x = 0.0;
var y = 0.0;
var linea = input();
while (linea !== null && linea !== undefined && linea.trim() !== "") {
    var limpia = linea.trim();
    if (limpia.indexOf("Dig") === 0) {
        break;
    }
    var palabras = limpia.split(/\s+/);
    var distancia = parseFloat(palabras[1]);
    var azimut = parseFloat(palabras[palabras.length - 1]) * Math.PI / 180;
    x = x + distancia * Math.sin(azimut);
    y = y + distancia * Math.cos(azimut);
    linea = input();
}

output(redondear(x) + " " + redondear(y) + "\n");
