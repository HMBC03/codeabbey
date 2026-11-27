n = int(input())
respuestas = []

i = 0
while i < n:
    partes = input().split()
    x1 = int(partes[0])
    y1 = int(partes[1])
    x2 = int(partes[2])
    y2 = int(partes[3])
    x3 = int(partes[4])
    y3 = int(partes[5])

    doble_area = abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2))
    area = doble_area / 2
    respuestas.append(str(area))
    i = i + 1

salida = ""
i = 0
while i < len(respuestas):
    if i > 0:
        salida = salida + " "
    salida = salida + respuestas[i]
    i = i + 1
print(salida)
