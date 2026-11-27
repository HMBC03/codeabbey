var n = parseInt(input());

function leer_lista() {
    var linea = input().trim();
    var partes = linea.split(/\s+/);
    var lista = [];
    var i = 0;
    while (i < partes.length) {
        lista.push(parseInt(partes[i]));
        i = i + 1;
    }
    return lista;
}

function ordenar_por_seleccion(a, n) {
    var resultado = [];
    var fin = n - 1;
    while (fin > 0) {
        var pos = 0;
        var i = 1;
        while (i <= fin) {
            if (a[i] > a[pos]) {
                pos = i;
            }
            i = i + 1;
        }
        resultado.push(String(pos));
        var aux = a[pos];
        a[pos] = a[fin];
        a[fin] = aux;
        fin = fin - 1;
    }
    return resultado;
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

var a = leer_lista();
var resultado = ordenar_por_seleccion(a, n);
mostrar(resultado);
