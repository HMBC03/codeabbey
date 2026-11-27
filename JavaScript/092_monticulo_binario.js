function dividir(linea) {
    var partes = linea.split(/\s+/);
    var resultado = [];
    var i = 0;
    while (i < partes.length) {
        if (partes[i] != "") {
            resultado.push(partes[i]);
        }
        i = i + 1;
    }
    return resultado;
}

function insertar(heap, x) {
    heap.push(x);
    var i = heap.length - 1;
    while (i > 0) {
        var padre = Math.floor((i - 1) / 2);
        if (heap[padre] > heap[i]) {
            var aux = heap[padre];
            heap[padre] = heap[i];
            heap[i] = aux;
            i = padre;
        } else {
            break;
        }
    }
}

function extraer(heap) {
    var ultimo = heap.pop();
    if (heap.length == 0) {
        return;
    }
    heap[0] = ultimo;
    var i = 0;
    var tam = heap.length;
    while (true) {
        var izquierdo = 2 * i + 1;
        var derecho = 2 * i + 2;
        var menor = i;
        if (izquierdo < tam && heap[izquierdo] < heap[menor]) {
            menor = izquierdo;
        }
        if (derecho < tam && heap[derecho] < heap[menor]) {
            menor = derecho;
        }
        if (menor == i) {
            break;
        }
        var aux = heap[i];
        heap[i] = heap[menor];
        heap[menor] = aux;
        i = menor;
    }
}

var n = parseInt(input());
var comandos = [];
var linea = input();
var i = 0;
if (linea != null) {
    var datos = dividir(linea);
    while (i < datos.length) {
        comandos.push(parseInt(datos[i]));
        i = i + 1;
    }
}

while (comandos.length < n) {
    linea = input();
    if (linea == null) {
        break;
    }
    datos = dividir(linea);
    i = 0;
    while (i < datos.length) {
        comandos.push(parseInt(datos[i]));
        i = i + 1;
    }
}

var heap = [];
i = 0;
while (i < comandos.length) {
    var x = comandos[i];
    if (x > 0) {
        insertar(heap, x);
    } else {
        extraer(heap);
    }
    i = i + 1;
}

var salida = "";
i = 0;
while (i < heap.length) {
    if (i > 0) {
        salida = salida + " ";
    }
    salida = salida + String(heap[i]);
    i = i + 1;
}
output(salida + "\n");
