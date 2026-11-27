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

function ordenar_burbuja(a, n) {
    var intercambio = 0;
    var pases = 0;
    var continuar = true;

    while (continuar) {
        var acc = 0;
        var i = 0;
        while (i < n - 1) {
            if (a[i] > a[i + 1]) {
                var t = a[i];
                a[i] = a[i + 1];
                a[i + 1] = t;
                acc = acc + 1;
            }
            i = i + 1;
        }

        if (acc == 0) {
            continuar = false;
        }
        pases = pases + 1;
        intercambio = intercambio + acc;
    }

    var res = [];
    res.push(pases);
    res.push(intercambio);
    return res;
}

var n = parseInt(siguiente_token());
var a = [];
var i = 0;
while (i < n) {
    a.push(parseInt(siguiente_token()));
    i = i + 1;
}

var res = ordenar_burbuja(a, n);
output(String(res[0]) + " " + String(res[1]) + "\n");
