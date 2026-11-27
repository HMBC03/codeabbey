def contar_combinaciones(n, k):
    if k > n - k:
        k = n - k
    c = 1
    i = 1
    while i <= k:
        c = c * (n - k + i) // i
        i = i + 1
    return c


def mostrar(resultado):
    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


t = int(input())
resultado = []
caso = 0
while caso < t:
    datos = input().split()
    n = int(datos[0])
    k = int(datos[1])
    c = contar_combinaciones(n, k)
    resultado.append(str(c))
    caso = caso + 1

mostrar(resultado)
