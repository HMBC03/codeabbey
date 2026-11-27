function separar(linea) {
    var temporales = linea.split(" ");
    var partes = [];
    var i = 0;
    while (i < temporales.length) {
        if (temporales[i] != "") {
            partes.push(temporales[i]);
        }
        i = i + 1;
    }
    return partes;
}

function redondear(valor) {
    var piso = Math.floor(valor);
    var resto = valor - piso;
    if (resto > 0.5) {
        return piso + 1;
    }
    if (resto < 0.5) {
        return piso;
    }
    if (piso % 2 == 0) {
        return piso;
    }
    return piso + 1;
}

var n = parseInt(input());

var resultado = [];
var i = 0;
while (i < n) {
    var partes = separar(input());
    var d = parseFloat(partes[0]);
    var a = parseFloat(partes[1]);
    var b = parseFloat(partes[2]);

    var ta = Math.tan(a * (Math.PI / 180.0));
    var tb = Math.tan(b * (Math.PI / 180.0));
    var h = d * ta * tb / (tb - ta);
    var valor = redondear(h);

    resultado.push(String(valor));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultado.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultado[i];
    i = i + 1;
}

output(salida + "\n");
