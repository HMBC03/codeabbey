import math

n = int(input())

resultado = []
i = 0
while i < n:
    partes = input().split()
    d = float(partes[0])
    b = float(partes[1])

    angulo = math.radians(b - 90)
    h = d * math.tan(angulo)
    valor = round(h)

    resultado.append(str(valor))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1

print(salida)
