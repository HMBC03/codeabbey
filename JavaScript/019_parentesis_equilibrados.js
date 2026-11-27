var n = parseInt(input());
var res = "";
var i = 0;
while (i < n) {
    var cadena = input();
    if (cadena === undefined || cadena === null) {
        cadena = "";
    }
    var pila = [];
    var tope = 0;
    var correcto = true;
    var j = 0;
    while (j < cadena.length) {
        var c = cadena[j];
        if (c === "(" || c === "[" || c === "{" || c === "<") {
            pila.push(c);
            tope = tope + 1;
        } else if (c === ")" || c === "]" || c === "}" || c === ">") {
            if (tope === 0) {
                correcto = false;
                break;
            }
            var abierto = pila[tope - 1];
            if (c === ")" && abierto !== "(") {
                correcto = false;
                break;
            }
            if (c === "]" && abierto !== "[") {
                correcto = false;
                break;
            }
            if (c === "}" && abierto !== "{") {
                correcto = false;
                break;
            }
            if (c === ">" && abierto !== "<") {
                correcto = false;
                break;
            }
            tope = tope - 1;
        }
        j = j + 1;
    }
    if (tope > 0) {
        correcto = false;
    }
    if (i > 0) {
        res = res + " ";
    }
    if (correcto) {
        res = res + "1";
    } else {
        res = res + "0";
    }
    i = i + 1;
}
output(res + "\n");
