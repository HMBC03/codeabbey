var casos = parseInt(input());
var i = 0;
while (i < casos) {
    var cadena = input();
    if (cadena === undefined || cadena === null) {
        cadena = "";
    }
    var total = 0;
    var j = 0;
    while (j < cadena.length) {
        var c = cadena[j];
        if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u" || c === "y") {
            total = total + 1;
        }
        j = j + 1;
    }
    output(String(total) + "\n");
    output(" \n");
    i = i + 1;
}
