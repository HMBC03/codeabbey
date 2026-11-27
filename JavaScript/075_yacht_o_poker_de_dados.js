var linea_actual = "";
var partes = [];
var pos = 0;

function leer_token() {
    while (pos >= partes.length) {
        linea_actual = input();
        var temporales = linea_actual.split(/\s+/);
        partes = [];
        var i = 0;
        while (i < temporales.length) {
            if (temporales[i] !== "") {
                partes.push(temporales[i]);
            }
            i = i + 1;
        }
        pos = 0;
    }
    var valor = partes[pos];
    pos = pos + 1;
    return valor;
}

function clasificar(dados) {
    var conteos = [];
    var cara = 1;
    while (cara <= 6) {
        var cont = 0;
        var i = 0;
        while (i < dados.length) {
            if (dados[i] === cara) {
                cont = cont + 1;
            }
            i = i + 1;
        }
        if (cont > 0) {
            conteos.push(cont);
        }
        cara = cara + 1;
    }
    i = 0;
    while (i < conteos.length) {
        var j = i + 1;
        while (j < conteos.length) {
            if (conteos[j] > conteos[i]) {
                var aux = conteos[i];
                conteos[i] = conteos[j];
                conteos[j] = aux;
            }
            j = j + 1;
        }
        i = i + 1;
    }
    if (conteos.length === 1 && conteos[0] === 5) {
        return "yacht";
    }
    if (conteos.length === 2 && conteos[0] === 4 && conteos[1] === 1) {
        return "four";
    }
    if (conteos.length === 2 && conteos[0] === 3 && conteos[1] === 2) {
        return "full-house";
    }
    if (conteos.length === 3 && conteos[0] === 3 && conteos[1] === 1) {
        return "three";
    }
    if (conteos.length === 3 && conteos[0] === 2 && conteos[1] === 2) {
        return "two-pairs";
    }
    if (conteos.length === 4 && conteos[0] === 2) {
        return "pair";
    }
    i = 0;
    while (i < dados.length) {
        j = i + 1;
        while (j < dados.length) {
            if (dados[j] < dados[i]) {
                aux = dados[i];
                dados[i] = dados[j];
                dados[j] = aux;
            }
            j = j + 1;
        }
        i = i + 1;
    }
    if (dados.length === 5) {
        if (dados[0] === 1 && dados[1] === 2 && dados[2] === 3 && dados[3] === 4 && dados[4] === 5) {
            return "small-straight";
        }
        if (dados[0] === 2 && dados[1] === 3 && dados[2] === 4 && dados[3] === 5 && dados[4] === 6) {
            return "big-straight";
        }
    }
    return "none";
}

var n = parseInt(leer_token());
var res = [];
var caso = 0;
while (caso < n) {
    var dadosCaso = [];
    var i = 0;
    while (i < 5) {
        dadosCaso.push(parseInt(leer_token()));
        i = i + 1;
    }
    res.push(clasificar(dadosCaso));
    caso = caso + 1;
}
output(res.join(" ") + "\n");
