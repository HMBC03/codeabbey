var sostenido = String.fromCharCode(35);
var nombres = ["C", "C" + sostenido, "D", "D" + sostenido, "E", "F", "F" + sostenido, "G", "G" + sostenido, "A", "A" + sostenido, "B"];

function redondear(valor) {
    var piso = Math.floor(valor);
    var diferencia = valor - piso;
    if (diferencia < 0.5) {
        return piso;
    }
    if (diferencia > 0.5) {
        return piso + 1;
    }
    if (piso % 2 == 0) {
        return piso;
    }
    return piso + 1;
}

function es_digito(cadena) {
    if (cadena.length == 0) {
        return false;
    }
    var i = 0;
    while (i < cadena.length) {
        if (cadena[i] < "0" || cadena[i] > "9") {
            return false;
        }
        i = i + 1;
    }
    return true;
}

function dividir(linea) {
    var partes = linea.split(/\s+/);
    var resultado = [];
    var i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            resultado.push(partes[i]);
        }
        i = i + 1;
    }
    return resultado;
}

function convertir(texto) {
    var frecuencia = parseFloat(texto);
    var semitonos = redondear(12 * Math.log2(frecuencia / 440));
    var posicion = 57 + semitonos;
    var indice = posicion % 12;
    if (indice < 0) {
        indice = indice + 12;
    }
    var nombre = nombres[indice];
    var octava = Math.floor(posicion / 12);
    return nombre + String(octava);
}

var linea = [];
var primera = input();
if (primera != null) {
    linea = dividir(primera);
}
while (linea.length == 0 || es_digito(linea[0]) == false) {
    var siguiente = input();
    if (siguiente == null) {
        break;
    }
    linea = dividir(siguiente);
}

var cantidad = 0;
if (linea.length > 0) {
    cantidad = parseInt(linea[0]);
}

var datos = [];
var i = 1;
while (i < linea.length) {
    datos.push(linea[i]);
    i = i + 1;
}

while (datos.length < cantidad) {
    var nueva_linea = input();
    if (nueva_linea == null) {
        break;
    }
    var extra = dividir(nueva_linea);
    i = 0;
    while (i < extra.length) {
        datos.push(extra[i]);
        i = i + 1;
    }
}

var resultados = [];
i = 0;
while (i < cantidad && i < datos.length) {
    resultados.push(convertir(datos[i]));
    i = i + 1;
}

var salida = "";
i = 0;
while (i < resultados.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + resultados[i];
    i = i + 1;
}
output(salida + "\n");
