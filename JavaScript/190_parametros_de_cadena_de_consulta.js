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
var a = partes[0];
var b = partes[1];
var c = partes[2];

output("https://miles-wonderful-filtering-deny.trycloudflare.com/horoscope/" + a + "-" + b + "-" + c + "/\n");
