var codigos = {
    ' ': '11', 'e': '101', 't': '1001', 'o': '10001', 'n': '10000',
    'a': '011', 's': '0101', 'i': '01001', 'r': '01000', 'h': '0011',
    'd': '00101', 'l': '001001', '!': '001000', 'u': '00011',
    'c': '000101', 'f': '000100', 'm': '000011', 'p': '0000101',
    'g': '0000100', 'w': '0000011', 'b': '0000010', 'y': '0000001',
    'v': '00000001', 'j': '000000001', 'k': '0000000001',
    'x': '00000000001', 'q': '000000000001', 'z': '000000000000'
};

function codificar(texto) {
    var bits = "";
    var i = 0;
    while (i < texto.length) {
        bits = bits + codigos[texto[i]];
        i = i + 1;
    }

    var resto = bits.length % 8;
    if (resto != 0) {
        var faltan = 8 - resto;
        i = 0;
        while (i < faltan) {
            bits = bits + "0";
            i = i + 1;
        }
    }

    var digitos = "0123456789ABCDEF";
    var resultado = [];
    i = 0;
    while (i < bits.length) {
        var bloque = bits.slice(i, i + 8);
        var valor = parseInt(bloque, 2);
        var primero = Math.floor(valor / 16);
        var segundo = valor % 16;
        var hexa = digitos[primero] + digitos[segundo];
        resultado.push(hexa);
        i = i + 8;
    }
    return resultado;
}

function mostrar(resultado) {
    var salida = "";
    var i = 0;
    while (i < resultado.length) {
        if (i > 0) {
            salida = salida + " ";
        }
        salida = salida + resultado[i];
        i = i + 1;
    }
    output(salida + "\n");
}

var texto = input();
if (texto.length > 0) {
    if (texto.charAt(texto.length - 1) == "\r") {
        texto = texto.slice(0, texto.length - 1);
    }
}
var resultado = codificar(texto);
mostrar(resultado);
