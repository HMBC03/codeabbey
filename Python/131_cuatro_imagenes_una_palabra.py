def contar_letras(texto):
    conteo = {}
    i = 0
    while i < len(texto):
        c = texto[i]
        if c in conteo:
            conteo[c] = conteo[c] + 1
        else:
            conteo[c] = 1
        i = i + 1
    return conteo


def cargar_palabras():
    palabras_por_largo = {}
    archivo = open("words.txt")
    for linea in archivo:
        palabra = linea.strip()
        if len(palabra) > 0:
            conteo = contar_letras(palabra)
            largo = len(palabra)
            if largo in palabras_por_largo:
                palabras_por_largo[largo].append(conteo)
            else:
                palabras_por_largo[largo] = [conteo]
    archivo.close()
    return palabras_por_largo


def se_puede_formar(disponibles, necesarias):
    for letra in necesarias:
        if letra not in disponibles:
            return False
        if disponibles[letra] < necesarias[letra]:
            return False
    return True


def contar_posibles(palabras_por_largo, largo, disponibles):
    total = 0
    if largo in palabras_por_largo:
        lista = palabras_por_largo[largo]
        i = 0
        while i < len(lista):
            if se_puede_formar(disponibles, lista[i]):
                total = total + 1
            i = i + 1
    return total


def mostrar(resultado):
    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


palabras_por_largo = cargar_palabras()

linea = input().split()
while len(linea) == 0 or not linea[0].isdigit():
    linea = input().split()
cantidad = int(linea[0])

resultado = []
caso = 0
while caso < cantidad:
    datos = input().split()
    largo = int(datos[0])

    disponibles = {}
    j = 1
    while j < len(datos):
        parcial = contar_letras(datos[j])
        for letra in parcial:
            if letra in disponibles:
                disponibles[letra] = disponibles[letra] + parcial[letra]
            else:
                disponibles[letra] = parcial[letra]
        j = j + 1

    total = contar_posibles(palabras_por_largo, largo, disponibles)
    resultado.append(str(total))
    caso = caso + 1

mostrar(resultado)
