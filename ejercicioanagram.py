def ordenar_letras(palabra):
    letras = []
    i = 0
    while i < len(palabra):
        letras.append(palabra[i])
        i = i + 1
    i = 0
    while i < len(letras):
        j = 0
        while j < len(letras) - 1:
            if letras[j] > letras[j + 1]:
                aux = letras[j]
                letras[j] = letras[j + 1]
                letras[j + 1] = aux
            j = j + 1
        i = i + 1
    resultado = ""
    i = 0
    while i < len(letras):
        resultado = resultado + letras[i]
        i = i + 1
    return resultado


grupos = {}
archivo = open("words.txt")
linea = archivo.readline()
while linea != "":
    palabra = linea.strip()
    if palabra != "":
        clave = ordenar_letras(palabra)
        if clave in grupos:
            lista = grupos[clave]
        else:
            lista = []
            grupos[clave] = lista
        ya_esta = False
        i = 0
        while i < len(lista):
            if lista[i] == palabra:
                ya_esta = True
            i = i + 1
        if ya_esta == False:
            lista.append(palabra)
    linea = archivo.readline()
archivo.close()

cantidad = int(input())
resultados = []
caso = 0
while caso < cantidad:
    palabra = input().strip()
    clave = ordenar_letras(palabra)
    total = 0
    if clave in grupos:
        lista = grupos[clave]
        i = 0
        while i < len(lista):
            if lista[i] != palabra:
                total = total + 1
            i = i + 1
    resultados.append(total)
    caso = caso + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + str(resultados[i])
    i = i + 1
print(salida)
