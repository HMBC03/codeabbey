var partes = input().split(/\s+/);
var datos = [];
var i = 0;
while (i < partes.length) {
    if (partes[i] != "") {
        datos.push(partes[i]);
    }
    i = i + 1;
}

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

function rotar(x, y, angulo) {
    var nuevo_x = redondear(x * Math.cos(angulo) - y * Math.sin(angulo));
    var nuevo_y = redondear(x * Math.sin(angulo) + y * Math.cos(angulo));
    var resultado = [nuevo_y, nuevo_x];
    return resultado;
}

function ordenar(lista) {
    var i = 0;
    while (i < lista.length) {
        var j = 0;
        while (j < lista.length - 1 - i) {
            var actual = lista[j];
            var siguiente = lista[j + 1];
            var cambiar = false;
            if (actual[0] > siguiente[0]) {
                cambiar = true;
            } else if (actual[0] == siguiente[0]) {
                if (actual[1] > siguiente[1]) {
                    cambiar = true;
                } else if (actual[1] == siguiente[1]) {
                    if (actual[2] > siguiente[2]) {
                        cambiar = true;
                    }
                }
            }
            if (cambiar == true) {
                lista[j] = siguiente;
                lista[j + 1] = actual;
            }
            j = j + 1;
        }
        i = i + 1;
    }
}

var n = parseInt(datos[0]);
var angulo = parseFloat(datos[1]);
var radianes = angulo * (Math.PI / 180);

var estrellas = [];
i = 0;
while (i < n) {
    var linea = input();
    if (linea == null) {
        break;
    }
    var campos = linea.split(/\s+/);
    var limpios = [];
    var j = 0;
    while (j < campos.length) {
        if (campos[j] != "") {
            limpios.push(campos[j]);
        }
        j = j + 1;
    }
    var nombre = limpios[0];
    var x = parseInt(limpios[1]);
    var y = parseInt(limpios[2]);
    var punto = rotar(x, y, radianes);
    estrellas.push([punto[0], punto[1], nombre]);
    i = i + 1;
}

ordenar(estrellas);

var salida = "";
i = 0;
while (i < estrellas.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + estrellas[i][2];
    i = i + 1;
}
output(salida + "\n");
