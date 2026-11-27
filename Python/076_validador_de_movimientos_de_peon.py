def tablero_inicial():
    tablero = {}
    piezas = "rnbqkbnr"
    c = 0
    while c < 8:
        pieza = piezas[c]
        tablero[(c, 0)] = pieza.upper()
        tablero[(c, 1)] = "P"
        tablero[(c, 6)] = "p"
        tablero[(c, 7)] = pieza
        c = c + 1
    return tablero


def peon_valido(tablero, origen, destino, blanca):
    c1 = origen[0]
    r1 = origen[1]
    c2 = destino[0]
    r2 = destino[1]
    if blanca:
        paso = 1
        fila_inicial = 1
    else:
        paso = -1
        fila_inicial = 6
    dc = c2 - c1
    dr = r2 - r1
    if destino in tablero:
        objetivo = tablero[destino]
    else:
        objetivo = None
    if dc == 0:
        if objetivo is not None:
            return False
        if dr == paso:
            return True
        if dr == 2 * paso and r1 == fila_inicial:
            if (c1, r1 + paso) not in tablero:
                return True
        return False
    if dc == 1 or dc == -1:
        if dr == paso:
            if objetivo is not None and objetivo.isupper() != blanca:
                return True
    return False


def primer_error(movimientos):
    tablero = tablero_inicial()
    turno_blanco = True
    i = 0
    while i < len(movimientos):
        mov = movimientos[i]
        c1 = ord(mov[0]) - 97
        r1 = int(mov[1]) - 1
        c2 = ord(mov[2]) - 97
        r2 = int(mov[3]) - 1
        origen = (c1, r1)
        destino = (c2, r2)
        if origen in tablero:
            pieza = tablero[origen]
        else:
            pieza = None
        if pieza is None or pieza.isupper() != turno_blanco:
            return i + 1
        if pieza.lower() == "p":
            if not peon_valido(tablero, origen, destino, turno_blanco):
                return i + 1
        del tablero[origen]
        tablero[destino] = pieza
        turno_blanco = not turno_blanco
        i = i + 1
    return 0


def leer_linea():
    linea = input().strip()
    while linea == "":
        linea = input().strip()
    return linea


linea = leer_linea()
while not linea.isdigit():
    linea = leer_linea()
cantidad = int(linea)
res = []
caso = 0
while caso < cantidad:
    movimientos = leer_linea().split()
    res.append(str(primer_error(movimientos)))
    caso = caso + 1
print(" ".join(res))
