function leer_linea() {
    var linea = input();
    if (linea === undefined || linea === null) {
        return "";
    }
    if (linea.length > 0 && linea.charAt(linea.length - 1) === "\r") {
        linea = linea.substring(0, linea.length - 1);
    }
    return linea;
}

function partir(cadena) {
    var bruto = cadena.trim().split(/\s+/);
    var res = [];
    var i = 0;
    while (i < bruto.length) {
        if (bruto[i] !== "") {
            res.push(bruto[i]);
        }
        i = i + 1;
    }
    return res;
}

function tiene(objeto, clave) {
    return Object.prototype.hasOwnProperty.call(objeto, clave);
}

function fib(n, m) {
    if (n === 0n) {
        return [0n, 1n % m];
    }
    var bits = [];
    var aux = n;
    while (aux > 0n) {
        bits.push(Number(aux % 2n));
        aux = aux / 2n;
    }
    var a = 0n;
    var b = 1n % m;
    var i = bits.length - 1;
    while (i >= 0) {
        var bit = bits[i];
        var dos_b = 2n * b;
        var diferencia = dos_b - a;
        var mod_diferencia = diferencia % m;
        if (mod_diferencia < 0n) {
            mod_diferencia = mod_diferencia + m;
        }
        var c = (a * mod_diferencia) % m;
        var d = (a * a + b * b) % m;
        if (bit === 0) {
            a = c;
            b = d;
        } else {
            a = d;
            b = (c + d) % m;
        }
        i = i - 1;
    }
    return [a, b];
}

function factorizar(n) {
    var factores = {};
    var d = 2;
    while (d * d <= n) {
        while (n % d === 0) {
            if (tiene(factores, d)) {
                factores[d] = factores[d] + 1;
            } else {
                factores[d] = 1;
            }
            n = Math.floor(n / d);
        }
        if (d === 2) {
            d = 3;
        } else {
            d = d + 2;
        }
    }
    if (n > 1) {
        if (tiene(factores, n)) {
            factores[n] = factores[n] + 1;
        } else {
            factores[n] = 1;
        }
    }
    return factores;
}

function rango_primo(p) {
    if (p === 2) {
        return 3;
    }
    if (p === 5) {
        return 5;
    }
    var n;
    if (p % 5 === 1 || p % 5 === 4) {
        n = p - 1;
    } else {
        n = p + 1;
    }
    var factores = factorizar(n);
    for (var clave in factores) {
        var q = parseInt(clave);
        var seguir = true;
        while (seguir === true) {
            if (n % q !== 0) {
                seguir = false;
            } else {
                var mitad = Math.floor(n / q);
                var par = fib(BigInt(mitad), BigInt(p));
                if (par[0] !== 0n) {
                    seguir = false;
                } else {
                    n = mitad;
                }
            }
        }
    }
    return n;
}

function rango_potencia(p, e) {
    var n = rango_primo(p);
    var m = 1;
    var k = 0;
    while (k < e) {
        m = m * p;
        k = k + 1;
    }
    while (fib(BigInt(n), BigInt(m))[0] !== 0n) {
        n = n * p;
    }
    return n;
}

function mcd(a, b) {
    while (b !== 0n) {
        var aux = a % b;
        a = b;
        b = aux;
    }
    return a;
}

function rango(m) {
    var resultado = 1n;
    var factores = factorizar(m);
    for (var clave in factores) {
        var p = parseInt(clave);
        var e = factores[clave];
        var r = rango_potencia(p, e);
        var rb = BigInt(r);
        var g = mcd(resultado, rb);
        resultado = resultado * (rb / g);
    }
    return resultado;
}

var cantidad = parseInt(leer_linea().trim());
var datos = partir(leer_linea());
var divisores = [];
var i = 0;
while (i < datos.length) {
    divisores.push(parseInt(datos[i]));
    i = i + 1;
}

var resultados = [];
i = 0;
while (i < cantidad && i < divisores.length) {
    resultados.push(String(rango(divisores[i])));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultados.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultados[i];
    i = i + 1;
}
output(salida + "\n");
