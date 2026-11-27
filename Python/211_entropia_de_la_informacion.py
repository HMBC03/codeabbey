import math

linea = input().strip()
while not linea.isdigit():
    linea = input().strip()
cantidad = int(linea)

resultados = []
i = 0
while i < cantidad:
    mensaje = input().rstrip("\r\n")
    total = len(mensaje)

    frecuencias = {}
    j = 0
    while j < len(mensaje):
        letra = mensaje[j]
        if letra in frecuencias:
            frecuencias[letra] = frecuencias[letra] + 1
        else:
            frecuencias[letra] = 1
        j = j + 1

    entropia = 0.0
    for letra in frecuencias:
        veces = frecuencias[letra]
        p = veces / total
        entropia = entropia - p * math.log2(p)

    resultados.append(format(entropia, ".10f"))
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1

print(salida)
