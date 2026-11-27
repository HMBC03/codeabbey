def leer_linea():
    linea = input().strip()
    while linea == "":
        linea = input().strip()
    return linea

linea = leer_linea()
while linea.isdigit() == False:
    linea = leer_linea()
cantidad_caminos = int(linea)

vecinos = {}
i = 0
while i < cantidad_caminos:
    partes = leer_linea().split("-")
    a = partes[0].strip()
    b = partes[1].strip()
    if a in vecinos:
        vecinos[a].append(b)
    else:
        vecinos[a] = [b]
    if b in vecinos:
        vecinos[b].append(a)
    else:
        vecinos[b] = [a]
    i = i + 1

cantidad_rutas = int(leer_linea())
SIN_RUTA = 10000000
distancias = {}

def distancias_desde(origen):
    dist = {}
    dist[origen] = 0
    cola = [origen]
    cabeza = 0
    while cabeza < len(cola):
        actual = cola[cabeza]
        cabeza = cabeza + 1
        if actual in vecinos:
            lista = vecinos[actual]
        else:
            lista = []
        j = 0
        while j < len(lista):
            v = lista[j]
            if v not in dist:
                dist[v] = dist[actual] + 1
                cola.append(v)
            j = j + 1
    return dist

resultados = []
i = 0
while i < cantidad_rutas:
    partes = leer_linea().split("-")
    origen = partes[0].strip()
    destino = partes[1].strip()
    if origen not in distancias:
        distancias[origen] = distancias_desde(origen)
    if destino in distancias[origen]:
        res = distancias[origen][destino]
    else:
        res = SIN_RUTA
    resultados.append(str(res))
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1
print(salida)
