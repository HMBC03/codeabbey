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

function resolver_cuadratica(a, b, c) {
    var d = b * b - 4 * a * c;
    var res = "";
    if (d >= 0) {
        var s = Math.round(Math.sqrt(d));
        var x1 = Math.floor((-b + s) / (2 * a));
        var x2 = Math.floor((-b - s) / (2 * a));
        if (x1 < x2) {
            var aux = x1;
            x1 = x2;
            x2 = aux;
        }
        res = String(x1) + " " + String(x2);
    } else {
        var s2 = Math.round(Math.sqrt(-d));
        var re = Math.floor(-b / (2 * a));
        var im = Math.floor(s2 / (2 * a));
        if (im < 0) {
            im = -im;
        }
        res = String(re) + "+" + String(im) + "i " + String(re) + "-" + String(im) + "i";
    }
    return res;
}

var n = parseInt(siguiente_token());
var resultado = [];
var i = 0;
while (i < n) {
    var a = parseInt(siguiente_token());
    var b = parseInt(siguiente_token());
    var c = parseInt(siguiente_token());
    var res = resolver_cuadratica(a, b, c);
    resultado.push(res);
    i = i + 1;
}

output(unir_textos(resultado, "; ") + "\n");
