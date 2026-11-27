var texto = "";
var linea = input();
while (linea !== undefined && linea !== null && linea !== "") {
    texto = texto + linea.replace(/\r/g, "");
    linea = input();
}

var conteo = [];
var i = 0;
while (i < 256) {
    conteo.push(0);
    i = i + 1;
}

i = 0;
while (i < texto.length) {
    conteo[texto.charCodeAt(i)] = conteo[texto.charCodeAt(i)] + 1;
    i = i + 1;
}

var pesos = [];
i = 0;
while (i < 256) {
    if (conteo[i] > 0) {
        pesos.push(conteo[i]);
    }
    i = i + 1;
}

var bits_comprimidos = 0;
if (pesos.length === 1) {
    bits_comprimidos = pesos[0];
} else {
    while (pesos.length > 1) {
        var menor1 = 0;
        var menor2 = 1;
        if (pesos[menor2] < pesos[menor1]) {
            var cambio = menor1;
            menor1 = menor2;
            menor2 = cambio;
        }

        i = 2;
        while (i < pesos.length) {
            if (pesos[i] < pesos[menor1]) {
                menor2 = menor1;
                menor1 = i;
            } else if (pesos[i] < pesos[menor2]) {
                menor2 = i;
            }
            i = i + 1;
        }

        var suma = pesos[menor1] + pesos[menor2];
        bits_comprimidos = bits_comprimidos + suma;

        if (menor1 > menor2) {
            var temporal = menor1;
            menor1 = menor2;
            menor2 = temporal;
        }
        pesos.splice(menor2, 1);
        pesos.splice(menor1, 1);
        pesos.push(suma);
    }
}

var original = texto.length * 8;
var razon = original / bits_comprimidos;
output(String(razon) + "\n");
