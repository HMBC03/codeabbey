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

function gcd(a, b) {
    var x = a;
    var y = b;
    while (y != 0) {
        var aux = y;
        y = x % y;
        x = aux;
    }
    return x;
}

function multiplicar_textos(a, b) {
    var texto_a = String(a);
    var texto_b = String(b);
    var largo = texto_a.length + texto_b.length;
    var digitos = [];
    var i = 0;
    while (i < largo) {
        digitos.push(0);
        i = i + 1;
    }

    i = texto_a.length - 1;
    while (i >= 0) {
        var acarreo = 0;
        var j = texto_b.length - 1;
        while (j >= 0) {
            var suma = digitos[i + j + 1] + parseInt(texto_a.charAt(i)) * parseInt(texto_b.charAt(j)) + acarreo;
            digitos[i + j + 1] = suma % 10;
            acarreo = Math.floor(suma / 10);
            j = j - 1;
        }
        digitos[i] = digitos[i] + acarreo;
        i = i - 1;
    }

    var salida = "";
    i = 0;
    while (i < digitos.length) {
        if (!(salida == "" && digitos[i] == 0)) {
            salida = salida + String(digitos[i]);
        }
        i = i + 1;
    }
    if (salida == "") {
        salida = "0";
    }
    return salida;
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
var resultados = [];

var i = 0;
while (i < n) {
    var a = parseInt(siguiente_token());
    var b = parseInt(siguiente_token());

    var g = gcd(a, b);
    var l = multiplicar_textos(a / g, b);
    resultados.push("(" + String(g) + " " + l + ")");
    i = i + 1;
}

output(unir_textos(resultados, " ") + "\n");
