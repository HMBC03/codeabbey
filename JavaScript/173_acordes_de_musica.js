var nombres = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

var casos = parseInt(input().trim());
var respuestas = [];
var c = 0;
while (c < casos) {
    var partes = input().trim().split(/\s+/);
    var clases = [];
    var i = 0;
    while (i < partes.length) {
        var nota = parseInt(partes[i]) % 12;
        var existe = false;
        var j = 0;
        while (j < clases.length) {
            if (clases[j] === nota) {
                existe = true;
            }
            j = j + 1;
        }
        if (!existe) {
            clases.push(nota);
        }
        i = i + 1;
    }

    var respuesta = "other";
    if (clases.length === 3) {
        i = 0;
        while (i < clases.length) {
            var raiz = clases[i];
            var tercera = (raiz + 4) % 12;
            var quinta = (raiz + 7) % 12;
            if (clases.indexOf(tercera) >= 0 && clases.indexOf(quinta) >= 0) {
                respuesta = nombres[raiz] + "-major";
            }
            tercera = (raiz + 3) % 12;
            if (clases.indexOf(tercera) >= 0 && clases.indexOf(quinta) >= 0) {
                respuesta = nombres[raiz] + "-minor";
            }
            i = i + 1;
        }
    }

    respuestas.push(respuesta);
    c = c + 1;
}

output(respuestas.join(" ") + "\n");
