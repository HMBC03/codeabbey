function insertar(raiz, valor) {
    var nuevo = [null, valor, null];
    if (raiz == null) {
        return nuevo;
    }
    var actual = raiz;
    while (true) {
        if (valor < actual[1]) {
            if (actual[0] == null) {
                actual[0] = nuevo;
                break;
            } else {
                actual = actual[0];
            }
        } else {
            if (actual[2] == null) {
                actual[2] = nuevo;
                break;
            } else {
                actual = actual[2];
            }
        }
    }
    return raiz;
}

function escribir(raiz) {
    var salida = "";
    var pila = [];
    pila.push([0, raiz]);
    while (pila.length > 0) {
        var tarea = pila.pop();
        if (tarea[0] == 1) {
            salida = salida + tarea[1];
        } else {
            var actual = tarea[1];
            if (actual == null) {
                salida = salida + "-";
            } else {
                pila.push([1, ")"]);
                if (actual[2] == null) {
                    pila.push([1, "-"]);
                } else {
                    pila.push([0, actual[2]]);
                }
                pila.push([1, "," + String(actual[1]) + ","]);
                if (actual[0] == null) {
                    pila.push([1, "-"]);
                } else {
                    pila.push([0, actual[0]]);
                }
                pila.push([1, "("]);
            }
        }
    }
    return salida;
}

var n = parseInt(input());
var linea = input();
var datos = [];
if (linea != null) {
    var partes = linea.split(/\s+/);
    var i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            datos.push(partes[i]);
        }
        i = i + 1;
    }
}

var valores = [];
i = 0;
while (i < datos.length) {
    valores.push(parseInt(datos[i]));
    i = i + 1;
}

var raiz = null;
i = 0;
while (i < valores.length) {
    raiz = insertar(raiz, valores[i]);
    i = i + 1;
}

output(escribir(raiz) + "\n");
