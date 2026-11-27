function potencia_modular(a, b, m) {
    var resultado = BigInt(1);
    a = a % m;
    while (b > BigInt(0)) {
        if (b % BigInt(2) === BigInt(1)) {
            resultado = resultado * a % m;
        }
        a = a * a % m;
        b = b / BigInt(2);
    }
    return resultado;
}

function es_primo(n) {
    if (n < BigInt(2)) {
        return false;
    }
    var pequenos = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37];
    var i = 0;
    while (i < pequenos.length) {
        var p = BigInt(pequenos[i]);
        if (n % p === BigInt(0)) {
            return n === p;
        }
        i = i + 1;
    }

    var d = n - BigInt(1);
    var s = 0;
    while (d % BigInt(2) === BigInt(0)) {
        d = d / BigInt(2);
        s = s + 1;
    }

    i = 0;
    while (i < pequenos.length) {
        var a = BigInt(pequenos[i]);
        var x = potencia_modular(a, d, n);
        if (x !== BigInt(1) && x !== n - BigInt(1)) {
            var compuesto = true;
            var r = 1;
            while (r < s) {
                x = x * x % n;
                if (x === n - BigInt(1)) {
                    compuesto = false;
                    break;
                }
                r = r + 1;
            }
            if (compuesto) {
                return false;
            }
        }
        i = i + 1;
    }
    return true;
}

function invertir_decimal(n) {
    var texto = String(n);
    var volteado = "";
    var i = texto.length - 1;
    while (i >= 0) {
        volteado = volteado + texto.charAt(i);
        i = i - 1;
    }
    return BigInt(volteado);
}

function es_emirp(n) {
    if (!es_primo(n)) {
        return false;
    }
    return es_primo(invertir_decimal(n));
}

var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var x = BigInt(input().trim());

    if (x < BigInt(2)) {
        x = BigInt(2);
    }

    while (!es_emirp(x)) {
        x = x + BigInt(1);
    }

    respuestas.push(String(x));
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
