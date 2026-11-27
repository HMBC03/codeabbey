var texto = input();

var posiciones = [];
var i = 0;
while (i < texto.length) {
    posiciones.push(i);
    i = i + 1;
}

i = 0;
while (i < posiciones.length) {
    var mejor = i;
    var j = i + 1;
    while (j < posiciones.length) {
        var sufijo_j = texto.slice(posiciones[j]);
        var sufijo_mejor = texto.slice(posiciones[mejor]);
        if (sufijo_j < sufijo_mejor) {
            mejor = j;
        }
        j = j + 1;
    }

    var aux = posiciones[i];
    posiciones[i] = posiciones[mejor];
    posiciones[mejor] = aux;

    i = i + 1;
}

var salida = "";
i = 0;
while (i < posiciones.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + String(posiciones[i]);
    i = i + 1;
}

output(salida + "\n");
