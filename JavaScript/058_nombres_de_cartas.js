var suits = ["Clubs", "Spades", "Diamonds", "Hearts"];
var ranks = ["2", "3", "4", "5", "6", "7", "8", "9", "10",
             "Jack", "Queen", "King", "Ace"];

var n = parseInt(input());
var valores = input().trim().split(/\s+/);

var resultado = "";
var i = 0;
while (i < n) {
    if (i >= valores.length) {
        break;
    }
    var v = parseInt(valores[i]);
    var rango = v % 13;
    var palo = Math.floor(v / 13);
    if (i > 0) {
        resultado = resultado + " ";
    }
    resultado = resultado + ranks[rango] + "-of-" + suits[palo];
    i = i + 1;
}

output(resultado + "\n");
