var n = parseInt(input().trim());
var respuestas = [];

var i = 0;
while (i < n) {
    var partes = input().trim().split(/\s+/);
    var x1 = parseInt(partes[0]);
    var y1 = parseInt(partes[1]);
    var x2 = parseInt(partes[2]);
    var y2 = parseInt(partes[3]);
    var x3 = parseInt(partes[4]);
    var y3 = parseInt(partes[5]);

    var doble_area = Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
    var area = doble_area / 2;
    var texto_area = String(area);
    if (area % 1 === 0) {
        texto_area = texto_area + ".0";
    }
    respuestas.push(texto_area);
    i = i + 1;
}

var salida = "";
i = 0;
while (i < respuestas.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + respuestas[i];
    i = i + 1;
}
output(salida + "\n");
