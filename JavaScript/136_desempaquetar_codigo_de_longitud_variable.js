var alfabeto = "0123456789ABCDEFGHIJKLMNOPQRSTUV";

var codigos = {
    ' ': '11', 'e': '101', 't': '1001', 'o': '10001', 'n': '10000',
    'a': '011', 's': '0101', 'i': '01001', 'r': '01000', 'h': '0011',
    'd': '00101', 'l': '001001', '!': '001000', 'u': '00011',
    'c': '000101', 'f': '000100', 'm': '000011', 'p': '0000101',
    'g': '0000100', 'w': '0000011', 'b': '0000010', 'y': '0000001',
    'v': '00000001', 'j': '000000001', 'k': '0000000001',
    'x': '00000000001', 'q': '000000000001', 'z': '000000000000'
};

var inverso = {};
for (var letra in codigos) {
    if (Object.prototype.hasOwnProperty.call(codigos, letra)) {
        inverso[codigos[letra]] = letra;
    }
}

function leer_linea() {
    while (true) {
        var linea = input().trim();
        var vale = true;
        if (linea.length == 0) {
            vale = false;
        }
        var i = 0;
        while (i < linea.length) {
            if (alfabeto.indexOf(linea.charAt(i)) < 0) {
                vale = false;
            }
            i = i + 1;
        }
        if (vale) {
            return linea;
        }
    }
}

function a_bits(linea) {
    var bits = "";
    var i = 0;
    while (i < linea.length) {
        var valor = alfabeto.indexOf(linea.charAt(i));
        var k = 16;
        while (k >= 1) {
            if (valor >= k) {
                bits = bits + "1";
                valor = valor - k;
            } else {
                bits = bits + "0";
            }
            k = k / 2;
        }
        i = i + 1;
    }
    return bits;
}

function decodificar(bits) {
    var resultado = [];
    var acumulado = "";
    var i = 0;
    while (i < bits.length) {
        acumulado = acumulado + bits[i];
        if (Object.prototype.hasOwnProperty.call(inverso, acumulado)) {
            resultado.push(inverso[acumulado]);
            acumulado = "";
        }
        i = i + 1;
    }

    var salida = "";
    i = 0;
    while (i < resultado.length) {
        salida = salida + resultado[i];
        i = i + 1;
    }
    return salida;
}

var linea = leer_linea();
var bits = a_bits(linea);
output(decodificar(bits) + "\n");
