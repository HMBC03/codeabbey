var n = parseInt(input());

var fib = [BigInt(1), BigInt(2)];
var i = 0;
while (i < 300) {
    fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    i = i + 1;
}

var total = [BigInt(0), BigInt(2)];
var k = 2;
while (k < fib.length) {
    total.push(fib[k] + total[k - 1] + total[k - 2]);
    k = k + 1;
}

var indice = {};
k = 0;
while (k < fib.length) {
    indice[String(fib[k])] = k;
    k = k + 1;
}

function formatear(valor) {
    var escalado = valor * 100.0;
    var piso = Math.floor(escalado);
    var resto = escalado - piso;
    var entero = piso;
    if (resto > 0.5) {
        entero = piso + 1;
    } else {
        if (resto < 0.5) {
            entero = piso;
        } else {
            if (piso % 2 != 0) {
                entero = piso + 1;
            }
        }
    }
    var parte_entera = Math.floor(entero / 100);
    var parte_decimal = entero % 100;
    var decimales = String(parte_decimal);
    if (decimales.length < 2) {
        decimales = "0" + decimales;
    }
    return String(parte_entera) + "." + decimales;
}

var resultado = [];
i = 0;
while (i < n) {
    var f = BigInt(input());
    var posicion = indice[String(f)];
    var valor = Number(total[posicion]) / Number(f);
    resultado.push(formatear(valor));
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
