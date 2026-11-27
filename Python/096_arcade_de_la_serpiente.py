lineas = []
while True:
    try:
        linea = input()
    except EOFError:
        break
    lineas.append(linea)

grid = []
i = 0
while i < 13:
    grid.append(lineas[i].split())
    i = i + 1

movimientos = lineas[13].split()

comida = []
y = 0
while y < 13:
    x = 0
    while x < 21:
        if grid[y][x] == "$":
            comida.append((x, y))
        x = x + 1
    y = y + 1

serpiente = [(0, 0), (1, 0), (2, 0)]
cuerpo = [(0, 0), (1, 0), (2, 0)]
dx = 1
dy = 0
pasos = 0
res = None

i = 0
while i < len(movimientos):
    token = movimientos[i]
    if token == "U":
        dx = 0
        dy = -1
    elif token == "D":
        dx = 0
        dy = 1
    elif token == "L":
        dx = -1
        dy = 0
    elif token == "R":
        dx = 1
        dy = 0
    else:
        veces = int(token)
        j = 0
        while j < veces:
            cabeza = serpiente[len(serpiente) - 1]
            nx = cabeza[0] + dx
            ny = cabeza[1] + dy
            pasos = pasos + 1

            lugar = -1
            k = 0
            while k < len(comida):
                if comida[k][0] == nx and comida[k][1] == ny:
                    lugar = k
                    break
                k = k + 1

            if lugar >= 0:
                comida.pop(lugar)
            else:
                cola = serpiente.pop(0)
                k = 0
                while k < len(cuerpo):
                    if cuerpo[k][0] == cola[0] and cuerpo[k][1] == cola[1]:
                        cuerpo.pop(k)
                        break
                    k = k + 1

            choca = False
            k = 0
            while k < len(cuerpo):
                if cuerpo[k][0] == nx and cuerpo[k][1] == ny:
                    choca = True
                    break
                k = k + 1

            if choca:
                res = (nx, ny, pasos)
                break

            serpiente.append((nx, ny))
            cuerpo.append((nx, ny))
            j = j + 1

    if res is not None:
        break
    i = i + 1

print(res[0], res[1], res[2])
