def sumar_cuadrados(datos):
    total = 0
    i = 0
    while i < len(datos):
        x = int(datos[i])
        total = total + x * x
        i = i + 1
    return total


t = int(input())
resultado = []
i = 0
while i < t:
    datos = input().split()
    resultado.append(str(sumar_cuadrados(datos)))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1
print(salida)
