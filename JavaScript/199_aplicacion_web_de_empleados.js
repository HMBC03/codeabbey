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

var partes = separar(input());
var nombre = partes[0];
var apellido = partes[1];

output("https://miles-wonderful-filtering-deny.trycloudflare.com/employees/" + nombre + apellido + "\n");
