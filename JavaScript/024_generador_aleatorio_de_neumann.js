var buffer = [];
var indice = 0;

function siguiente_token() {
    if (indice >= buffer.length) {
        var linea = input();
        buffer = linea.trim().split(/\s+/);
        indice = 0;
    }
    var token = buffer[indice];
    indice = indice + 1;
    return token;
}

function contar_pasos(inicio) {
    var x = inicio;
    var vistos = [];
    vistos.push(x);
    var cont = 0;
    var listo = false;

    while (listo == false) {
        x = Math.floor((x * x) / 100) % 10000;
        cont = cont + 1;

        var j = 0;
        var repetido = false;
        while (j < vistos.length && repetido == false) {
            if (vistos[j] == x) {
                repetido = true;
            }
            j = j + 1;
        }

        if (repetido) {
            listo = true;
        } else {
            vistos.push(x);
        }
    }

    return cont;
}

function unir_textos(lista, separador) {
    var salida = "";
    var i = 0;
    while (i < lista.length) {
        if (i > 0) {
            salida = salida + separador;
        }
        salida = salida + lista[i];
        i = i + 1;
    }
    return salida;
}

var n = parseInt(siguiente_token());
var inicios = [];
var i = 0;
while (i < n) {
    inicios.push(parseInt(siguiente_token()));
    i = i + 1;
}

var respuestas = [];
i = 0;
while (i < inicios.length) {
    respuestas.push(String(contar_pasos(inicios[i])));
    i = i + 1;
}

output(unir_textos(respuestas, "   ") + "\n");
