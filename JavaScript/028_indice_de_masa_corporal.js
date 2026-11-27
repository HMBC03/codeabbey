var buffer = [];
var indice = 0;

function siguiente_token() {
    if (indice >= buffer.length) {
        var linea = input();
        buffer = linea.trim().split(/\s+/);
        indice = 0;
    }
    var token = buffer[indice];
    indice = indice + 1;
    return token;
}

function clasificar_imc(peso, altura) {
    var imc = peso / Math.pow(altura, 2);
    var res = null;

    if (imc < 18.5) {
        res = "under ";
    } else if (imc >= 18.5 && imc < 25.0) {
        res = "normal ";
    } else if (imc >= 25.0 && imc < 30.0) {
        res = "over ";
    } else if (imc > 30.0) {
        res = "obese ";
    }

    return res;
}

var n = parseInt(siguiente_token());

var i = 0;
while (i < n) {
    var peso = parseFloat(siguiente_token());
    var altura = parseFloat(siguiente_token());

    var res = clasificar_imc(peso, altura);
    if (res != null) {
        output(res + "\n");
    }

    i = i + 1;
}
