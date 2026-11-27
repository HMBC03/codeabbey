def luhn_valido(numero):
    total = 0
    i = 0
    while i < len(numero):
        posicion = len(numero) - 1 - i
        d = int(numero[posicion])
        if i % 2 == 1:
            d = d * 2
            if d > 9:
                d = d - 9
        total = total + d
        i = i + 1
    if total % 10 == 0:
        return True
    else:
        return False


def reemplazar_interrogaciones(texto, digito):
    nuevo = ""
    i = 0
    while i < len(texto):
        if texto[i] == "?":
            nuevo = nuevo + digito
        else:
            nuevo = nuevo + texto[i]
        i = i + 1
    return nuevo


def intercambiar(texto, posicion):
    lista = []
    i = 0
    while i < len(texto):
        lista.append(texto[i])
        i = i + 1
    aux = lista[posicion]
    lista[posicion] = lista[posicion + 1]
    lista[posicion + 1] = aux
    nuevo = ""
    i = 0
    while i < len(lista):
        nuevo = nuevo + lista[i]
        i = i + 1
    return nuevo


n = int(input())
resultado = []
i = 0
while i < n:
    tarjeta = input().strip()
    if "?" in tarjeta:
        d = 0
        while d <= 9:
            candidata = reemplazar_interrogaciones(tarjeta, str(d))
            if luhn_valido(candidata):
                resultado.append(candidata)
                break
            d = d + 1
    else:
        j = 0
        while j < 15:
            candidata = intercambiar(tarjeta, j)
            if luhn_valido(candidata):
                resultado.append(candidata)
                break
            j = j + 1
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1
print(salida)
