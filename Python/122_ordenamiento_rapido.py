def leer_arreglo():
    linea = input().split()
    arreglo = []
    i = 0
    while i < len(linea):
        arreglo.append(int(linea[i]))
        i = i + 1
    return arreglo


def particionar(arr, izq, der):
    lt = izq
    rt = der
    direccion = 1
    pivote = arr[izq]
    while lt < rt:
        if direccion == 1:
            if arr[rt] > pivote:
                rt = rt - 1
            else:
                arr[lt] = arr[rt]
                lt = lt + 1
                direccion = 0
        else:
            if arr[lt] < pivote:
                lt = lt + 1
            else:
                arr[rt] = arr[lt]
                rt = rt - 1
                direccion = 1
    arr[lt] = pivote
    return lt


def quicksort(arr, izq, der):
    llamadas = []
    pila = []
    pila.append([izq, der])
    while len(pila) > 0:
        rango = pila.pop()
        inicio = rango[0]
        fin = rango[1]
        llamadas.append(str(inicio) + "-" + str(fin))
        pos = particionar(arr, inicio, fin)
        if fin - pos > 1:
            pila.append([pos + 1, fin])
        if pos - inicio > 1:
            pila.append([inicio, pos - 1])
    return llamadas


def mostrar(resultado):
    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


n = int(input())
arreglo = leer_arreglo()
llamadas = quicksort(arreglo, 0, n - 1)
mostrar(llamadas)
