var linea = input().trim();
var partes = linea.split(/\s+/);
var k = parseInt(partes[0]);
var numeros = [];
var i = 2;
while (i < partes.length) {
    numeros.push(parseInt(partes[i]));
    i = i + 1;
}

var conteo = [];
i = 0;
while (i <= 9) {
    conteo.push(0);
    i = i + 1;
}
i = 0;
while (i < numeros.length) {
    conteo[numeros[i]] = conteo[numeros[i]] + 1;
    i = i + 1;
}

var resultados = [];
var actual = [];

function generar(digito, faltan) {
    if (faltan === 0) {
        resultados.push(actual.join(""));
        return;
    }

    if (digito > 9) {
        return;
    }

    var maximo = conteo[digito];
    if (maximo > faltan) {
        maximo = faltan;
    }

    var tomo = maximo;
    while (tomo >= 0) {
        var j = 0;
        while (j < tomo) {
            actual.push(digito);
            j = j + 1;
        }
        generar(digito + 1, faltan - tomo);
        j = 0;
        while (j < tomo) {
            actual.pop();
            j = j + 1;
        }
        tomo = tomo - 1;
    }
}

generar(0, k);
output(resultados.join(" ") + "\n");
