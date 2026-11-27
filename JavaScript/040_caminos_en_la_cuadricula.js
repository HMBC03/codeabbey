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

function contar_caminos(campo, m, n) {
    var caminos = [];
    var i = 0;
    while (i < m) {
        var fila = [];
        var j = 0;
        while (j < n) {
            fila.push(0);
            j = j + 1;
        }
        caminos.push(fila);
        i = i + 1;
    }

    i = 0;
    while (i < m) {
        j = 0;
        while (j < n) {
            if (campo[i][j] != "X") {
                if (i == 0 && j == 0) {
                    caminos[i][j] = 1;
                } else {
                    var arriba = 0;
                    if (i > 0) {
                        arriba = caminos[i - 1][j];
                    }
                    var izquierda = 0;
                    if (j > 0) {
                        izquierda = caminos[i][j - 1];
                    }
                    caminos[i][j] = arriba + izquierda;
                }
            }
            j = j + 1;
        }
        i = i + 1;
    }

    return caminos[m - 1][n - 1];
}

var m = parseInt(siguiente_token());
var n = parseInt(siguiente_token());

var campo = [];
var i = 0;
while (i < m) {
    var fila = [];
    var j = 0;
    while (j < n) {
        fila.push(siguiente_token());
        j = j + 1;
    }
    campo.push(fila);
    i = i + 1;
}

var res = contar_caminos(campo, m, n);
output(String(res) + "\n");
