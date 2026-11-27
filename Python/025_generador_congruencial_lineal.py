def avanzar(a, c, m, x, k):
    j = 0
    while j < k:
        x = (a * x + c) % m
        j = j + 1
    return x


def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


n = int(input())
resultados = []

i = 0
while i < n:
    linea = input().split()
    a = int(linea[0])
    c = int(linea[1])
    m = int(linea[2])
    x = int(linea[3])
    k = int(linea[4])

    resultados.append(str(avanzar(a, c, m, x, k)))
    i = i + 1

print(unir_textos(resultados, " "))
