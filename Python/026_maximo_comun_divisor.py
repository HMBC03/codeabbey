def gcd(a, b):
    x = a
    y = b
    while y != 0:
        aux = y
        y = x % y
        x = aux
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
    b = int(linea[1])

    g = gcd(a, b)
    l = a * b // g
    resultados.append("(" + str(g) + " " + str(l) + ")")
    i = i + 1

print(unir_textos(resultados, " "))
