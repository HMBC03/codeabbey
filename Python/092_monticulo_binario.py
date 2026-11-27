def insertar(heap, x):
    heap.append(x)
    i = len(heap) - 1
    while i > 0:
        padre = (i - 1) // 2
        if heap[padre] > heap[i]:
            aux = heap[padre]
            heap[padre] = heap[i]
            heap[i] = aux
            i = padre
        else:
            break


def extraer(heap):
    ultimo = heap.pop()
    if len(heap) == 0:
        return
    heap[0] = ultimo
    i = 0
    tam = len(heap)
    while True:
        izquierdo = 2 * i + 1
        derecho = 2 * i + 2
        menor = i
        if izquierdo < tam and heap[izquierdo] < heap[menor]:
            menor = izquierdo
        if derecho < tam and heap[derecho] < heap[menor]:
            menor = derecho
        if menor == i:
            break
        aux = heap[i]
        heap[i] = heap[menor]
        heap[menor] = aux
        i = menor


n = int(input())
datos = input().split()
comandos = []
i = 0
while i < len(datos):
    comandos.append(int(datos[i]))
    i = i + 1

while len(comandos) < n:
    datos = input().split()
    i = 0
    while i < len(datos):
        comandos.append(int(datos[i]))
        i = i + 1

heap = []
i = 0
while i < len(comandos):
    x = comandos[i]
    if x > 0:
        insertar(heap, x)
    else:
        extraer(heap)
    i = i + 1

salida = ""
i = 0
while i < len(heap):
    if i > 0:
        salida = salida + " "
    salida = salida + str(heap[i])
    i = i + 1
print(salida)
