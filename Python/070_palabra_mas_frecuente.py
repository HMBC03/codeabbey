semilla = int(input())

A = 445
C = 700001
M = 2097152

consonantes = "bcdfghjklmnprstvwxz"
vocales = "aeiou"

x = semilla
conteo = {}
i = 0
while i < 900000:
    palabra = ""
    j = 0
    while j < 6:
        x = (A * x + C) % M
        if j % 2 == 0:
            palabra = palabra + consonantes[x % 19]
        else:
            palabra = palabra + vocales[x % 5]
        j = j + 1
    if palabra in conteo:
        conteo[palabra] = conteo[palabra] + 1
    else:
        conteo[palabra] = 1
    i = i + 1

mejor = ""
mejor_cantidad = -1
for palabra in conteo:
    if conteo[palabra] > mejor_cantidad:
        mejor_cantidad = conteo[palabra]
        mejor = palabra
print(mejor)
