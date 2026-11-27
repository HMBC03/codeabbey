var n = parseInt(input().trim());
var capacidad = parseInt(input().trim());

var dp = [];
var i = 0;
while (i <= capacidad) {
    dp.push(0);
    i = i + 1;
}

var item = 0;
while (item < n) {
    var partes = input().trim().split(/\s+/);
    var peso = parseInt(partes[0]);
    var valor = parseInt(partes[1]);

    var w = capacidad;
    while (w >= peso) {
        var candidato = dp[w - peso] + valor;
        if (candidato > dp[w]) {
            dp[w] = candidato;
        }
        w = w - 1;
    }

    item = item + 1;
}

output(String(dp[capacidad]) + "\n");
