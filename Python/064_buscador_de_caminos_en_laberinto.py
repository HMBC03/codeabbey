linea = input().split()
while len(linea) < 2 or linea[0].isdigit() == False or linea[1].isdigit() == False:
    linea = input().split()
ancho = int(linea[0])
alto = int(linea[1])

laberinto = []
while len(laberinto) < alto:
    partes = input().split()
    fila = ""
    i = 0
    while i < len(partes):
        fila = fila + partes[i]
        i = i + 1
    if fila != "":
        laberinto.append(fila)

letras = ["U", "D", "L", "R"]
dfs = [-1, 1, 0, 0]
dcs = [0, 0, -1, 1]

distancia = []
i = 0
while i < alto:
    fila = []
    j = 0
    while j < ancho:
        fila.append(-1)
        j = j + 1
    distancia.append(fila)
    i = i + 1

distancia[0][0] = 0
cola_f = [0]
cola_c = [0]
cabeza = 0
while cabeza < len(cola_f):
    f = cola_f[cabeza]
    c = cola_c[cabeza]
    cabeza = cabeza + 1
    k = 0
    while k < 4:
        nf = f + dfs[k]
        nc = c + dcs[k]
        if nf >= 0 and nf < alto and nc >= 0 and nc < ancho:
            if laberinto[nf][nc] == "1" and distancia[nf][nc] == -1:
                distancia[nf][nc] = distancia[f][c] + 1
                cola_f.append(nf)
                cola_c.append(nc)
        k = k + 1

def camino(f, c):
    pasos = []
    while distancia[f][c] > 0:
        encontrado = False
        k = 0
        while k < 4 and encontrado == False:
            nf = f + dfs[k]
            nc = c + dcs[k]
            if nf >= 0 and nf < alto and nc >= 0 and nc < ancho:
                if distancia[nf][nc] == distancia[f][c] - 1:
                    pasos.append(letras[k])
                    f = nf
                    c = nc
                    encontrado = True
            k = k + 1
    comprimido = ""
    i = 0
    while i < len(pasos):
        j = i
        while j < len(pasos) and pasos[j] == pasos[i]:
            j = j + 1
        comprimido = comprimido + str(j - i) + pasos[i]
        i = j
    return comprimido

resultado = ""
resultado = resultado + camino(0, ancho - 1)
resultado = resultado + " " + camino(alto - 1, 0)
resultado = resultado + " " + camino(alto - 1, ancho - 1)
print(resultado)
