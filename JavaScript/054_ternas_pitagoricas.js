var pendientes = [];
var pos = 0;

function siguiente_token() {
    while (pos >= pendientes.length) {
        var linea = input();
        pendientes = linea.trim().split(/\s+/);
        pos = 0;
    }
    var token = pendientes[pos];
    pos = pos + 1;
    return token;
}

var t = parseInt(siguiente_token());
var resultado = "";
var i = 0;
while (i < t) {
    var s = parseInt(siguiente_token());
    var a = 1;
    var limite = Math.floor(s / 3);
    while (a <= limite) {
        var num = s * (s - 2 * a);
        var den = 2 * (s - a);
        if (num % den == 0) {
            var b = Math.floor(num / den);
            var c = s - a - b;
            if (resultado != "") {
                resultado = resultado + " ";
            }
            resultado = resultado + c * c;
            break;
        }
        a = a + 1;
    }
    i = i + 1;
}

output(resultado + "\n");
