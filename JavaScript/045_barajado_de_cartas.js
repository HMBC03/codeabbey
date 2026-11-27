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

function crear_mazo(rangos, palos) {
    var mazo = [];
    var i = 0;
    while (i < palos.length) {
        var p = palos[i];
        var j = 0;
        while (j < rangos.length) {
            var r = rangos[j];
            mazo.push(p + r);
            j = j + 1;
        }
        i = i + 1;
    }
    return mazo;
}

function barajar(mazo, numeros) {
    var i = 0;
    while (i < 52) {
        var j = numeros[i] % 52;
        var aux = mazo[i];
        mazo[i] = mazo[j];
        mazo[j] = aux;
        i = i + 1;
    }
    return mazo;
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

var rangos = "A23456789TJQK";
var palos = "CDHS";
var mazo = crear_mazo(rangos, palos);

var numeros = [];
while (numeros.length < 52) {
    numeros.push(parseInt(siguiente_token()));
}

mazo = barajar(mazo, numeros);
output(unir_textos(mazo, " ") + "\n");
