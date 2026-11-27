datos = []
while True:
    try:
        linea = input()
    except EOFError:
        break
    partes = linea.split()
    j = 0
    while j < len(partes):
        datos.append(partes[j])
        j = j + 1
t = int(datos[0])
res = ""
i = 0
while i < t:
    x1 = int(datos[1 + 4 * i])
    y1 = int(datos[2 + 4 * i])
    x2 = int(datos[3 + 4 * i])
    y2 = int(datos[4 + 4 * i])
    a = (y2 - y1) // (x2 - x1)
    b = y1 - a * x1
    if i > 0:
        res = res + " "
    res = res + "(" + str(a) + " " + str(b) + ")"
    i = i + 1
print(res)
