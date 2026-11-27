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

var datos = [];
while (true) {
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

var t = parseInt(datos[0]);

var resultado = [];
var i = 0;
while (i < t) {
    var k = BigInt(datos[i + 1]);

    var suma = BigInt(0);
    var temp = k;
    while (temp > BigInt(0)) {
        suma = suma + temp % BigInt(10);
        temp = temp / BigInt(10);
    }

    var d = (BigInt(0) - suma) % BigInt(10);
    if (d < BigInt(0)) {
        d = d + BigInt(10);
    }
    var valor = k * BigInt(10) + d;

    resultado.push(String(valor));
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
