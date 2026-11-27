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

function calcular_promedio(lista) {
    var total = 0.0;
    var i = 0;
    while (i < lista.length) {
        total = total + lista[i];
        i = i + 1;
    }
    return total / lista.length;
}

function calcular_desviacion(lista, promedio) {
    var suma = 0.0;
    var i = 0;
    while (i < lista.length) {
        var diferencia = lista[i] - promedio;
        suma = suma + diferencia * diferencia;
        i = i + 1;
    }
    var varianza = suma / lista.length;
    return Math.sqrt(varianza);
}

var n = parseInt(siguiente_token());
var resultado = [];
var i = 0;
while (i < n) {
    var nombre = siguiente_token();
    var precios = [];
    var j = 0;
    while (j < 14) {
        precios.push(parseFloat(siguiente_token()));
        j = j + 1;
    }

    var promedio = calcular_promedio(precios);
    var desviacion = calcular_desviacion(precios, promedio);

    if (desviacion >= 0.04 * promedio) {
        resultado.push(nombre);
    }
    i = i + 1;
}

output(unir_textos(resultado, " ") + "\n");
