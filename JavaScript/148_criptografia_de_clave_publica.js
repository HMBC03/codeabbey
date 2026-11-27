function potencia_modular(a, b, m) {
    var resultado = 1;
    a = a % m;
    while (b > 0) {
        if (b % 2 === 1) {
            resultado = resultado * a % m;
        }
        a = a * a % m;
        b = Math.floor(b / 2);
    }
    return resultado;
}

function inverso_modular(a, m) {
    var viejo_r = a;
    var r = m;
    var viejo_s = 1;
    var s = 0;

    while (r !== 0) {
        var cociente = Math.floor(viejo_r / r);
        var temporal = viejo_r - cociente * r;
        viejo_r = r;
        r = temporal;
        temporal = viejo_s - cociente * s;
        viejo_s = s;
        s = temporal;
    }

    viejo_s = viejo_s % m;
    if (viejo_s < 0) {
        viejo_s = viejo_s + m;
    }
    return viejo_s;
}

function decodificar(valor) {
    var letras = "abcdefghijklmnopqrstuvwxyz";
    var a = Math.floor(valor / 29791);
    var resto = valor % 29791;
    var b = Math.floor(resto / 961);
    resto = resto % 961;
    var c = Math.floor(resto / 31);
    var d = resto % 31;
    return letras.charAt(a) + letras.charAt(b) + letras.charAt(c) + letras.charAt(d);
}

var cantidad = parseInt(input().trim());
var publicos = input().trim().split(/\s+/);
var n = parseInt(publicos[0]);
var p = parseInt(publicos[1]);
var pe = parseInt(publicos[2]);

var e = 1;
var actual = p % n;
while (actual !== pe) {
    actual = actual * p % n;
    e = e + 1;
}

var respuestas = [];
var i = 0;
while (i < cantidad) {
    var datos = input().trim().split(/\s+/);
    var pk = parseInt(datos[0]);
    var cifrado = parseInt(datos[1]);

    var elevado = potencia_modular(pk, e, n);
    var inverso = inverso_modular(elevado, n);
    var mensaje = cifrado * inverso % n;
    respuestas.push(decodificar(mensaje));

    i = i + 1;
}

output(respuestas.join(" ") + "\n");
