var casos = parseInt(input().trim());
var valores = input().trim().split(/\s+/);

var respuestas = [];
var c = 0;
while (c < casos) {
    var x = parseInt(valores[c]);
    var cantidad = 0;

    while (x > 0) {
        var resto = x % 3;
        if (resto === 1) {
            cantidad = cantidad + 1;
            x = (x - 1) / 3;
        } else if (resto === 2) {
            cantidad = cantidad + 1;
            x = (x + 1) / 3;
        } else {
            x = x / 3;
        }
    }

    respuestas.push(cantidad);
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
