def contar_letras(texto):
    conteo = {}
    i = 0
    while i < len(texto):
        letra = texto[i]
        if letra in conteo:
            conteo[letra] = conteo[letra] + 1
        else:
            conteo[letra] = 1
        i = i + 1
    return conteo


palabras_por_largo = {}
archivo = open("words.txt")
linea = archivo.readline()
while linea != "":
    palabra = linea.strip()
    if palabra != "":
        largo = len(palabra)
        conteo = contar_letras(palabra)
        if largo in palabras_por_largo:
            lista = palabras_por_largo[largo]
        else:
            lista = []
            palabras_por_largo[largo] = lista
        lista.append(conteo)
    linea = archivo.readline()
archivo.close()

linea = input().split()
while len(linea) == 0 or linea[0].isdigit() == False:
    linea = input().split()
cantidad = int(linea[0])

resultados = []
caso = 0
while caso < cantidad:
    datos = input().split()
    largo = int(datos[0])
    texto = ""
    i = 1
    while i < len(datos):
        texto = texto + datos[i]
        i = i + 1
    disponibles = contar_letras(texto)
    total = 0
    if largo in palabras_por_largo:
        lista = palabras_por_largo[largo]
        p = 0
        while p < len(lista):
            necesarias = lista[p]
            sirve = True
            for letra in necesarias:
                if letra not in disponibles:
                    sirve = False
                else:
                    if disponibles[letra] < necesarias[letra]:
                        sirve = False
            if sirve == True:
                total = total + 1
            p = p + 1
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
