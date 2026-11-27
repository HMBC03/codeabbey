var linea = input().trim().split(/\s+/);
var secreto = linea[0];
var cantidad = linea[1];
var intentos = input().trim().split(/\s+/);

var pistas = "";
var i = 0;
while (i < intentos.length) {
    var intento = intentos[i];

    var exactos = 0;
    var j = 0;
    while (j < intento.length) {
        if (j < secreto.length && intento[j] == secreto[j]) {
            exactos = exactos + 1;
        }
        j = j + 1;
    }

    var en_comun = 0;
    j = 0;
    while (j < intento.length) {
        var d = intento[j];
        if (secreto.indexOf(d) != -1) {
            en_comun = en_comun + 1;
        }
        j = j + 1;
    }

    var vacas = en_comun - exactos;
    if (i > 0) {
        pistas = pistas + " ";
    }
    pistas = pistas + exactos + "-" + vacas;
    i = i + 1;
}

output(pistas + "\n");
