var buffer = [];
var indice = 0;

function siguiente_token() {
    while (indice >= buffer.length) {
        var linea = input();
        if (linea == null) {
            return null;
        }
        buffer = linea.trim().split(/\s+/);
        indice = 0;
    }
    var token = buffer[indice];
    indice = indice + 1;
    return token;
}

var resultado = "";
var fin = false;

while (fin == false) {
    var token = siguiente_token();
    if (token == null) {
        fin = true;
    } else {
        var b = parseInt(token);

        var valor = b;
        var cont = 0;
        while (valor > 0) {
            if (valor % 2 == 1) {
                cont = cont + 1;
            }
            valor = Math.floor(valor / 2);
        }

        if (cont % 2 == 0) {
            var c = String.fromCharCode(b & 127);
            resultado = resultado + c;
            if (c == ".") {
                fin = true;
            }
        }
    }
}

output(resultado + "\n");
