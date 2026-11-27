function distribucion(dados, caras) {
    var dist = [];
    dist[0] = 1.0;
    var i = 0;
    while (i < dados) {
        var nueva = [];
        var suma = i;
        while (suma <= i * caras) {
            var p = dist[suma];
            var c = 1;
            while (c <= caras) {
                var clave = suma + c;
                var actual = nueva[clave];
                if (actual === undefined) {
                    nueva[clave] = p / caras;
                } else {
                    nueva[clave] = actual + p / caras;
                }
                c = c + 1;
            }
            suma = suma + 1;
        }
        dist = nueva;
        i = i + 1;
    }
    return dist;
}

var candidatos_d = [1, 2, 3, 4, 5];
var candidatos_c = [2, 4, 6, 8, 10, 12];
var tablas = [];
var i = 0;
while (i < candidatos_d.length) {
    var d = candidatos_d[i];
    var j = 0;
    while (j < candidatos_c.length) {
        var c = candidatos_c[j];
        var dist = distribucion(d, c);
        tablas.push([d, c, dist]);
        j = j + 1;
    }
    i = i + 1;
}

var respuestas = "";
var caso = 0;
while (caso < 3) {
    var linea = input().trim().split(/\s+/);
    var resultados = [];
    i = 0;
    while (i < linea.length) {
        var valor = parseInt(linea[i]);
        if (valor != 0) {
            resultados.push(valor);
        }
        i = i + 1;
    }

    var mejor_d = 0;
    var mejor_c = 0;
    var mejor_puntaje = null;
    i = 0;
    while (i < tablas.length) {
        var tabla_d = tablas[i][0];
        var tabla_c = tablas[i][1];
        var tabla_dist = tablas[i][2];
        var valido = true;
        var puntaje = 0.0;
        var j = 0;
        while (j < resultados.length) {
            var r = resultados[j];
            if (tabla_dist[r] === undefined) {
                valido = false;
                break;
            }
            puntaje = puntaje + Math.log(tabla_dist[r]);
            j = j + 1;
        }
        if (valido) {
            if (mejor_puntaje === null || puntaje > mejor_puntaje) {
                mejor_puntaje = puntaje;
                mejor_d = tabla_d;
                mejor_c = tabla_c;
            }
        }
        i = i + 1;
    }

    if (caso > 0) {
        respuestas = respuestas + " ";
    }
    respuestas = respuestas + mejor_d + "d" + mejor_c;
    caso = caso + 1;
}

output(respuestas + "\n");
