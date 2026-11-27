var simbolos = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

var comb = [];
var i = 0;
while (i <= 36) {
    var fila = [];
    var j = 0;
    while (j <= 36) {
        fila.push(0);
        j = j + 1;
    }
    comb.push(fila);
    i = i + 1;
}

i = 0;
while (i <= 36) {
    comb[i][0] = 1;
    comb[i][i] = 1;
    var j = 1;
    while (j < i) {
        comb[i][j] = comb[i - 1][j - 1] + comb[i - 1][j];
        j = j + 1;
    }
    i = i + 1;
}

var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var partes = input().trim().split(/\s+/);
    var n = parseInt(partes[0]);
    var k = parseInt(partes[1]);
    var indice = parseInt(partes[2]);

    var resultado = "";
    var inicio = 0;
    var posicion = 0;
    while (posicion < k) {
        var candidato = inicio;
        while (candidato < n) {
            var restantes = k - posicion - 1;
            var disponibles = n - candidato - 1;
            var cantidad = 0;
            if (restantes === 0) {
                cantidad = 1;
            } else if (restantes <= disponibles) {
                cantidad = comb[disponibles][restantes];
            }

            if (indice < cantidad) {
                resultado = resultado + simbolos.charAt(candidato);
                inicio = candidato + 1;
                break;
            } else {
                indice = indice - cantidad;
            }
            candidato = candidato + 1;
        }
        posicion = posicion + 1;
    }

    respuestas.push(resultado);
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
