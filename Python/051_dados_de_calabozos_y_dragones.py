from math import log


def distribucion(dados, caras):
    dist = {0: 1.0}
    i = 0
    while i < dados:
        nueva = {}
        for suma in dist:
            p = dist[suma]
            c = 1
            while c <= caras:
                clave = suma + c
                if clave in nueva:
                    nueva[clave] = nueva[clave] + p / caras
                else:
                    nueva[clave] = p / caras
                c = c + 1
        dist = nueva
        i = i + 1
    return dist


candidatos_d = [1, 2, 3, 4, 5]
candidatos_c = [2, 4, 6, 8, 10, 12]
tablas = []
i = 0
while i < len(candidatos_d):
    d = candidatos_d[i]
    j = 0
    while j < len(candidatos_c):
        c = candidatos_c[j]
        dist = distribucion(d, c)
        tablas.append([d, c, dist])
        j = j + 1
    i = i + 1

respuestas = []
caso = 0
while caso < 3:
    linea = input().split()
    resultados = []
    i = 0
    while i < len(linea):
        valor = int(linea[i])
        if valor != 0:
            resultados.append(valor)
        i = i + 1

    mejor_d = 0
    mejor_c = 0
    mejor_puntaje = None
    i = 0
    while i < len(tablas):
        d = tablas[i][0]
        c = tablas[i][1]
        dist = tablas[i][2]
        valido = True
        puntaje = 0.0
        j = 0
        while j < len(resultados):
            r = resultados[j]
            if r not in dist:
                valido = False
                break
            puntaje = puntaje + log(dist[r])
            j = j + 1
        if valido:
            if mejor_puntaje is None or puntaje > mejor_puntaje:
                mejor_puntaje = puntaje
                mejor_d = d
                mejor_c = c
        i = i + 1

    respuestas.append(str(mejor_d) + "d" + str(mejor_c))
    caso = caso + 1

print(" ".join(respuestas))
