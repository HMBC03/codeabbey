var tokens = [];
var posicion_token = 0;

function siguiente_token() {
    while (posicion_token >= tokens.length) {
        var linea = input();
        if (linea === undefined || linea === null) {
            return "";
        }
        linea = linea.trim();
        if (linea === "") {
            return "";
        }
        tokens = linea.split(/\s+/);
        posicion_token = 0;
    }
    var valor = tokens[posicion_token];
    posicion_token = posicion_token + 1;
    return valor;
}

function evaluar(a, b, x) {
    var total = 0;
    var i = 0;
    while (i < b.length) {
        var suma = 0;
        var j = 0;
        while (j < b.length) {
            suma = suma + a[i][j] * x[j];
            j = j + 1;
        }
        var diferencia = suma - b[i];
        total = total + diferencia * diferencia;
        i = i + 1;
    }
    return total;
}

var casos = parseInt(siguiente_token());
var respuestas = [];
var c = 0;
while (c < casos) {
    var n = parseInt(siguiente_token());
    var a = [];
    var i = 0;
    while (i < n) {
        var fila = [];
        var j = 0;
        while (j < n) {
            fila.push(parseFloat(siguiente_token()));
            j = j + 1;
        }
        a.push(fila);
        i = i + 1;
    }

    var b = [];
    i = 0;
    while (i < n) {
        b.push(parseFloat(siguiente_token()));
        i = i + 1;
    }

    var x = [];
    i = 0;
    while (i < n) {
        x.push(0);
        i = i + 1;
    }

    var paso = 0.01;
    var iteraciones = 0;

    while (iteraciones < 1000000) {
        var y = evaluar(a, b, x);
        if (y < 0.0001) {
            break;
        }

        var dx = paso / 10;
        var gradiente = [];
        i = 0;
        while (i < n) {
            var copia = [];
            var j = 0;
            while (j < n) {
                copia.push(x[j]);
                j = j + 1;
            }
            copia[i] = copia[i] + dx;
            gradiente.push((evaluar(a, b, copia) - y) / dx);
            i = i + 1;
        }

        var nuevo = [];
        i = 0;
        while (i < n) {
            nuevo.push(x[i] - gradiente[i] * paso);
            i = i + 1;
        }

        var y_nuevo = evaluar(a, b, nuevo);
        if (y_nuevo < y) {
            x = nuevo;
            paso = Math.min(0.1, paso * 1.25);
        } else {
            paso = paso / 1.25;
        }

        iteraciones = iteraciones + 1;
    }

    respuestas.push(iteraciones);
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
