var n = parseInt(input().trim());
var capacidad = parseInt(input().trim());

var pesos = [];
var valores = [];

var i = 0;
while (i < n) {
    var partes = input().trim().split(/\s+/);
    pesos.push(parseInt(partes[0]));
    valores.push(parseInt(partes[1]));
    i = i + 1;
}

var dp = [];
var mascaras = [];
i = 0;
while (i <= capacidad) {
    dp.push(0);
    mascaras.push(BigInt(0));
    i = i + 1;
}

var item = 0;
while (item < n) {
    var w = capacidad;
    while (w >= pesos[item]) {
        var candidato = dp[w - pesos[item]] + valores[item];
        if (candidato > dp[w]) {
            dp[w] = candidato;
            mascaras[w] = mascaras[w - pesos[item]] | (BigInt(1) << BigInt(item));
        }
        w = w - 1;
    }
    item = item + 1;
}

var elegidos = [];
i = 0;
while (i < n) {
    if ((mascaras[capacidad] & (BigInt(1) << BigInt(i))) !== BigInt(0)) {
        elegidos.push(i);
    }
    i = i + 1;
}

output(elegidos.join(" ") + "\n");
