datos = input().split()
inicio = int(datos[0])
fin = int(datos[1])
n = fin - inicio + 1

sx = 0
sy = 0
sxy = 0
sxx = 0
i = 0
while i < n:
    partes = input().split()
    x = int(partes[1])
    y = int(partes[2])
    sx = sx + x
    sy = sy + y
    sxy = sxy + x * y
    sxx = sxx + x * x
    i = i + 1

k = (n * sxy - sx * sy) / (n * sxx - sx * sx)
b = (sy - k * sx) / n

print(format(k, ".10f"), format(b, ".10f"))
