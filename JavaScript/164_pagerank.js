var tokens = [];
var pos_tokens = 0;

function siguiente_token() {
    while (pos_tokens >= tokens.length) {
        var linea = input();
        if (linea === undefined || linea === null) {
            return "";
        }
        linea = linea.trim();
        if (linea === "") {
            tokens = [];
        } else {
            tokens = linea.split(/\s+/);
        }
        pos_tokens = 0;
    }
    var token = tokens[pos_tokens];
    pos_tokens = pos_tokens + 1;
    return token;
}

function redondear(x) {
    var piso = Math.floor(x);
    var resto = x - piso;
    if (resto > 0.5) {
        return piso + 1;
    }
    if (resto < 0.5) {
        return piso;
    }
    if (piso % 2 === 0) {
        return piso;
    }
    return piso + 1;
}

var n = parseInt(siguiente_token());
var m = parseInt(siguiente_token());

var adyacentes = [];
var i = 0;
while (i < n) {
    adyacentes.push([]);
    i = i + 1;
}

i = 0;
while (i < m) {
    var u = parseInt(siguiente_token());
    var v = parseInt(siguiente_token());
    adyacentes[u].push(v);
    i = i + 1;
}

var rangos = [];
i = 0;
while (i < n) {
    rangos.push(100.0);
    i = i + 1;
}

var vuelta = 0;
while (vuelta < 100) {
    var nuevos = [];
    i = 0;
    while (i < n) {
        nuevos.push(0.0);
        i = i + 1;
    }
    i = 0;
    while (i < n) {
        var lista = adyacentes[i];
        if (lista.length > 0) {
            var porcion = rangos[i] / lista.length;
            var j = 0;
            while (j < lista.length) {
                var destino = lista[j];
                nuevos[destino] = nuevos[destino] + porcion;
                j = j + 1;
            }
        } else {
            nuevos[i] = nuevos[i] + rangos[i];
        }
        i = i + 1;
    }
    rangos = nuevos;
    vuelta = vuelta + 1;
}

var resultado = [];
i = 0;
while (i < n) {
    var valor = redondear(rangos[i]);
    resultado.push(String(valor));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultado.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultado[i];
    i = i + 1;
}
output(salida + "\n");
