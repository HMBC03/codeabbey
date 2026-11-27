n = int(input())
puntos_x = []
puntos_y = []

i = 0
while i < n:
    partes = input().split()
    x = int(partes[0])
    y = int(partes[1])
    puntos_x.append(x)
    puntos_y.append(y)
    i = i + 1

suma = 0
i = 0
while i < n:
    j = (i + 1) % n
    x1 = puntos_x[i]
    y1 = puntos_y[i]
    x2 = puntos_x[j]
    y2 = puntos_y[j]
    suma = suma + x1 * y2 - x2 * y1
    i = i + 1

print(abs(suma) / 2)
