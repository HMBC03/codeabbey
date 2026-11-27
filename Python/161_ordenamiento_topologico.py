def leer_datos():
    datos = []
    while True:
        try:
            linea = input()
        except EOFError:
            break
        partes = linea.split()
        i = 0
        while i < len(partes):
            datos.append(partes[i])
            i = i + 1
    return datos


datos = leer_datos()
n = int(datos[0])
nodos = []
adyacentes = {}
grados = {}

i = 0
while i < n:
    a = datos[1 + 2 * i]
    b = datos[2 + 2 * i]
    if a not in grados:
        grados[a] = 0
        adyacentes[a] = []
        nodos.append(a)
    if b not in grados:
        grados[b] = 0
        adyacentes[b] = []
        nodos.append(b)
    adyacentes[a].append(b)
    grados[b] = grados[b] + 1
    i = i + 1

cola = []
i = 0
while i < len(nodos):
    if grados[nodos[i]] == 0:
        cola.append(nodos[i])
    i = i + 1

orden = []
pos = 0
while pos < len(cola):
    u = cola[pos]
    pos = pos + 1
    orden.append(u)
    lista = adyacentes[u]
    j = 0
    while j < len(lista):
        v = lista[j]
        grados[v] = grados[v] - 1
        if grados[v] == 0:
            cola.append(v)
        j = j + 1

salida = ""
i = 0
while i < len(orden):
    if i > 0:
        salida = salida + " "
    salida = salida + orden[i]
    i = i + 1
print(salida)
