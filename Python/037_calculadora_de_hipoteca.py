def calcular_cuota(p, r, l):
    r = r / 12 / 100
    f = (1 + r) ** l
    m = p * r * f / (f - 1)

    entero = int(m)
    if m > entero:
        entero = entero + 1

    return entero


linea = input().split()
p = float(linea[0])
r = float(linea[1])
l = float(linea[2])
l = int(l)

print(calcular_cuota(p, r, l))
