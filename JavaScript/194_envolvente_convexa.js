function cruzar(o, a, b) {
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

var n = parseInt(input().trim());
var puntos = [];
var i = 0;
while (i < n) {
    var datos = input().trim().split(/\s+/);
    puntos.push({ x: parseInt(datos[0]), y: parseInt(datos[1]), indice: i });
    i = i + 1;
}

puntos.sort(function (a, b) {
    if (a.x !== b.x) {
        return a.x - b.x;
    }
    return a.y - b.y;
});

var inferior = [];
i = 0;
while (i < n) {
    while (inferior.length >= 2 && cruzar(inferior[inferior.length - 2], inferior[inferior.length - 1], puntos[i]) <= 0) {
        inferior.pop();
    }
    inferior.push(puntos[i]);
    i = i + 1;
}

var superior = [];
i = n - 1;
while (i >= 0) {
    while (superior.length >= 2 && cruzar(superior[superior.length - 2], superior[superior.length - 1], puntos[i]) <= 0) {
        superior.pop();
    }
    superior.push(puntos[i]);
    i = i - 1;
}

var casco = [];
i = 0;
while (i < inferior.length - 1) {
    casco.push(inferior[i]);
    i = i + 1;
}
i = 0;
while (i < superior.length - 1) {
    casco.push(superior[i]);
    i = i + 1;
}

var inicio = 0;
i = 1;
while (i < casco.length) {
    if (casco[i].y > casco[inicio].y) {
        inicio = i;
    }
    i = i + 1;
}

var respuesta = [];
i = 0;
while (i < casco.length) {
    var posicion = (inicio - i + casco.length) % casco.length;
    respuesta.push(casco[posicion].indice);
    i = i + 1;
}

output(respuesta.join(" ") + "\n");
