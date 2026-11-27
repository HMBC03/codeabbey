var casos = parseInt(input());

function limpiar_frase(frase) {
    var limpia = "";
    var i = 0;
    while (i < frase.length) {
        var letra = frase[i];
        var mayuscula = letra.toUpperCase();
        var minuscula = letra.toLowerCase();
        if (mayuscula != minuscula) {
            limpia = limpia + letra;
        }
        i = i + 1;
    }

    var alreves = "";
    i = limpia.length - 1;
    while (i >= 0) {
        alreves = alreves + limpia[i];
        i = i - 1;
    }

    var datos = [];
    datos.push(limpia);
    datos.push(alreves);
    return datos;
}

var i = 0;
while (i < casos) {
    var frase = input().toLowerCase();
    var datos = limpiar_frase(frase);
    var respuesta = "Y";
    if (datos[0] != datos[1]) {
        respuesta = "N";
    }
    output(respuesta + "  " + "\n");
    i = i + 1;
}
