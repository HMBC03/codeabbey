def leer_lista():
    linea = input().split()
    lista = []
    i = 0
    while i < len(linea):
        lista.append(int(linea[i]))
        i = i + 1
    return lista


def ordenar_por_seleccion(a, n):
    resultado = []
    fin = n - 1
    while fin > 0:
        pos = 0
        i = 1
        while i <= fin:
            if a[i] > a[pos]:
                pos = i
            i = i + 1
        resultado.append(str(pos))
        aux = a[pos]
        a[pos] = a[fin]
        a[fin] = aux
        fin = fin - 1
    return resultado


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
a = leer_lista()
resultado = ordenar_por_seleccion(a, n)
mostrar(resultado)
