var casos = parseInt(input());
var datos = input().trim().split(/\s+/);

var valores = [];
var i = 0;
while (i < datos.length) {
    valores.push(parseFloat(datos[i]));
    i = i + 1;
}

function redondear7(valor) {
    return parseFloat(valor.toFixed(7));
}

function formatear(valor) {
    var cadena = String(valor);
    if (Math.floor(valor) == valor) {
        cadena = valor.toFixed(1);
    }
    return cadena;
}

var nuevo_dato = [];
i = 0;
while (i < valores.length) {
    nuevo_dato.push(valores[i]);
    i = i + 1;
}

i = 0;
while (i < valores.length) {
    if (i < valores.length - 2) {
        var promedio = (valores[i] + valores[i + 1] + valores[i + 2]) / 3;
        promedio = redondear7(promedio);
        nuevo_dato[i + 1] = promedio;
    }
    i = i + 1;
}

i = 0;
while (i < nuevo_dato.length) {
    output(formatear(nuevo_dato[i]) + "  " + "\n");
    i = i + 1;
}
