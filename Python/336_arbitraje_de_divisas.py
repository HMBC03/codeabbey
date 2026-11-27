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

n = int(datos[0])
m = int(datos[1])

nombres = []
aristas = []

i = 0
while i < m:
    a = datos[2 + 3 * i]
    b = datos[3 + 3 * i]
    r = float(datos[4 + 3 * i])

    ia = -1
    j = 0
    while j < len(nombres):
        if nombres[j] == a:
            ia = j
        j = j + 1
    if ia == -1:
        ia = len(nombres)
        nombres.append(a)

    ib = -1
    j = 0
    while j < len(nombres):
        if nombres[j] == b:
            ib = j
        j = j + 1
    if ib == -1:
        ib = len(nombres)
        nombres.append(b)

    aristas.append([ia, ib, r])
    i = i + 1

k = len(nombres)

distancias = []
predecesores = []
i = 0
while i < k:
    distancias.append(1.0)
    predecesores.append(-1)
    i = i + 1

x = -1
paso = 0
while paso < k:
    x = -1
    i = 0
    while i < len(aristas):
        u = aristas[i][0]
        v = aristas[i][1]
        r = aristas[i][2]
        if distancias[u] * r > distancias[v] * (1.0 + 1e-12):
            distancias[v] = distancias[u] * r
            predecesores[v] = u
            x = v
        i = i + 1
    if x == -1:
        break
    paso = paso + 1

if x != -1:
    i = 0
    while i < k:
        x = predecesores[x]
        i = i + 1

    ciclo = [x]
    y = predecesores[x]
    while y != x:
        ciclo.append(y)
        y = predecesores[y]

    inicio = 0
    fin = len(ciclo) - 1
    while inicio < fin:
        aux = ciclo[inicio]
        ciclo[inicio] = ciclo[fin]
        ciclo[fin] = aux
        inicio = inicio + 1
        fin = fin - 1

    ciclo.append(ciclo[0])

    salida = ""
    i = 0
    while i < len(ciclo):
        if i > 0:
            salida = salida + " "
        salida = salida + nombres[ciclo[i]]
        i = i + 1

    print(salida)
