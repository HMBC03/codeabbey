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

function comparar_textos(a, b) {
    var i = 0;
    while (i < a.length - 1 && a.charAt(i) == "0") {
        i = i + 1;
    }
    a = a.slice(i);

    i = 0;
    while (i < b.length - 1 && b.charAt(i) == "0") {
        i = i + 1;
    }
    b = b.slice(i);

    if (a.length < b.length) {
        return -1;
    }
    if (a.length > b.length) {
        return 1;
    }

    i = 0;
    while (i < a.length) {
        if (a.charAt(i) < b.charAt(i)) {
            return -1;
        }
        if (a.charAt(i) > b.charAt(i)) {
            return 1;
        }
        i = i + 1;
    }
    return 0;
}

function sumar_textos(a, b) {
    var i = a.length - 1;
    var j = b.length - 1;
    var acarreo = 0;
    var salida = "";

    while (i >= 0 || j >= 0 || acarreo > 0) {
        var da = 0;
        var db = 0;
        if (i >= 0) {
            da = parseInt(a.charAt(i));
        }
        if (j >= 0) {
            db = parseInt(b.charAt(j));
        }

        var suma = da + db + acarreo;
        salida = String(suma % 10) + salida;
        acarreo = Math.floor(suma / 10);
        i = i - 1;
        j = j - 1;
    }

    if (salida == "") {
        salida = "0";
    }
    return salida;
}

function restar_textos(a, b) {
    var i = a.length - 1;
    var j = b.length - 1;
    var prestamo = 0;
    var salida = "";

    while (i >= 0) {
        var da = parseInt(a.charAt(i)) - prestamo;
        var db = 0;
        if (j >= 0) {
            db = parseInt(b.charAt(j));
        }

        if (da < db) {
            da = da + 10;
            prestamo = 1;
        } else {
            prestamo = 0;
        }

        salida = String(da - db) + salida;
        i = i - 1;
        j = j - 1;
    }

    i = 0;
    while (i < salida.length - 1 && salida.charAt(i) == "0") {
        i = i + 1;
    }
    return salida.slice(i);
}

function multiplicar_textos(a, b) {
    var texto_a = String(a);
    var texto_b = String(b);
    var largo = texto_a.length + texto_b.length;
    var digitos = [];
    var i = 0;
    while (i < largo) {
        digitos.push(0);
        i = i + 1;
    }

    i = texto_a.length - 1;
    while (i >= 0) {
        var acarreo = 0;
        var j = texto_b.length - 1;
        while (j >= 0) {
            var suma = digitos[i + j + 1] + parseInt(texto_a.charAt(i)) * parseInt(texto_b.charAt(j)) + acarreo;
            digitos[i + j + 1] = suma % 10;
            acarreo = Math.floor(suma / 10);
            j = j - 1;
        }
        digitos[i] = digitos[i] + acarreo;
        i = i - 1;
    }

    var salida = "";
    i = 0;
    while (i < digitos.length) {
        if (!(salida == "" && digitos[i] == 0)) {
            salida = salida + String(digitos[i]);
        }
        i = i + 1;
    }
    if (salida == "") {
        salida = "0";
    }
    return salida;
}

function dividir_entre_dos(a) {
    var salida = "";
    var acarreo = 0;
    var i = 0;
    while (i < a.length) {
        var actual = acarreo * 10 + parseInt(a.charAt(i));
        var cociente = Math.floor(actual / 2);
        acarreo = actual % 2;
        if (!(salida == "" && cociente == 0)) {
            salida = salida + String(cociente);
        }
        i = i + 1;
    }
    if (salida == "") {
        salida = "0";
    }
    return salida;
}

function dividir_por_entero(a, d) {
    var salida = "";
    var acarreo = 0;
    var i = 0;
    while (i < a.length) {
        var actual = acarreo * 10 + parseInt(a.charAt(i));
        var cociente = Math.floor(actual / d);
        acarreo = actual % d;
        if (!(salida == "" && cociente == 0)) {
            salida = salida + String(cociente);
        }
        i = i + 1;
    }
    if (salida == "") {
        salida = "0";
    }
    return salida;
}

function calcular_tiempo(x, y, n) {
    if (comparar_textos(n, "0") == 0) {
        return "0";
    }

    var menor;
    if (comparar_textos(x, y) < 0) {
        menor = x;
    } else {
        menor = y;
    }

    var bajo = "0";
    var alto = multiplicar_textos(menor, n);
    var respuesta = alto;

    while (comparar_textos(bajo, alto) <= 0) {
        var medio = dividir_entre_dos(sumar_textos(bajo, alto));
        var paginas = sumar_textos(dividir_por_entero(medio, parseInt(x)), dividir_por_entero(medio, parseInt(y)));
        if (comparar_textos(paginas, n) >= 0) {
            respuesta = medio;
            alto = restar_textos(medio, "1");
        } else {
            bajo = sumar_textos(medio, "1");
        }
    }

    return respuesta;
}

function unir_textos(lista, separador) {
    var salida = "";
    var i = 0;
    while (i < lista.length) {
        if (i > 0) {
            salida = salida + separador;
        }
        salida = salida + lista[i];
        i = i + 1;
    }
    return salida;
}

var casos = parseInt(siguiente_token());
var respuestas = [];

var i = 0;
while (i < casos) {
    var x = siguiente_token();
    var y = siguiente_token();
    var n = siguiente_token();
    respuestas.push(calcular_tiempo(x, y, n));
    i = i + 1;
}

output(unir_textos(respuestas, " ") + "\n");
