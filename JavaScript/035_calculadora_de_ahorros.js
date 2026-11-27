function calcular_anos(s, r, p) {
    s = s * 100;
    r = r * 100;
    var anos = 0;
    while (s < r) {
        s = Math.floor(s * (100 + p) / 100);
        anos = anos + 1;
    }
    return anos;
}

var casos = parseInt(input());
var resultado = [];
var i = 0;
while (i < casos) {
    var linea = input().split(" ");
    var s = parseInt(linea[0]);
    var r = parseInt(linea[1]);
    var p = parseInt(linea[2]);
    var anos = calcular_anos(s, r, p);
    resultado.push(String(anos));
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
