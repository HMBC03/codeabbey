datos = input().split()
while len(datos) < 3:
    linea = input().split()
    i = 0
    while i < len(linea):
        datos.append(linea[i])
        i = i + 1

n = int(datos[0])
x = int(datos[1])
s = int(datos[2])

A = 445
C = 700001
M = 2097152

aristas_a = []
aristas_b = []
aristas_p = []


def siguiente():
    global x
    x = (A * x + C) % M
    return x % n + 1


def agregar_arista(i, v, d):
    if v == i:
        return
    a = i
    b = v
    if a > b:
        aux = a
        a = b
        b = aux
    k = 0
    while k < len(aristas_a):
        if aristas_a[k] == a and aristas_b[k] == b:
            return
        k = k + 1
    aristas_a.append(a)
    aristas_b.append(b)
    aristas_p.append(d)


i = 1
while i <= n:
    v1 = siguiente()
    d1 = siguiente()
    v2 = siguiente()
    d2 = siguiente()
    agregar_arista(i, v1, d1)
    agregar_arista(i, v2, d2)
    i = i + 1

adj = []
i = 0
while i <= n:
    adj.append([])
    i = i + 1

k = 0
while k < len(aristas_a):
    a = aristas_a[k]
    b = aristas_b[k]
    p = aristas_p[k]
    adj[a].append([b, p])
    adj[b].append([a, p])
    k = k + 1

infinito = float("inf")
dist = []
hecho = []
i = 0
while i <= n:
    dist.append(infinito)
    hecho.append(False)
    i = i + 1
dist[s] = 0

cont = 0
while cont < n:
    u = -1
    i = 1
    while i <= n:
        if hecho[i] == False:
            if u == -1:
                u = i
            elif dist[i] < dist[u]:
                u = i
        i = i + 1
    if u == -1:
        break
    if dist[u] == infinito:
        break
    hecho[u] = True
    lista = adj[u]
    k = 0
    while k < len(lista):
        v = lista[k][0]
        p = lista[k][1]
        if dist[u] + p < dist[v]:
            dist[v] = dist[u] + p
        k = k + 1
    cont = cont + 1

salida = ""
i = 1
while i <= n:
    if i > 1:
        salida = salida + " "
    salida = salida + str(dist[i])
    i = i + 1
print(salida)
