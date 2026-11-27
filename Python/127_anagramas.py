def ordenar_letras(palabra):
    letras = []
    i = 0
    while i < len(palabra):
        letras.append(palabra[i])
        i = i + 1

    i = 0
    while i < len(letras):
        j = 0
        while j < len(letras) - 1 - i:
            if letras[j] > letras[j + 1]:
                aux = letras[j]
                letras[j] = letras[j + 1]
                letras[j + 1] = aux
            j = j + 1
        i = i + 1

    clave = ""
    i = 0
    while i < len(letras):
        clave = clave + letras[i]
        i = i + 1
    return clave


def cargar_palabras():
    palabras = {}
    archivo = open("words.txt")
    for linea in archivo:
        palabra = linea.strip()
        clave = ordenar_letras(palabra)
        if clave in palabras:
            lista = palabras[clave]
            existe = False
            i = 0
            while i < len(lista):
                if lista[i] == palabra:
                    existe = True
                i = i + 1
            if not existe:
                lista.append(palabra)
        else:
            palabras[clave] = [palabra]
    archivo.close()
    return palabras


def contar_anagramas(palabras, palabra):
    clave = ordenar_letras(palabra)
    cont = 0
    if clave in palabras:
        lista = palabras[clave]
        i = 0
        while i < len(lista):
            if lista[i] != palabra:
                cont = cont + 1
            i = i + 1
    return cont


def mostrar(resultado):
    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


cantidad = int(input())
palabras = cargar_palabras()
resultado = []
i = 0
while i < cantidad:
    palabra = input().strip()
    cont = contar_anagramas(palabras, palabra)
    resultado.append(str(cont))
    i = i + 1
mostrar(resultado)
