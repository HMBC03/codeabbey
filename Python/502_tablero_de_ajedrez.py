datos = []
while len(datos) < 5:
    partes = input().split()
    i = 0
    while i < len(partes):
        datos.append(partes[i])
        i = i + 1

cw = int(datos[0])
ch = int(datos[1])
n = int(datos[2])
bh = int(datos[3])
bv = int(datos[4])

ancho_total = n * cw + 2 * bh
borde_vertical = "-" * ancho_total

lineas = []

i = 0
while i < bv:
    lineas.append(borde_vertical)
    i = i + 1

fila = 0
while fila < n:
    linea = "-" * bh

    col = 0
    while col < n:
        if ((n - 1 - fila) + col) % 2 == 0:
            negra = True
        else:
            negra = False

        if negra:
            linea = linea + "X" * cw
        else:
            linea = linea + " " * cw

        col = col + 1

    linea = linea + "-" * bh

    repeticion = 0
    while repeticion < ch:
        lineas.append(linea)
        repeticion = repeticion + 1

    fila = fila + 1

i = 0
while i < bv:
    lineas.append(borde_vertical)
    i = i + 1

print("\n".join(lineas))
