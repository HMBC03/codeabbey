import math


def evaluar(a, b, c, d, x):
    raiz = (x ** 3) ** 0.5
    f = a * x + b * raiz - c * math.exp(-x / 50) - d
    return f


def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


t = int(input())
resultados = []

i = 0
while i < t:
    linea = input().split()
    a = float(linea[0])
    b = float(linea[1])
    c = float(linea[2])
    d = float(linea[3])

    izq = 0.0
    der = 100.0
    j = 0
    while j < 100:
        x = (izq + der) / 2
        f = evaluar(a, b, c, d, x)
        if f < 0:
            izq = x
        else:
            der = x
        j = j + 1

    valor = (izq + der) / 2
    resultados.append("%.12f" % valor)
    i = i + 1

print(unir_textos(resultados, " "))
