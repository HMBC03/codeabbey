function mcd(a, b) {
    while (b !== 0) {
        var t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function phi(x) {
    var resultado = x;
    var p = 2;
    var valor = x;
    while (p * p <= valor) {
        if (valor % p === 0) {
            while (valor % p === 0) {
                valor = valor / p;
            }
            resultado = resultado - resultado / p;
        }
        p = p + 1;
    }
    if (valor > 1) {
        resultado = resultado - resultado / valor;
    }
    return resultado;
}

function potencia(base, exponente) {
    var r = BigInt(1);
    var a = BigInt(base);
    var e = exponente;
    while (e > 0) {
        if (e % 2 === 1) {
            r = r * a;
        }
        a = a * a;
        e = Math.floor(e / 2);
    }
    return r;
}

var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var partes = input().trim().split(/\s+/);
    var b = parseInt(partes[0]);
    var n = parseInt(partes[1]);

    var suma = BigInt(0);
    var d = 1;
    while (d <= n) {
        if (n % d === 0) {
            suma = suma + BigInt(phi(d)) * potencia(b, n / d);
        }
        d = d + 1;
    }

    respuestas.push(String(suma / BigInt(n)));
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
