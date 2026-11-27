def contar_valores(m, n, datos):
    contadores = []
    i = 0
    while i < n:
        contadores.append(0)
        i = i + 1

    i = 0
    while i < m:
        valor = int(datos[i])
        if valor >= 1 and valor <= n:
            contadores[valor - 1] = contadores[valor - 1] + 1
        i = i + 1

    return contadores


linea = input().split()
m = int(linea[0])
n = int(linea[1])
datos = input().split()

contadores = contar_valores(m, n, datos)

i = 0
while i < n:
    print(contadores[i], end=' ')
    i = i + 1
