function dividir(linea) {
    var partes = linea.split(/\s+/);
    var resultado = [];
    var i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            resultado.push(partes[i]);
        }
        i = i + 1;
    }
    return resultado;
}

function sumar_cuadrados(datos) {
    var total = 0;
    var i = 0;
    while (i < datos.length) {
        var x = parseInt(datos[i]);
        total = total + x * x;
        i = i + 1;
    }
    return total;
}

var t = parseInt(input());
var resultado = [];
var i = 0;
while (i < t) {
    var linea = input();
    if (linea == null) {
        break;
    }
    var datos = dividir(linea);
    resultado.push(String(sumar_cuadrados(datos)));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultado.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultado[i];
    i = i + 1;
}
output(salida + "\n");
