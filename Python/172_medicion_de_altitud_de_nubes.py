import math

n = int(input())

resultado = []
i = 0
while i < n:
    partes = input().split()
    d = float(partes[0])
    a = float(partes[1])
    b = float(partes[2])

    ta = math.tan(math.radians(a))
    tb = math.tan(math.radians(b))
    h = d * ta * tb / (tb - ta)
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
