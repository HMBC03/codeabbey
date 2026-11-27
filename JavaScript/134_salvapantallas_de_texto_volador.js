function simular(ancho, alto, largo) {
    var max_x = ancho - largo;
    var max_y = alto - 1;

    var x = 0;
    var y = 0;

    var dx = 0;
    if (max_x > 0) {
        dx = 1;
    }

    var dy = 0;
    if (max_y > 0) {
        dy = 1;
    }

    var resultado = [];
    var cont = 0;
    while (cont < 101) {
        resultado.push(String(x));
        resultado.push(String(y));

        if (x + dx < 0 || x + dx > max_x) {
            dx = -dx;
        }
        if (y + dy < 0 || y + dy > max_y) {
            dy = -dy;
        }

        x = x + dx;
        y = y + dy;
        cont = cont + 1;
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

var datos = input().trim().split(/\s+/);
var ancho = parseInt(datos[0]);
var alto = parseInt(datos[1]);
var largo = parseInt(datos[2]);
var resultado = simular(ancho, alto, largo);
mostrar(resultado);
