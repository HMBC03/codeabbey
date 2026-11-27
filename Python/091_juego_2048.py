def mover_izquierda(fila):
    fichas = []
    i = 0
    while i < len(fila):
        if fila[i] != 0:
            fichas.append(fila[i])
        i = i + 1

    nueva = []
    i = 0
    while i < len(fichas):
        if i + 1 < len(fichas) and fichas[i] == fichas[i + 1]:
            nueva.append(fichas[i] * 2)
            i = i + 2
        else:
            nueva.append(fichas[i])
            i = i + 1

    while len(nueva) < 4:
        nueva.append(0)
    return nueva


tablero = []
i = 0
while i < 4:
    datos = input().split()
    fila = []
    j = 0
    while j < 4:
        if datos[j].isdigit():
            fila.append(int(datos[j]))
        else:
            fila.append(0)
        j = j + 1
    tablero.append(fila)
    i = i + 1

movimientos = []
linea = input()
i = 0
while i < len(linea):
    c = linea[i]
    if c == "U" or c == "D" or c == "L" or c == "R":
        movimientos.append(c)
    i = i + 1

m = 0
while m < len(movimientos):
    orden = movimientos[m]
    lineas = []

    if orden == "L":
        r = 0
        while r < 4:
            fila = []
            c = 0
            while c < 4:
                fila.append(tablero[r][c])
                c = c + 1
            lineas.append(fila)
            r = r + 1
    elif orden == "R":
        r = 0
        while r < 4:
            fila = []
            c = 0
            while c < 4:
                fila.append(tablero[r][3 - c])
                c = c + 1
            lineas.append(fila)
            r = r + 1
    elif orden == "U":
        c = 0
        while c < 4:
            fila = []
            r = 0
            while r < 4:
                fila.append(tablero[r][c])
                r = r + 1
            lineas.append(fila)
            c = c + 1
    else:
        c = 0
        while c < 4:
            fila = []
            r = 0
            while r < 4:
                fila.append(tablero[3 - r][c])
                r = r + 1
            lineas.append(fila)
            c = c + 1

    nuevas = []
    i = 0
    while i < 4:
        nuevas.append(mover_izquierda(lineas[i]))
        i = i + 1

    if orden == "L":
        tablero = nuevas
    elif orden == "R":
        tablero = []
        r = 0
        while r < 4:
            fila = []
            c = 0
            while c < 4:
                fila.append(nuevas[r][3 - c])
                c = c + 1
            tablero.append(fila)
            r = r + 1
    elif orden == "U":
        tablero = []
        r = 0
        while r < 4:
            fila = []
            c = 0
            while c < 4:
                fila.append(nuevas[c][r])
                c = c + 1
            tablero.append(fila)
            r = r + 1
    else:
        tablero = []
        r = 0
        while r < 4:
            fila = []
            c = 0
            while c < 4:
                fila.append(nuevas[c][3 - r])
                c = c + 1
            tablero.append(fila)
            r = r + 1

    m = m + 1

fichas = []
r = 0
while r < 4:
    c = 0
    while c < 4:
        if tablero[r][c] != 0:
            fichas.append(tablero[r][c])
        c = c + 1
    r = r + 1

mayor = 0
i = 0
while i < len(fichas):
    if fichas[i] > mayor:
        mayor = fichas[i]
    i = i + 1

cuentas = []
valor = 2
while valor <= mayor:
    cont = 0
    i = 0
    while i < len(fichas):
        if fichas[i] == valor:
            cont = cont + 1
        i = i + 1
    cuentas.append(str(cont))
    valor = valor * 2

salida = ""
i = 0
while i < len(cuentas):
    if i > 0:
        salida = salida + " "
    salida = salida + cuentas[i]
    i = i + 1
print(salida)
