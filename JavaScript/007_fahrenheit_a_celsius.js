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

var datos = separar(input());
var i = 1;
while (i < datos.length) {
    var fahrenheit = parseInt(datos[i]);
    var grados = fahrenheit - 32;
    grados = grados / 9;
    grados = grados * 5;
    var res = redondear(grados);
    output(String(res) + " \n");
    i = i + 1;
}
