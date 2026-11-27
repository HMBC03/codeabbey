def crear_mazo(rangos, palos):
    mazo = []
    i = 0
    while i < len(palos):
        p = palos[i]
        j = 0
        while j < len(rangos):
            r = rangos[j]
            mazo.append(p + r)
            j = j + 1
        i = i + 1
    return mazo


def barajar(mazo, numeros):
    i = 0
    while i < 52:
        j = numeros[i] % 52
        aux = mazo[i]
        mazo[i] = mazo[j]
        mazo[j] = aux
        i = i + 1
    return mazo


def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


rangos = "A23456789TJQK"
palos = "CDHS"
mazo = crear_mazo(rangos, palos)

numeros = []
while len(numeros) < 52:
    partes = input().split()
    j = 0
    while j < len(partes):
        numeros.append(int(partes[j]))
        j = j + 1

mazo = barajar(mazo, numeros)
print(unir_textos(mazo, " "))
