def leer_lista():
    linea = input().split()
    lista = []
    i = 0
    while i < len(linea):
        lista.append(int(linea[i]))
        i = i + 1
    return lista


def ordenar_por_insercion(a, n):
    resultado = []
    i = 1
    while i < n:
        t = a[i]
        j = i - 1
        cont = 0
        while j >= 0 and a[j] > t:
            a[j + 1] = a[j]
            j = j - 1
            cont = cont + 1
        a[j + 1] = t
        resultado.append(str(cont))
        i = i + 1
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
resultado = ordenar_por_insercion(a, n)
mostrar(resultado)
