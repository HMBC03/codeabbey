var pendientes = [];
var pos = 0;

function siguiente_token() {
    while (pos >= pendientes.length) {
        var linea = input();
        pendientes = linea.trim().split(/\s+/);
        pos = 0;
    }
    var token = pendientes[pos];
    pos = pos + 1;
    return token;
}

var conteo = {};
var orden = [];
var fin = false;

while (fin == false) {
    var palabra = siguiente_token();
    if (palabra == "end") {
        fin = true;
    } else {
        var clave = "p_" + palabra;
        if (conteo[clave] === undefined) {
            conteo[clave] = 1;
            orden.push(palabra);
        } else {
            conteo[clave] = conteo[clave] + 1;
        }
    }
}

var repetidas = [];
var i = 0;
while (i < orden.length) {
    if (conteo["p_" + orden[i]] > 1) {
        repetidas.push(orden[i]);
    }
    i = i + 1;
}

i = 0;
while (i < repetidas.length) {
    var j = 0;
    while (j < repetidas.length - 1 - i) {
        if (repetidas[j] > repetidas[j + 1]) {
            var aux = repetidas[j];
            repetidas[j] = repetidas[j + 1];
            repetidas[j + 1] = aux;
        }
        j = j + 1;
    }
    i = i + 1;
}

var resultado = "";
i = 0;
while (i < repetidas.length) {
    if (i > 0) {
        resultado = resultado + " ";
    }
    resultado = resultado + repetidas[i];
    i = i + 1;
}

output(resultado + "\n");
