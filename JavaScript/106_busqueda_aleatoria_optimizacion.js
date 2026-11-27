function limpiar(x) {
    return Math.round(x * 1000000) / 1000000;
}

function simular(velocidades) {
    var x = 0;
    var v = 0;
    var xd = 0;
    var t = 0;
    var dt = 0.2;
    var masa = 5;
    var resorte = 0.5;
    var friccion = -0.5;

    var paso = 0;
    while (paso < 1000000) {
        var fuerza = resorte * (xd - x) + friccion * v;
        var aceleracion = fuerza / masa;
        x = x + v * dt;
        v = v + aceleracion * dt;
        t = t + dt;

        var region = Math.floor(xd / 20);
        if (region > 4) {
            region = 4;
        }

        var velocidad_motor = 0;
        if (xd < 100) {
            velocidad_motor = velocidades[region];
        }
        xd = xd + velocidad_motor * dt;

        if (xd >= 100 && Math.abs(x - xd) <= 0.1 && Math.abs(v) <= 0.1) {
            return t;
        }
        paso = paso + 1;
    }
    return 0;
}

function es_valida(velocidades) {
    var i = 0;
    while (i < 5) {
        if (velocidades[i] <= 0) {
            return false;
        }
        i = i + 1;
    }
    if (velocidades[0] > 3) {
        return false;
    }
    i = 0;
    while (i < 4) {
        if (Math.abs(velocidades[i] - velocidades[i + 1]) > 3) {
            return false;
        }
        i = i + 1;
    }
    return true;
}

var intentos = parseInt(input().trim());
var partes = input().trim().split(/\s+/);
var velocidades = [];
var i = 0;
while (i < 5) {
    velocidades.push(parseFloat(partes[i]));
    i = i + 1;
}

var mejor = simular(velocidades);
var intento = 0;
while (intento < intentos) {
    var datos = input().trim().split(/\s+/);
    var indice = parseInt(datos[0]);
    var cambio = parseFloat(datos[1]);

    var candidatas = [];
    i = 0;
    while (i < 5) {
        candidatas.push(velocidades[i]);
        i = i + 1;
    }
    candidatas[indice] = candidatas[indice] + cambio;

    if (es_valida(candidatas)) {
        var tiempo = simular(candidatas);
        if (tiempo < mejor) {
            velocidades = candidatas;
            mejor = tiempo;
        }
    }
    intento = intento + 1;
}

var respuesta = [];
i = 0;
while (i < 5) {
    respuesta.push(String(limpiar(velocidades[i])));
    i = i + 1;
}
respuesta.push(String(limpiar(mejor)));
output(respuesta.join(" ") + "\n");
