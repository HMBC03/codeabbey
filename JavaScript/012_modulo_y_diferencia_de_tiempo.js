var linea_actual = "";
var partes = [];
var pos = 0;

function leer_token() {
    while (pos >= partes.length) {
        linea_actual = input();
        linea_actual = linea_actual.replace(/\r/g, "");
        var temporales = linea_actual.split(" ");
        partes = [];
        var i = 0;
        while (i < temporales.length) {
            if (temporales[i] !== "") {
                partes.push(temporales[i]);
            }
            i = i + 1;
        }
        pos = 0;
    }
    var valor = partes[pos];
    pos = pos + 1;
    return valor;
}

var casos = parseInt(leer_token());
var i = 0;
while (i < casos) {
    var d1 = parseInt(leer_token());
    var h1 = parseInt(leer_token());
    var m1 = parseInt(leer_token());
    var s1 = parseInt(leer_token());
    var d2 = parseInt(leer_token());
    var h2 = parseInt(leer_token());
    var m2 = parseInt(leer_token());
    var s2 = parseInt(leer_token());
    var t1 = ((d1 * 24 + h1) * 60 + m1) * 60 + s1;
    var t2 = ((d2 * 24 + h2) * 60 + m2) * 60 + s2;
    var duracion = t2 - t1;
    var d = Math.floor(duracion / 86400);
    var resto = duracion - d * 86400;
    var h = Math.floor(resto / 3600);
    resto = resto - h * 3600;
    var m = Math.floor(resto / 60);
    var s = resto - m * 60;
    var res = "(" + String(d) + " " + String(h) + " " + String(m) + " " + String(s) + ") \n";
    output(res);
    i = i + 1;
}
