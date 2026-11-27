var peticion = new XMLHttpRequest();
peticion.open("GET", "/data/db-ip.txt", false);
peticion.send();
var texto = peticion.responseText;
var datos = texto.split("\n");

var inicios = [];
var fines = [];
var paises = [];

var i = 0;
while (i < datos.length) {
    var linea = datos[i];
    linea = linea.replace(/\r/g, "");
    var partes = linea.split(" ");
    if (partes.length == 3) {
        var inicio = parseInt(partes[0], 36);
        var fin = inicio + parseInt(partes[1], 36);
        inicios.push(inicio);
        fines.push(fin);
        paises.push(partes[2]);
    }
    i = i + 1;
}

var n = parseInt(input());

var resultado = [];
i = 0;
while (i < n) {
    var ip = parseInt(input().trim(), 36);

    var bajo = 0;
    var alto = inicios.length - 1;
    var posicion = -1;

    while (bajo <= alto) {
        var medio = Math.floor((bajo + alto) / 2);
        if (inicios[medio] <= ip) {
            posicion = medio;
            bajo = medio + 1;
        } else {
            alto = medio - 1;
        }
    }

    if (posicion >= 0 && ip <= fines[posicion]) {
        resultado.push(paises[posicion]);
    } else {
        resultado.push("unknown");
    }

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
