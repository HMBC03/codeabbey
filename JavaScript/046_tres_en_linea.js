var buffer = [];
var indice = 0;

function siguiente_token() {
    if (indice >= buffer.length) {
        var linea = input();
        buffer = linea.trim().split(/\s+/);
        indice = 0;
    }
    var token = buffer[indice];
    indice = indice + 1;
    return token;
}

function contiene(lista, valor) {
    var i = 0;
    while (i < lista.length) {
        if (lista[i] === valor) {
            return true;
        }
        i = i + 1;
    }
    return false;
}

function gano_jugador(casillas, lineas) {
    var k = 0;
    while (k < lineas.length) {
        var a = lineas[k][0];
        var b = lineas[k][1];
        var c = lineas[k][2];
        if (contiene(casillas, a) && contiene(casillas, b) && contiene(casillas, c)) {
            return true;
        }
        k = k + 1;
    }
    return false;
}

function jugar(movimientos, lineas) {
    var x = [];
    var o = [];
    var ganador = 0;
    var paso = 1;
    while (paso <= 9) {
        var jugador = (paso - 1) % 2;
        var numero = movimientos[paso - 1];
        var gano = false;
        if (jugador == 0) {
            x.push(numero);
            gano = gano_jugador(x, lineas);
        } else {
            o.push(numero);
            gano = gano_jugador(o, lineas);
        }

        if (gano) {
            ganador = paso;
            break;
        }
        paso = paso + 1;
    }
    return ganador;
}

function unir_enteros(lista) {
    var salida = "";
    var i = 0;
    while (i < lista.length) {
        if (i > 0) {
            salida = salida + " ";
        }
        salida = salida + String(lista[i]);
        i = i + 1;
    }
    return salida;
}

var lineas = [];
lineas.push([1, 2, 3]);
lineas.push([4, 5, 6]);
lineas.push([7, 8, 9]);
lineas.push([1, 4, 7]);
lineas.push([2, 5, 8]);
lineas.push([3, 6, 9]);
lineas.push([1, 5, 9]);
lineas.push([3, 5, 7]);

var cantidad = parseInt(siguiente_token());
var resultados = [];
var i = 0;
while (i < cantidad) {
    var movimientos = [];
    var j = 0;
    while (j < 9) {
        movimientos.push(parseInt(siguiente_token()));
        j = j + 1;
    }

    var ganador = jugar(movimientos, lineas);
    resultados.push(ganador);
    i = i + 1;
}

output(unir_enteros(resultados) + "\n");
