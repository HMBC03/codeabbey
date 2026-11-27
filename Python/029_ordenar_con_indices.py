def ordenar_pares(pares):
    i = 0
    while i < len(pares) - 1:
        j = 0
        while j < len(pares) - 1 - i:
            if pares[j][0] > pares[j + 1][0]:
                aux = pares[j]
                pares[j] = pares[j + 1]
                pares[j + 1] = aux
            j = j + 1
        i = i + 1
    return pares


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
linea = input().split()

valores = []
i = 0
while i < len(linea):
    valores.append(int(linea[i]))
    i = i + 1

pares = []
i = 0
while i < n:
    pares.append([valores[i], i + 1])
    i = i + 1

pares = ordenar_pares(pares)

indices = []
i = 0
while i < len(pares):
    indices.append(str(pares[i][1]))
    i = i + 1

print(unir_textos(indices, " "))
