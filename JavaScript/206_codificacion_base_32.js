var alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function convertir_a_bits(valor, cantidad) {
    var trozo = "";
    var i = 0;
    while (i < cantidad) {
        var resto = valor % 2;
        if (resto == 1) {
            trozo = "1" + trozo;
        } else {
            trozo = "0" + trozo;
        }
        valor = Math.floor(valor / 2);
        i = i + 1;
    }
    return trozo;
}

function leer_bits(trozo) {
    var valor = 0;
    var i = 0;
    while (i < trozo.length) {
        valor = valor * 2;
        if (trozo[i] == "1") {
            valor = valor + 1;
        }
        i = i + 1;
    }
    return valor;
}

function codificar(texto) {
    var relleno = 5 - texto.length % 5;
    var i = 0;
    while (i < relleno) {
        texto = texto + String(relleno);
        i = i + 1;
    }

    var bits = "";
    i = 0;
    while (i < texto.length) {
        bits = bits + convertir_a_bits(texto.charCodeAt(i), 8);
        i = i + 1;
    }

    var salida = "";
    i = 0;
    while (i < bits.length) {
        var trozo = bits.slice(i, i + 5);
        var valor = leer_bits(trozo);
        salida = salida + alfabeto[valor];
        i = i + 5;
    }

    return salida;
}

function decodificar(datos) {
    var bits = "";
    var i = 0;
    while (i < datos.length) {
        var valor = alfabeto.indexOf(datos[i]);
        bits = bits + convertir_a_bits(valor, 5);
        i = i + 1;
    }

    var texto = "";
    i = 0;
    while (i + 8 <= bits.length) {
        valor = leer_bits(bits.slice(i, i + 8));
        texto = texto + String.fromCharCode(valor);
        i = i + 8;
    }

    var relleno = parseInt(texto[texto.length - 1]);
    texto = texto.slice(0, texto.length - relleno);
    return texto;
}

var t = parseInt(input());

var resultado = [];
var i = 0;
while (i < t) {
    var linea = input();
    if (i % 2 == 0) {
        resultado.push(codificar(linea));
    } else {
        resultado.push(decodificar(linea.trim()));
    }
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultado.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultado[i];
    i = i + 1;
}

output(salida + "\n");
