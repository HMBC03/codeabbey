function leer_linea() {
    var linea = input();
    if (linea === undefined || linea === null) {
        return "";
    }
    if (linea.length > 0 && linea.charAt(linea.length - 1) === "\r") {
        linea = linea.substring(0, linea.length - 1);
    }
    return linea;
}

function partir(cadena) {
    var bruto = cadena.trim().split(/\s+/);
    var res = [];
    var i = 0;
    while (i < bruto.length) {
        if (bruto[i] !== "") {
            res.push(bruto[i]);
        }
        i = i + 1;
    }
    return res;
}

var n = parseInt(leer_linea().trim());

var tiempos = [];
while (tiempos.length < n) {
    var datos = partir(leer_linea());
    var i = 0;
    while (i < datos.length) {
        tiempos.push(datos[i]);
        i = i + 1;
    }
}

var resultado = [];
i = 0;
while (i < n && i < tiempos.length) {
    var partes = tiempos[i].split(":");
    var h = parseInt(partes[0]);
    var m = parseInt(partes[1]);
    var ah = ((h % 12) * 30 + m * 0.5) * (Math.PI / 180);
    var am = (m * 6) * (Math.PI / 180);
    resultado.push((10 + 6 * Math.sin(ah)).toFixed(8));
    resultado.push((10 + 6 * Math.cos(ah)).toFixed(8));
    resultado.push((10 + 9 * Math.sin(am)).toFixed(8));
    resultado.push((10 + 9 * Math.cos(am)).toFixed(8));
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
