def simular(ancho, alto, largo):
    max_x = ancho - largo
    max_y = alto - 1

    x = 0
    y = 0

    if max_x > 0:
        dx = 1
    else:
        dx = 0

    if max_y > 0:
        dy = 1
    else:
        dy = 0

    resultado = []
    cont = 0
    while cont < 101:
        resultado.append(str(x))
        resultado.append(str(y))

        if x + dx < 0 or x + dx > max_x:
            dx = -dx
        if y + dy < 0 or y + dy > max_y:
            dy = -dy

        x = x + dx
        y = y + dy
        cont = cont + 1

    return resultado


def mostrar(resultado):
    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


datos = input().split()
ancho = int(datos[0])
alto = int(datos[1])
largo = int(datos[2])
resultado = simular(ancho, alto, largo)
mostrar(resultado)
