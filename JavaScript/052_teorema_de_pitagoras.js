var casos = parseInt(input());

var i = 0;
while (i < casos) {
    var lados = input().trim().split(/\s+/);
    var a = parseInt(lados[0]);
    var b = parseInt(lados[1]);
    var h = parseInt(lados[2]);

    var a2 = a * a;
    var b2 = b * b;
    var h2 = h * h;

    if (a2 + b2 == h2) {
        output("R" + "  " + "\n");
    } else {
        if (a2 + b2 < h2) {
            output("O" + "  " + "\n");
        } else {
            output("A" + "  " + "\n");
        }
    }
    i = i + 1;
}
