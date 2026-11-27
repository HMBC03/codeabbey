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

function potencia_modular(a, b, m) {
    var resultado = BigInt(1);
    a = a % m;
    if (a < BigInt(0)) {
        a = a + m;
    }
    while (b > BigInt(0)) {
        if (b % BigInt(2) === BigInt(1)) {
            resultado = resultado * a % m;
        }
        a = a * a % m;
        b = b / BigInt(2);
    }
    return resultado;
}

var n = parseInt(siguiente_token());
var respuestas = [];
var i = 0;
while (i < n) {
    var a = BigInt(siguiente_token());
    var b = BigInt(siguiente_token());
    var m = BigInt(siguiente_token());
    var valor = potencia_modular(a, b, m);
    respuestas.push(String(valor));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < respuestas.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + respuestas[i];
    i = i + 1;
}
output(salida + "\n");
