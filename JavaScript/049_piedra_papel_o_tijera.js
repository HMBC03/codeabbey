function resultado_ronda(ronda) {
    var p1 = ronda[0];
    var p2 = ronda[1];

    if (p1 == p2) {
        return 0;
    }
    if (p1 == "R" && p2 == "S") {
        return 1;
    }
    if (p1 == "S" && p2 == "P") {
        return 1;
    }
    if (p1 == "P" && p2 == "R") {
        return 1;
    }
    return 2;
}

function unir_enteros(lista) {
    var salida = "";
    var i = 0;
    while (i < lista.length) {
        if (i > 0) {
            salida = salida + " ";
        }
        salida = salida + String(lista[i]);
        i = i + 1;
    }
    return salida;
}

var n = parseInt(input());
var resultados = [];
var i = 0;
while (i < n) {
    var linea = input();
    if (linea.charAt(linea.length - 1) === "\r") {
        linea = linea.substring(0, linea.length - 1);
    }
    linea = linea.trim();
    var partes = linea.split(/\s+/);
    var p1_wins = 0;
    var p2_wins = 0;
    var j = 0;
    while (j < partes.length) {
        var res = resultado_ronda(partes[j]);
        if (res == 1) {
            p1_wins = p1_wins + 1;
        } else if (res == 2) {
            p2_wins = p2_wins + 1;
        }
        j = j + 1;
    }

    if (p1_wins > p2_wins) {
        resultados.push(1);
    } else {
        resultados.push(2);
    }
    i = i + 1;
}

output(unir_enteros(resultados) + "\n");
