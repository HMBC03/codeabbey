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

var filas = parseInt(input());
var i = 0;
while (i < filas) {
    var datos = separar(input());
    var menor = parseInt(datos[0]);
    var j = 0;
    while (j < datos.length) {
        var x = parseInt(datos[j]);
        if (x < menor) {
            menor = x;
        }
        j = j + 1;
    }
    output(String(menor) + " \n");
    i = i + 1;
}
