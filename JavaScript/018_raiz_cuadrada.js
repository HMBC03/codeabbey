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

function formatear(valor) {
    var cadena = String(valor);
    if (cadena.indexOf(".") === -1 && cadena.indexOf("e") === -1 && cadena.indexOf("E") === -1) {
        cadena = cadena + ".0";
    }
    return cadena;
}

function heron(x, n) {
    var r = 1.0;
    var i = 0;
    while (i < n) {
        r = (r + x / r) / 2;
        i = i + 1;
    }
    output(formatear(r) + "  \n");
}

var casos = parseInt(input());
var i = 0;
while (i < casos) {
    var datos = separar(input());
    var x = parseFloat(datos[0]);
    var n = parseInt(datos[1]);
    heron(x, n);
    i = i + 1;
}
