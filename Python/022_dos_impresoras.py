def calcular_tiempo(x, y, n):
    if x < y:
        menor = x
    else:
        menor = y

    bajo = 0
    alto = menor * n
    respuesta = alto

    while bajo <= alto:
        medio = (bajo + alto) // 2
        paginas = medio // x + medio // y
        if paginas >= n:
            respuesta = medio
            alto = medio - 1
        else:
            bajo = medio + 1

    return respuesta


def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


casos = int(input())
respuestas = []

i = 0
while i < casos:
    linea = input().split()
    x = int(linea[0])
    y = int(linea[1])
    n = int(linea[2])

    respuestas.append(str(calcular_tiempo(x, y, n)))
    i = i + 1

print(unir_textos(respuestas, " "))
