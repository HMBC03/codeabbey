def gano_jugador(casillas, lineas):
    k = 0
    while k < len(lineas):
        a = lineas[k][0]
        b = lineas[k][1]
        c = lineas[k][2]
        if (a in casillas) and (b in casillas) and (c in casillas):
            return True
        k = k + 1
    return False


def jugar(movimientos, lineas):
    x = []
    o = []
    ganador = 0
    paso = 1
    while paso <= 9:
        jugador = (paso - 1) % 2
        numero = movimientos[paso - 1]
        if jugador == 0:
            x.append(numero)
            gano = gano_jugador(x, lineas)
        else:
            o.append(numero)
            gano = gano_jugador(o, lineas)

        if gano:
            ganador = paso
            break
        paso = paso + 1
    return ganador


def unir_enteros(lista):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + " "
        salida = salida + str(lista[i])
        i = i + 1
    return salida


lineas = []
lineas.append([1, 2, 3])
lineas.append([4, 5, 6])
lineas.append([7, 8, 9])
lineas.append([1, 4, 7])
lineas.append([2, 5, 8])
lineas.append([3, 6, 9])
lineas.append([1, 5, 9])
lineas.append([3, 5, 7])

cantidad = int(input())
resultados = []
i = 0
while i < cantidad:
    linea = input().split()
    movimientos = []
    j = 0
    while j < len(linea):
        movimientos.append(int(linea[j]))
        j = j + 1

    ganador = jugar(movimientos, lineas)
    resultados.append(ganador)
    i = i + 1

print(unir_enteros(resultados))
