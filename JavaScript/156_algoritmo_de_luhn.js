var tokens = [];
var pos_tokens = 0;

function siguiente_token() {
    while (pos_tokens >= tokens.length) {
        var linea = input();
        if (linea === undefined || linea === null) {
            return "";
        }
        linea = linea.trim();
        if (linea === "") {
            tokens = [];
        } else {
            tokens = linea.split(/\s+/);
        }
        pos_tokens = 0;
    }
    var token = tokens[pos_tokens];
    pos_tokens = pos_tokens + 1;
    return token;
}

function luhn_valido(numero) {
    var total = 0;
    var i = 0;
    while (i < numero.length) {
        var posicion = numero.length - 1 - i;
        var d = parseInt(numero[posicion]);
        if (i % 2 === 1) {
            d = d * 2;
            if (d > 9) {
                d = d - 9;
            }
        }
        total = total + d;
        i = i + 1;
    }
    if (total % 10 === 0) {
        return true;
    } else {
        return false;
    }
}

function reemplazar_interrogaciones(texto, digito) {
    var nuevo = "";
    var i = 0;
    while (i < texto.length) {
        if (texto[i] === "?") {
            nuevo = nuevo + digito;
        } else {
            nuevo = nuevo + texto[i];
        }
        i = i + 1;
    }
    return nuevo;
}

function intercambiar(texto, posicion) {
    var lista = [];
    var i = 0;
    while (i < texto.length) {
        lista.push(texto[i]);
        i = i + 1;
    }
    var aux = lista[posicion];
    lista[posicion] = lista[posicion + 1];
    lista[posicion + 1] = aux;
    var nuevo = "";
    i = 0;
    while (i < lista.length) {
        nuevo = nuevo + lista[i];
        i = i + 1;
    }
    return nuevo;
}

var n = parseInt(siguiente_token());
var resultado = [];
var i = 0;
while (i < n) {
    var tarjeta = siguiente_token();
    if (tarjeta.indexOf("?") >= 0) {
        var d = 0;
        while (d <= 9) {
            var candidata = reemplazar_interrogaciones(tarjeta, String(d));
            if (luhn_valido(candidata)) {
                resultado.push(candidata);
                break;
            }
            d = d + 1;
        }
    } else {
        var j = 0;
        while (j < 15) {
            var candidata2 = intercambiar(tarjeta, j);
            if (luhn_valido(candidata2)) {
                resultado.push(candidata2);
                break;
            }
            j = j + 1;
        }
    }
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
