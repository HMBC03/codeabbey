def contar_caminos(campo, m, n):
    caminos = []
    i = 0
    while i < m:
        fila = []
        j = 0
        while j < n:
            fila.append(0)
            j = j + 1
        caminos.append(fila)
        i = i + 1

    i = 0
    while i < m:
        j = 0
        while j < n:
            if campo[i][j] != "X":
                if i == 0 and j == 0:
                    caminos[i][j] = 1
                else:
                    arriba = 0
                    if i > 0:
                        arriba = caminos[i - 1][j]
                    izquierda = 0
                    if j > 0:
                        izquierda = caminos[i][j - 1]
                    caminos[i][j] = arriba + izquierda
            j = j + 1
        i = i + 1

    return caminos[m - 1][n - 1]


linea = input().split()
m = int(linea[0])
n = int(linea[1])

campo = []
i = 0
while i < m:
    fila = input().split()
    campo.append(fila)
    i = i + 1

res = contar_caminos(campo, m, n)
print(res)
