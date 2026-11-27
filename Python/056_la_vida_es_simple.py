vivos = []
f = 0
while f < 5:
    linea = input()
    c = 0
    while c < 7:
        if linea[c] == "X":
            vivos.append([f, c])
        c = c + 1
    f = f + 1

resultados = []
generacion = 0
while generacion < 5:
    cuentas = {}
    orden = []
    i = 0
    while i < len(vivos):
        f = vivos[i][0]
        c = vivos[i][1]
        df = -1
        while df <= 1:
            dc = -1
            while dc <= 1:
                if df != 0 or dc != 0:
                    nf = f + df
                    nc = c + dc
                    clave = str(nf) + "," + str(nc)
                    if clave in cuentas:
                        cuentas[clave] = cuentas[clave] + 1
                    else:
                        cuentas[clave] = 1
                        orden.append(clave)
                dc = dc + 1
            df = df + 1
        i = i + 1

    nuevos = []
    i = 0
    while i < len(orden):
        clave = orden[i]
        n = cuentas[clave]
        partes = clave.split(",")
        nf = int(partes[0])
        nc = int(partes[1])
        guardar = False
        if n == 3:
            guardar = True
        else:
            if n == 2:
                j = 0
                while j < len(vivos):
                    if vivos[j][0] == nf and vivos[j][1] == nc:
                        guardar = True
                        break
                    j = j + 1
        if guardar:
            nuevos.append([nf, nc])
        i = i + 1

    vivos = nuevos
    resultados.append(str(len(vivos)))
    generacion = generacion + 1

print(" ".join(resultados))
