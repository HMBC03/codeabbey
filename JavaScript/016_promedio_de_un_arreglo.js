function separar(linea) {
    linea = linea.replace(/\r/g, "");
    var partes = linea.split(" ");
    var res = [];
    var i = 0;
    while (i < partes.length) {
        if (partes[i] !== "") {
            res.push(partes[i]);
        }
        i = i + 1;
    }
    return res;
}

function redondear(x) {
    var piso = Math.floor(x);
    var decimal = x - piso;
    if (decimal > 0.5) {
        return piso + 1;
    }
    if (decimal < 0.5) {
        return piso;
    }
    var resto = piso % 2;
    if (resto === 0) {
        return piso;
    }
    return piso + 1;
}

var casos = parseInt(input());
var i = 0;
while (i < casos) {
    var datos = separar(input());
    var total = 0;
    var j = 0;
    while (j < datos.length) {
        total = total + parseInt(datos[j]);
        j = j + 1;
    }
    var media = redondear(total / (datos.length - 1));
    output(String(media) + "  \n");
    i = i + 1;
}
