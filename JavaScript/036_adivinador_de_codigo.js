function dividir(linea) {
    var partes = linea.trim().split(/\s+/);
    var resultado = [];
    var i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            resultado.push(partes[i]);
        }
        i = i + 1;
    }
    return resultado;
}

function es_compatible(candidato, intentos, respuestas, largo) {
    var j = 0;
    while (j < intentos.length) {
        var intento = intentos[j];
        var respuesta = respuestas[j];
        var coincidencias = 0;

        var k = 0;
        while (k < largo) {
            if (candidato.charAt(k) == intento.charAt(k)) {
                coincidencias = coincidencias + 1;
            }
            k = k + 1;
        }

        if (coincidencias != respuesta) {
            return false;
        }
        j = j + 1;
    }

    return true;
}

var cantidad = parseInt(input());
var intentos = [];
var respuestas = [];

var i = 0;
while (i < cantidad) {
    var linea = input();
    var partes = dividir(linea);
    intentos.push(partes[0]);
    respuestas.push(parseInt(partes[1]));
    i = i + 1;
}

if (cantidad > 0) {
    var largo = intentos[0].length;

    var indices = [];
    i = 0;
    while (i < largo) {
        indices.push(0);
        i = i + 1;
    }

    var encontrado = false;
    while (encontrado == false) {
        var candidato = "";
        i = 0;
        while (i < largo) {
            candidato = candidato + String(indices[i]);
            i = i + 1;
        }

        if (es_compatible(candidato, intentos, respuestas, largo)) {
            output(candidato + "\n");
            encontrado = true;
        } else {
            var pos = largo - 1;
            while (pos >= 0) {
                indices[pos] = indices[pos] + 1;
                if (indices[pos] < 10) {
                    break;
                }
                indices[pos] = 0;
                pos = pos - 1;
            }

            if (pos < 0) {
                encontrado = true;
            }
        }
    }
}
