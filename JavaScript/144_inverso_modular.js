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

function euclides_extendido(a, b) {
    var x0 = BigInt(1);
    var x1 = BigInt(0);
    var y0 = BigInt(0);
    var y1 = BigInt(1);
    while (b !== BigInt(0)) {
        var q = a / b;
        var r = a % b;
        a = b;
        b = r;
        var nuevo_x = x0 - q * x1;
        x0 = x1;
        x1 = nuevo_x;
        var nuevo_y = y0 - q * y1;
        y0 = y1;
        y1 = nuevo_y;
    }
    return [a, x0, y0];
}

var casos = parseInt(siguiente_token());
var resultados = [];
var i = 0;
while (i < casos) {
    var m = BigInt(siguiente_token());
    var a = BigInt(siguiente_token());
    var b = BigInt(siguiente_token());
    var resultado = euclides_extendido(a, m);
    var g = resultado[0];
    var a_inv = resultado[1];
    if (g !== BigInt(1)) {
        resultados.push("-1");
    } else {
        var x = (-b * a_inv) % m;
        if (x < BigInt(0)) {
            x = x + m;
        }
        resultados.push(String(x));
    }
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
