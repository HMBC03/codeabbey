from math import cos, sin, pi

t = int(input())
resultado = []
i = 0
while i < t:
    texto = input().strip()
    x = 0.0
    y = 0.0
    j = 0
    while j < len(texto):
        c = texto[j]
        indice = ord(c) - ord("A")
        angulo = indice * pi / 3
        x = x + cos(angulo)
        y = y + sin(angulo)
        j = j + 1
    distancia = (x * x + y * y) ** 0.5
    resultado.append("%.10f" % distancia)
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1
print(salida)
