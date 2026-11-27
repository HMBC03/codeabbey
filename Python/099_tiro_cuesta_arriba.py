import math


def altura(x, tn, k):
    return x * tn - k * x * x


datos = []
while True:
    try:
        linea = input()
    except EOFError:
        break
    partes = linea.split()
    i = 0
    while i < len(partes):
        datos.append(partes[i])
        i = i + 1

g = 9.81
pos = 0
res = []
caso = 0
while caso < 3:
    h = []
    i = 0
    while i < 40:
        h.append(int(datos[pos]))
        pos = pos + 1
        i = i + 1

    tiro = 0
    while tiro < 3:
        v = float(datos[pos])
        a = math.radians(float(datos[pos + 1]))
        pos = pos + 2
        tn = math.tan(a)
        k = g / (2 * v * v * math.cos(a) ** 2)
        golpe = None

        i = 0
        while i < 40:
            altura_pilar = 4 * h[i]
            x0 = 4 * i
            x1 = 4 * i + 4

            if i > 0:
                altura_x0 = altura(x0, tn, k)
                if altura_x0 <= altura_pilar:
                    golpe = x0
                    break

            d = tn * tn - 4 * k * altura_pilar
            if d >= 0:
                xr = (tn + math.sqrt(d)) / (2 * k)
                if x0 <= xr and xr < x1:
                    golpe = xr
                    break

            i = i + 1

        res.append(str(int(math.floor(golpe))))
        tiro = tiro + 1
    caso = caso + 1

print(" ".join(res))
