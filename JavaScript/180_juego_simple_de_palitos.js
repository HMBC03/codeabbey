var memoria = {};

function clave(estado) {
    return estado.join(",");
}

function gana(estado) {
    if (estado.length === 0) {
        return true;
    }

    var k = clave(estado);
    if (memoria[k] !== undefined) {
        return memoria[k];
    }

    var i = 0;
    while (i < estado.length) {
        var tamano = estado[i];
        var cantidad = 1;
        while (cantidad <= 2 && cantidad <= tamano) {
            var desde = 0;
            while (desde + cantidad <= tamano) {
                var siguiente = [];
                var j = 0;
                while (j < estado.length) {
                    if (j !== i) {
                        siguiente.push(estado[j]);
                    }
                    j = j + 1;
                }

                if (desde > 0) {
                    siguiente.push(desde);
                }
                if (tamano - desde - cantidad > 0) {
                    siguiente.push(tamano - desde - cantidad);
                }

                siguiente.sort(function (a, b) {
                    return a - b;
                });

                if (!gana(siguiente)) {
                    memoria[k] = true;
                    return true;
                }

                desde = desde + 1;
            }
            cantidad = cantidad + 1;
        }
        i = i + 1;
    }

    memoria[k] = false;
    return false;
}

var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var partes = input().trim().split(/\s+/);
    var estado = [];
    var i = 0;
    while (i < partes.length) {
        estado.push(parseInt(partes[i]));
        i = i + 1;
    }
    estado.sort(function (a, b) {
        return a - b;
    });

    if (gana(estado)) {
        respuestas.push(1);
    } else {
        respuestas.push(0);
    }
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
