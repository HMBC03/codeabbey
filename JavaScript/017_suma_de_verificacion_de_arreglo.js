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

var n = parseInt(input());
var datos = separar(input());
var resultado = 0;
var i = 0;
while (i < datos.length) {
    var x = parseInt(datos[i]);
    resultado = resultado + x;
    resultado = resultado * 113;
    resultado = resultado % 10000007;
    i = i + 1;
}
output(String(resultado) + "\n");
