t = int(input())
datos = input().split()
divisores = []
i = 0
while i < len(datos):
    divisores.append(int(datos[i]))
    i = i + 1

resultado = []
i = 0
while i < t and i < len(divisores):
    m = divisores[i]
    a = 0
    b = 1
    posicion = 1
    while b % m != 0:
        aux = (a + b) % m
        a = b
        b = aux
        posicion = posicion + 1
    resultado.append(str(posicion))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1
print(salida)
