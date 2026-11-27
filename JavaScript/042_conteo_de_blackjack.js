function valor_carta(c) {
    var valor = 0;
    if (c == "A") {
        valor = 11;
    } else if (c == "T" || c == "J" || c == "Q" || c == "K") {
        valor = 10;
    } else {
        valor = parseInt(c);
    }
    return valor;
}

function total_mano(cartas) {
    var total = 0;
    var ases = 0;
    var i = 0;
    while (i < cartas.length) {
        total = total + valor_carta(cartas[i]);
        if (cartas[i] == "A") {
            ases = ases + 1;
        }
        i = i + 1;
    }

    while (total > 21 && ases > 0) {
        total = total - 10;
        ases = ases - 1;
    }

    return total;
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

var t = parseInt(input());
var resultado = [];
var i = 0;
while (i < t) {
    var linea = input().trim();
    var cartas = linea.split(/\s+/);
    var total = total_mano(cartas);
    if (total > 21) {
        resultado.push("Bust");
    } else {
        resultado.push(String(total));
    }
    i = i + 1;
}

output(unir_textos(resultado, " ") + "\n");
