from math import sin, cos, radians

n = int(input())

tiempos = []
while len(tiempos) < n:
    datos = input().split()
    i = 0
    while i < len(datos):
        tiempos.append(datos[i])
        i = i + 1

resultado = []
i = 0
while i < n and i < len(tiempos):
    partes = tiempos[i].split(":")
    h = int(partes[0])
    m = int(partes[1])
    ah = radians((h % 12) * 30 + m * 0.5)
    am = radians(m * 6)
    resultado.append("%.8f" % (10 + 6 * sin(ah)))
    resultado.append("%.8f" % (10 + 6 * cos(ah)))
    resultado.append("%.8f" % (10 + 9 * sin(am)))
    resultado.append("%.8f" % (10 + 9 * cos(am)))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1
print(salida)
