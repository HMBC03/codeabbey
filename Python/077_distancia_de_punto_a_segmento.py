n = int(input())
res = []
caso = 0
while caso < n:
    datos = input().split()
    x1 = float(datos[0])
    y1 = float(datos[1])
    x2 = float(datos[2])
    y2 = float(datos[3])
    xp = float(datos[4])
    yp = float(datos[5])
    dx = x2 - x1
    dy = y2 - y1
    largo2 = dx * dx + dy * dy
    if largo2 == 0:
        t = 0.0
    else:
        t = ((xp - x1) * dx + (yp - y1) * dy) / largo2
        if t < 0:
            t = 0.0
        if t > 1:
            t = 1.0
    cx = x1 + t * dx
    cy = y1 + t * dy
    distancia = ((xp - cx) * (xp - cx) + (yp - cy) * (yp - cy)) ** 0.5
    res.append("%.9f" % distancia)
    caso = caso + 1
print(" ".join(res))
