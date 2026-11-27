lineas = []
while True:
    try:
        linea = input()
    except EOFError:
        break
    if linea.strip() != "":
        lineas.append(linea.strip())

partes = lineas[0].split()
n = len(partes)
estado = []
i = 0
while i < n:
    estado.append(int(partes[i]))
    i = i + 1

toggles = []
i = 0
while i < n:
    fila = []
    j = 0
    while j < n:
        fila.append(0)
        j = j + 1
    toggles.append(fila)
    i = i + 1

i = 1
while i <= n and i < len(lineas):
    partes = lineas[i].split(":")
    j = int(partes[0])
    resto = partes[1].split()
    k = 0
    while k < len(resto):
        e = int(resto[k])
        if toggles[j][e] == 0:
            toggles[j][e] = 1
        else:
            toggles[j][e] = 0
        k = k + 1
    i = i + 1

filas = []
e = 0
while e < n:
    fila = []
    j = 0
    while j < n:
        fila.append(toggles[j][e])
        j = j + 1
    fila.append(estado[e])
    filas.append(fila)
    e = e + 1

pivotes = []
rango = 0
col = 0
while col < n:
    p = -1
    i = rango
    while i < n:
        if filas[i][col] == 1:
            p = i
            break
        i = i + 1

    if p == -1:
        col = col + 1
        continue

    aux = filas[rango]
    filas[rango] = filas[p]
    filas[p] = aux

    i = 0
    while i < n:
        if i != rango and filas[i][col] == 1:
            k = 0
            while k <= n:
                filas[i][k] = (filas[i][k] + filas[rango][k]) % 2
                k = k + 1
        i = i + 1

    pivotes.append(col)
    rango = rango + 1
    col = col + 1

x = []
i = 0
while i < n:
    x.append(0)
    i = i + 1

i = 0
while i < len(pivotes):
    col = pivotes[i]
    x[col] = filas[i][n]
    i = i + 1

salida = []
j = 0
while j < n:
    if x[j] != 0:
        salida.append(str(j))
    j = j + 1

print(" ".join(salida))
