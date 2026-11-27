function siguiente_valor(texto) {
    var resultado = "";
    var i = 0;
    while (i < texto.length) {
        var largo = 1;
        while (i + largo < texto.length && texto.charAt(i + largo) === texto.charAt(i)) {
            largo = largo + 1;
        }
        resultado = resultado + largo.toString(2);
        i = i + largo;
    }
    return resultado;
}

var valor = input().trim();
var original = valor;
var unos = 0;
var i = 0;
while (i < original.length) {
    if (original.charAt(i) === "1") {
        unos = unos + 1;
    }
    i = i + 1;
}

var pasos = 0;
while (valor !== "10") {
    valor = siguiente_valor(valor);
    pasos = pasos + 1;
}

var padres = BigInt(1) << BigInt(unos - 1);
output(pasos + " " + String(padres) + "\n");
