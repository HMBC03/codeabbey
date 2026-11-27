var n = parseInt(input());

function leer_arreglo() {
    var linea = input().trim();
    var partes = linea.split(/\s+/);
    var arreglo = [];
    var i = 0;
    while (i < partes.length) {
        arreglo.push(parseInt(partes[i]));
        i = i + 1;
    }
    return arreglo;
}

function particionar(arr, izq, der) {
    var lt = izq;
    var rt = der;
    var direccion = 1;
    var pivote = arr[izq];
    while (lt < rt) {
        if (direccion == 1) {
            if (arr[rt] > pivote) {
                rt = rt - 1;
            } else {
                arr[lt] = arr[rt];
                lt = lt + 1;
                direccion = 0;
            }
        } else {
            if (arr[lt] < pivote) {
                lt = lt + 1;
            } else {
                arr[rt] = arr[lt];
                rt = rt - 1;
                direccion = 1;
            }
        }
    }
    arr[lt] = pivote;
    return lt;
}

function quicksort(arr, izq, der) {
    var llamadas = [];
    var pila = [];
    pila.push([izq, der]);
    while (pila.length > 0) {
        var rango = pila.pop();
        var inicio = rango[0];
        var fin = rango[1];
        llamadas.push(String(inicio) + "-" + String(fin));
        var posicion = particionar(arr, inicio, fin);
        if (fin - posicion > 1) {
            pila.push([posicion + 1, fin]);
        }
        if (posicion - inicio > 1) {
            pila.push([inicio, posicion - 1]);
        }
    }
    return llamadas;
}

function mostrar(resultado) {
    var salida = "";
    var i = 0;
    while (i < resultado.length) {
        if (i > 0) {
            salida = salida + " ";
        }
        salida = salida + resultado[i];
        i = i + 1;
    }
    output(salida + "\n");
}

var arreglo = leer_arreglo();
var llamadas = quicksort(arreglo, 0, n - 1);
mostrar(llamadas);
