datos = input().split()
n = int(datos[0])
x = int(datos[1])

datos = input().split()
largos = []
i = 0
while i < len(datos):
    largos.append(int(datos[i]))
    i = i + 1

consonantes = "bcdfghjklmnprstvwxz"
vocales = "aeiou"

palabras = []
i = 0
while i < n and i < len(largos):
    largo = largos[i]
    palabra = ""
    j = 0
    while j < largo:
        x = (445 * x + 700001) % 2097152
        if j % 2 == 0:
            palabra = palabra + consonantes[x % 19]
        else:
            palabra = palabra + vocales[x % 5]
        j = j + 1
    palabras.append(palabra)
    i = i + 1

salida = ""
i = 0
while i < len(palabras):
    if i > 0:
        salida = salida + " "
    salida = salida + palabras[i]
    i = i + 1
print(salida)
