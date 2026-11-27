var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var partes = input().trim().split(/\s+/);
    var inicios = [];
    var i = 0;
    while (i < 11) {
        inicios.push(parseInt(partes[i]));
        i = i + 1;
    }

    var cola = [];
    var cabeza = 0;
    cola.push([0, 0]);
    var vistos = {};
    vistos["0,0"] = true;

    var respuesta = -1;
    while (cabeza < cola.length) {
        var pos = cola[cabeza][0];
        var tiempo = cola[cabeza][1];
        cabeza = cabeza + 1;

        if (tiempo > 20000) {
            continue;
        }

        var movimientos = [pos - 1, pos, pos + 1];
        var m = 0;
        while (m < 3) {
            var nueva = movimientos[m];
            m = m + 1;

            if (nueva < 0 || nueva > 11) {
                continue;
            }

            if (nueva === 11) {
                respuesta = tiempo + 1;
                cabeza = cola.length;
                break;
            }

            var velocidad = 5 + nueva;
            var distancia = 18 + nueva;
            var posicion = (inicios[nueva] - tiempo * velocidad) % distancia;
            if (posicion < 0) {
                posicion = posicion + distancia;
            }

            if (posicion <= velocidad) {
                continue;
            }

            var clave = nueva + "," + (tiempo + 1);
            if (vistos[clave] === undefined) {
                vistos[clave] = true;
                cola.push([nueva, tiempo + 1]);
            }
        }
    }

    respuestas.push(respuesta);
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
