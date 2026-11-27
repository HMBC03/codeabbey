from math import sin, cos, radians

input()

x = 0.0
y = 0.0
linea = input()
while not linea.startswith("Dig"):
    palabras = linea.split()
    distancia = float(palabras[1])
    azimut = radians(float(palabras[len(palabras) - 1]))
    x = x + distancia * sin(azimut)
    y = y + distancia * cos(azimut)
    linea = input()

print(round(x), round(y))
