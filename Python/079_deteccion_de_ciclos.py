def raiz(padre, x):
    while padre[x] != x:
        padre[x] = padre[padre[x]]
        x = padre[x]
    return x


linea = input().split()
while len(linea) == 0 or not linea[0].isdigit():
    linea = input().split()
cantidad = int(linea[0])
res = []
caso = 0
while caso < cantidad:
    datos = input().split()
    while len(datos) == 0:
        datos = input().split()
    n = int(datos[0])
    caminos = datos[1:]
    while len(caminos) < n:
        caminos = caminos + input().split()
    padre = {}
    hay_ciclo = 0
    i = 0
    while i < n:
        camino = caminos[i]
        partes = camino.split("-")
        a = partes[0]
        b = partes[1]
        if a not in padre:
            padre[a] = a
        if b not in padre:
            padre[b] = b
        ra = raiz(padre, a)
        rb = raiz(padre, b)
        if ra == rb:
            hay_ciclo = 1
        else:
            padre[ra] = rb
        i = i + 1
    res.append(str(hay_ciclo))
    caso = caso + 1
print(" ".join(res))
