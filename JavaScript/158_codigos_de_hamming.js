function es_potencia_de_dos(x) {
    return x > 0 && (x & (x - 1)) === 0;
}

function codificar(texto) {
    var datos = [];
    var i = 0;
    while (i < texto.length) {
        datos.push(parseInt(texto.charAt(i)));
        i = i + 1;
    }

    var total = datos.length;
    var paridad = 0;
    while ((1 << paridad) <= total + paridad) {
        paridad = paridad + 1;
    }
    total = datos.length + paridad;

    var bits = [];
    i = 0;
    while (i <= total) {
        bits.push(0);
        i = i + 1;
    }

    var d = 0;
    var pos = 1;
    while (pos <= total) {
        if (!es_potencia_de_dos(pos)) {
            bits[pos] = datos[d];
            d = d + 1;
        }
        pos = pos + 1;
    }

    var p = 1;
    while (p <= total) {
        var xor = 0;
        pos = 1;
        while (pos <= total) {
            if ((pos & p) !== 0) {
                xor = xor ^ bits[pos];
            }
            pos = pos + 1;
        }
        bits[p] = xor;
        p = p * 2;
    }

    var resultado = "";
    pos = 1;
    while (pos <= total) {
        resultado = resultado + bits[pos];
        pos = pos + 1;
    }
    return resultado;
}

function decodificar(texto) {
    var bits = [];
    bits.push(0);
    var i = 0;
    while (i < texto.length) {
        bits.push(parseInt(texto.charAt(i)));
        i = i + 1;
    }

    var sindrome = 0;
    var pos = 1;
    while (pos < bits.length) {
        if (bits[pos] === 1) {
            sindrome = sindrome ^ pos;
        }
        pos = pos + 1;
    }

    if (sindrome > 0 && sindrome < bits.length) {
        bits[sindrome] = 1 - bits[sindrome];
    }

    var resultado = "";
    pos = 1;
    while (pos < bits.length) {
        if (!es_potencia_de_dos(pos)) {
            resultado = resultado + bits[pos];
        }
        pos = pos + 1;
    }
    return resultado;
}

var n1 = parseInt(input().trim());
var resultados = [];
var i = 0;
while (i < n1) {
    resultados.push(codificar(input().trim()));
    i = i + 1;
}

var n2 = parseInt(input().trim());
i = 0;
while (i < n2) {
    resultados.push(decodificar(input().trim()));
    i = i + 1;
}

output(resultados.join(" ") + "\n");
