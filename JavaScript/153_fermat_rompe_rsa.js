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

function inverso_modular(a, m) {
    var viejo_r = a;
    var r = m;
    var viejo_s = BigInt(1);
    var s = BigInt(0);

    while (r !== BigInt(0)) {
        var cociente = viejo_r / r;
        var temporal = viejo_r - cociente * r;
        viejo_r = r;
        r = temporal;
        temporal = viejo_s - cociente * s;
        viejo_s = s;
        s = temporal;
    }

    viejo_s = viejo_s % m;
    if (viejo_s < BigInt(0)) {
        viejo_s = viejo_s + m;
    }
    return viejo_s;
}

function raiz_entera(n) {
    if (n < BigInt(2)) {
        return n;
    }
    var bits = n.toString(2).length;
    var x = BigInt(1) << BigInt(Math.ceil(bits / 2));
    while (true) {
        var y = (x + n / x) / BigInt(2);
        if (y >= x) {
            return x;
        }
        x = y;
    }
}

function es_cuadrado(n) {
    var r = raiz_entera(n);
    return r * r === n;
}

function decodificar(valor) {
    var texto = String(valor);
    var corte = -1;
    var i = 0;
    while (i + 1 < texto.length) {
        if (texto.charAt(i) === "0" && texto.charAt(i + 1) === "0") {
            corte = i;
            break;
        }
        i = i + 2;
    }

    if (corte < 0) {
        corte = texto.length;
    }

    var respuesta = "";
    i = 0;
    while (i < corte) {
        var codigo = parseInt(texto.substr(i, 2));
        respuesta = respuesta + String.fromCharCode(codigo);
        i = i + 2;
    }
    return respuesta;
}

var n = BigInt(input().trim());
var cifrado = BigInt(input().trim());

var a = raiz_entera(n);
if (a * a < n) {
    a = a + BigInt(1);
}

var b2 = a * a - n;
while (!es_cuadrado(b2)) {
    a = a + BigInt(1);
    b2 = a * a - n;
}

var b = raiz_entera(b2);
var p = a - b;
var q = a + b;

var phi = (p - BigInt(1)) * (q - BigInt(1));
var e = BigInt(65537);
var d = inverso_modular(e, phi);
var mensaje = potencia_modular(cifrado, d, n);

output(decodificar(mensaje) + "\n");
