function separar(linea) {
    var temporales = linea.split(" ");
    var partes = [];
    var i = 0;
    while (i < temporales.length) {
        if (temporales[i] != "") {
            partes.push(temporales[i]);
        }
        i = i + 1;
    }
    return partes;
}

function raiz_entera(numero) {
    if (numero <= BigInt(0)) {
        return BigInt(0);
    }
    var texto = String(numero);
    var mitad = Math.floor(texto.length / 2) + 1;
    var r = BigInt(1);
    var i = 0;
    while (i < mitad) {
        r = r * BigInt(10);
        i = i + 1;
    }
    while (r * r > numero) {
        r = (r + numero / r) / BigInt(2);
    }
    return r;
}

var datos = [];
while (datos.length < 2) {
    var linea = input();
    if (linea === null || linea === undefined || linea === "") {
        break;
    }
    var partes = separar(linea);
    var i = 0;
    while (i < partes.length) {
        datos.push(partes[i]);
        i = i + 1;
    }
}

var k = parseInt(datos[0]);
var n = parseInt(datos[1]);

var R = BigInt(1);
var i = 0;
while (i < k) {
    R = R * BigInt(10);
    i = i + 1;
}

var D = R;
var lados = BigInt(6);

i = 0;
while (i < n) {
    var d = D / BigInt(2);
    var h = raiz_entera(R * R - d * d);
    var diferencia = R - h;
    D = raiz_entera(d * d + diferencia * diferencia);
    lados = lados * BigInt(2);
    i = i + 1;
}

var resultado = lados * D / BigInt(2);
output(String(resultado) + "\n");
