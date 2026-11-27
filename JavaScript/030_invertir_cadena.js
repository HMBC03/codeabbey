function invertir(cadena) {
    var i = cadena.length;
    while (i > 0) {
        output(cadena.charAt(i - 1) + "\n");
        i = i - 1;
    }
}

var cadena = input();
if (cadena == null) {
    cadena = "";
}
if (cadena.length > 0 && cadena.charAt(cadena.length - 1) == "\r") {
    cadena = cadena.slice(0, cadena.length - 1);
}
invertir(cadena);
