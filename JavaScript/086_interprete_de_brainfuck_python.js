function calcular_saltos(prog) {
    var saltos = [];
    var i = 0;
    while (i < prog.length) {
        saltos.push(-1);
        i = i + 1;
    }
    var pila = [];
    i = 0;
    while (i < prog.length) {
        if (prog[i] == "[") {
            pila.push(i);
        } else if (prog[i] == "]") {
            var j = pila.pop();
            saltos[i] = j;
            saltos[j] = i;
        }
        i = i + 1;
    }
    return saltos;
}

function obtener(cinta, p) {
    var valor = cinta[p];
    if (valor == undefined) {
        return 0;
    }
    return valor;
}

function interpretar(prog, nums, saltos) {
    var cinta = {};
    var p = 0;
    var ip = 0;
    var ni = 0;
    var out = [];
    while (ip < prog.length) {
        var c = prog[ip];
        if (c == ">") {
            p = p + 1;
        } else if (c == "<") {
            p = p - 1;
        } else if (c == "+") {
            var valor = obtener(cinta, p);
            cinta[p] = valor + 1;
        } else if (c == "-") {
            var valor2 = obtener(cinta, p);
            cinta[p] = valor2 - 1;
        } else if (c == ";") {
            if (ni < nums.length) {
                cinta[p] = nums[ni];
            } else {
                cinta[p] = 0;
            }
            ni = ni + 1;
        } else if (c == ":") {
            out.push(String(obtener(cinta, p)));
        } else if (c == ".") {
            out.push(String.fromCharCode(obtener(cinta, p)));
        } else if (c == ",") {
            if (ni < nums.length) {
                cinta[p] = nums[ni];
            } else {
                cinta[p] = 0;
            }
            ni = ni + 1;
        } else if (c == "[") {
            if (obtener(cinta, p) == 0) {
                ip = saltos[ip];
            }
        } else if (c == "]") {
            if (obtener(cinta, p) != 0) {
                ip = saltos[ip];
            }
        }
        ip = ip + 1;
    }
    return out;
}

var texto_programa = input();
if (texto_programa == null) {
    texto_programa = "";
}

var prog = "";
var i = 0;
while (i < texto_programa.length) {
    var c = texto_programa[i];
    if (c == "+" || c == "-" || c == "<" || c == ">" || c == "[" || c == "]" || c == "," || c == "." || c == ";" || c == ":") {
        prog = prog + c;
    }
    i = i + 1;
}

var nums = [];
var linea_nums = input();
if (linea_nums != null) {
    var datos = linea_nums.split(/\s+/);
    i = 0;
    while (i < datos.length) {
        if (datos[i] != "") {
            nums.push(parseInt(datos[i]));
        }
        i = i + 1;
    }
}

var saltos = calcular_saltos(prog);
var out = interpretar(prog, nums, saltos);

var salida = "";
i = 0;
while (i < out.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + out[i];
    i = i + 1;
}
output(salida + "\n");
