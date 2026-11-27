var partes = input().trim().split(/\s+/);
var cantidad = parseInt(partes[0]);
var pistolas = parseInt(partes[1]);
var granadas = parseInt(partes[2]);

var respuestas = [];
var c = 0;
while (c < cantidad) {
    var k = parseInt(input().trim());
    var ps = [];
    var gs = [];
    var i = 0;
    while (i < k) {
        var datos = input().trim().split(/\s+/);
        ps.push(parseInt(datos[0]));
        gs.push(parseInt(datos[1]));
        i = i + 1;
    }

    var mejor = -1;
    var limite = 1 << k;
    var mascara = 0;
    while (mascara < limite) {
        var suma_p = 0;
        var suma_g = 0;
        var usados = 0;
        i = 0;
        while (i < k) {
            if ((mascara & (1 << i)) !== 0) {
                suma_p = suma_p + ps[i];
                suma_g = suma_g + gs[i];
                usados = usados + 1;
            }
            i = i + 1;
        }

        if (suma_p === pistolas && suma_g === granadas && usados > mejor) {
            mejor = usados;
        }
        mascara = mascara + 1;
    }

    respuestas.push(mejor);
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
