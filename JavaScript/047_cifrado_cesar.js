function cifrar(texto, k) {
    var nuevo = "";
    var i = 0;
    while (i < texto.length) {
        var c = texto[i];
        if (c >= "A" && c <= "Z") {
            var valor = c.charCodeAt(0) - "A".charCodeAt(0);
            valor = valor - k;
            valor = valor % 26;
            if (valor < 0) {
                valor = valor + 26;
            }
            valor = valor + "A".charCodeAt(0);
            nuevo = nuevo + String.fromCharCode(valor);
        } else {
            nuevo = nuevo + c;
        }
        i = i + 1;
    }
    return nuevo;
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

var linea = input().split(/\s+/);
var n = parseInt(linea[0]);
var k = parseInt(linea[1]);

var resultado = [];
var i = 0;
while (i < n) {
    var actual = input();
    if (actual.charAt(actual.length - 1) === "\r") {
        actual = actual.substring(0, actual.length - 1);
    }
    var nuevo = cifrar(actual, k);
    resultado.push(nuevo);
    i = i + 1;
}

output(unir_textos(resultado, " ") + "\n");
