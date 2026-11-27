function es_digitos(cadena) {
    if (cadena.length == 0) {
        return false;
    }
    var i = 0;
    while (i < cadena.length) {
        var c = cadena[i];
        if (c < "0" || c > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

function euclides_extendido(x, y) {
    var s_prev = 1;
    var s_cur = 0;
    var t_prev = 0;
    var t_cur = 1;

    while (y != 0) {
        var q = Math.floor(x / y);
        var r = x - q * y;
        var s_next = s_prev - q * s_cur;
        var t_next = t_prev - q * t_cur;
        x = y;
        y = r;
        s_prev = s_cur;
        s_cur = s_next;
        t_prev = t_cur;
        t_cur = t_next;
    }

    return [x, s_prev, t_prev];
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

function leer_partes() {
    var linea = input().trim();
    if (linea.length == 0) {
        return [];
    }
    return linea.split(/\s+/);
}

var linea = leer_partes();
while (linea.length == 0 || es_digitos(linea[0]) == false) {
    linea = leer_partes();
}
var cantidad = parseInt(linea[0]);
var numeros = [];
var j = 1;
while (j < linea.length) {
    numeros.push(parseInt(linea[j]));
    j = j + 1;
}
while (numeros.length < 2 * cantidad) {
    var extra = leer_partes();
    j = 0;
    while (j < extra.length) {
        numeros.push(parseInt(extra[j]));
        j = j + 1;
    }
}

var resultado = [];
var i = 0;
while (i < cantidad) {
    var x = numeros[2 * i];
    var y = numeros[2 * i + 1];
    var valores = euclides_extendido(x, y);
    var texto = String(valores[0]) + " " + String(valores[1]) + " " + String(valores[2]);
    resultado.push(texto);
    i = i + 1;
}
mostrar(resultado);
