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

function dividir_entero(a, b) {
    var cociente = a / b;
    var resto = a % b;
    if (resto !== BigInt(0)) {
        if ((a < BigInt(0)) !== (b < BigInt(0))) {
            cociente = cociente - BigInt(1);
        }
    }
    return cociente;
}

function resto_entero(a, b) {
    var resto = a % b;
    if (resto !== BigInt(0)) {
        if ((resto < BigInt(0)) !== (b < BigInt(0))) {
            resto = resto + b;
        }
    }
    return resto;
}

var fichas = separar(input());
var pila = [];

var i = 0;
while (i < fichas.length) {
    var ficha = fichas[i];

    if (ficha == "sqrt") {
        var valor = pila[pila.length - 1];
        pila.pop();
        pila.push(raiz_entera(valor));
    } else {
        if (ficha == "add" || ficha == "sub" || ficha == "mul" || ficha == "div" || ficha == "mod") {
            var b = pila[pila.length - 1];
            pila.pop();
            var a = pila[pila.length - 1];
            pila.pop();

            var resultado = BigInt(0);
            if (ficha == "add") {
                resultado = a + b;
            } else {
                if (ficha == "sub") {
                    resultado = a - b;
                } else {
                    if (ficha == "mul") {
                        resultado = a * b;
                    } else {
                        if (ficha == "div") {
                            resultado = dividir_entero(a, b);
                        } else {
                            resultado = resto_entero(a, b);
                        }
                    }
                }
            }

            pila.push(resultado);
        } else {
            pila.push(BigInt(ficha));
        }
    }

    i = i + 1;
}

output(String(pila[0]) + "\n");
