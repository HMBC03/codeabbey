def agregar(lista, valor):
    i = 0
    while i < len(lista):
        if lista[i] == valor:
            return
        i = i + 1
    lista.append(valor)


def ordenar(lista):
    i = 0
    while i < len(lista):
        j = 0
        while j < len(lista) - 1 - i:
            if lista[j] > lista[j + 1]:
                aux = lista[j]
                lista[j] = lista[j + 1]
                lista[j + 1] = aux
            j = j + 1
        i = i + 1


linea = input().split()
while len(linea) < 2 or not linea[0].isdigit():
    linea = input().split()
n = int(linea[0])
m = int(linea[1])

numeros = []
i = 2
while i < len(linea):
    numeros.append(linea[i])
    i = i + 1
while len(numeros) < 2 * m:
    linea = input().split()
    i = 0
    while i < len(linea):
        numeros.append(linea[i])
        i = i + 1

vecinos = []
i = 0
while i < n:
    vecinos.append([])
    i = i + 1

i = 0
while i < m:
    a = int(numeros[2 * i])
    b = int(numeros[2 * i + 1])
    agregar(vecinos[a], b)
    agregar(vecinos[b], a)
    i = i + 1

i = 0
while i < n:
    ordenar(vecinos[i])
    i = i + 1

visto = []
i = 0
while i < n:
    visto.append(None)
    i = i + 1
visto[0] = -1

cola = [0]
pos = 0
while pos < len(cola):
    actual = cola[pos]
    pos = pos + 1
    lista = vecinos[actual]
    j = 0
    while j < len(lista):
        v = lista[j]
        if visto[v] is None:
            visto[v] = actual
            cola.append(v)
        j = j + 1

salida = ""
i = 0
while i < n:
    if visto[i] is None:
        valor = -1
    else:
        valor = visto[i]
    if i > 0:
        salida = salida + " "
    salida = salida + str(valor)
    i = i + 1
print(salida)
