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

function ordenar_por_insercion(a, n) {
    var resultado = [];
    var i = 1;
    while (i < n) {
        var t = a[i];
        var j = i - 1;
        var cont = 0;
        while (j >= 0 && a[j] > t) {
            a[j + 1] = a[j];
            j = j - 1;
            cont = cont + 1;
        }
        a[j + 1] = t;
        resultado.push(String(cont));
        i = i + 1;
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
var resultado = ordenar_por_insercion(a, n);
mostrar(resultado);
