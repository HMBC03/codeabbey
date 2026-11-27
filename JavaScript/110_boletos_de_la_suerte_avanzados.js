var linea = input().trim().split(" ");
var n = parseInt(linea[0]);
var b = parseInt(linea[1]);

var mitad = n / 2;
var maximo = (b - 1) * mitad;

var conteo = [];
var i = 0;
while (i <= maximo) {
    conteo.push(BigInt(0));
    i = i + 1;
}
conteo[0] = BigInt(1);

var pos = 0;
while (pos < mitad) {
    var nuevo = [];
    i = 0;
    while (i <= maximo) {
        nuevo.push(BigInt(0));
        i = i + 1;
    }
    var suma = 0;
    while (suma <= maximo) {
        if (conteo[suma] !== BigInt(0)) {
            var digito = 0;
            while (digito < b && suma + digito <= maximo) {
                nuevo[suma + digito] = nuevo[suma + digito] + conteo[suma];
                digito = digito + 1;
            }
        }
        suma = suma + 1;
    }
    conteo = nuevo;
    pos = pos + 1;
}

var total = BigInt(0);
i = 0;
while (i <= maximo) {
    total = total + conteo[i] * conteo[i];
    i = i + 1;
}

output(String(total) + "\n");
