var cantidad = parseInt(input().trim());
var movimientos = [];
while (movimientos.length < cantidad) {
    var linea = input().trim();
    var partes = linea.split(/\s+/);
    var i = 0;
    while (i < partes.length && movimientos.length < cantidad) {
        if (partes[i] !== "") {
            movimientos.push(partes[i]);
        }
        i = i + 1;
    }
}

function producto_cruz(a, b) {
    return [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0]
    ];
}

function rotar(v, normal) {
    var cruz = producto_cruz(normal, v);
    var punto = normal[0] * v[0] + normal[1] * v[1] + normal[2] * v[2];
    return [
        normal[0] * punto - cruz[0],
        normal[1] * punto - cruz[1],
        normal[2] * punto - cruz[2]
    ];
}

var caras = {
    F: { normal: [0, 0, 1], eje: 2, signo: 1 },
    B: { normal: [0, 0, -1], eje: 2, signo: -1 },
    R: { normal: [1, 0, 0], eje: 0, signo: 1 },
    L: { normal: [-1, 0, 0], eje: 0, signo: -1 },
    U: { normal: [0, 1, 0], eje: 1, signo: 1 },
    D: { normal: [0, -1, 0], eje: 1, signo: -1 }
};

var pegatinas = [];
var y = -1;
while (y <= 1) {
    var x = -1;
    while (x <= 1) {
        pegatinas.push({ pos: [x, y, 1], normal: [0, 0, 1] });
        x = x + 1;
    }
    y = y + 1;
}

var m = 0;
while (m < movimientos.length) {
    var letra = movimientos[m];
    var cara = caras[letra];
    var i = 0;
    while (i < pegatinas.length) {
        if (pegatinas[i].pos[cara.eje] === cara.signo) {
            pegatinas[i].pos = rotar(pegatinas[i].pos, cara.normal);
            pegatinas[i].normal = rotar(pegatinas[i].normal, cara.normal);
        }
        i = i + 1;
    }
    m = m + 1;
}

function nombre_lado(normal) {
    if (normal[2] === 1) {
        return "F";
    }
    if (normal[2] === -1) {
        return "B";
    }
    if (normal[0] === 1) {
        return "R";
    }
    if (normal[0] === -1) {
        return "L";
    }
    if (normal[1] === 1) {
        return "U";
    }
    return "D";
}

var respuesta = [];
i = 0;
while (i < pegatinas.length) {
    respuesta.push(nombre_lado(pegatinas[i].normal));
    i = i + 1;
}

output(respuesta.join(" ") + "\n");
