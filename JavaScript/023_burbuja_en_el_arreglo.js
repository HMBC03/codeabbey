function hacer_pase(a) {
    var intercambio = 0;
    var i = 0;
    while (i < a.length - 2) {
        if (a[i] > a[i + 1]) {
            var t = a[i];
            a[i] = a[i + 1];
            a[i + 1] = t;
            intercambio = intercambio + 1;
        }
        i = i + 1;
    }
    return intercambio;
}

function calcular_checksum(a) {
    var checksum = 0;
    var i = 0;
    while (i < a.length) {
        if (a[i] != -1) {
            checksum = checksum + a[i];
            checksum = checksum % 10000007;
            checksum = checksum * 113;
            checksum = checksum % 10000007;
        }
        i = i + 1;
    }
    return checksum;
}

var linea = input();
var partes = linea.trim().split(/\s+/);
var a = [];
var i = 0;
while (i < partes.length) {
    a.push(parseInt(partes[i]));
    i = i + 1;
}

var intercambio = hacer_pase(a);
var checksum = calcular_checksum(a);

output(String(intercambio) + "  " + String(checksum) + "\n");
