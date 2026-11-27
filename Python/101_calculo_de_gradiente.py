import math


def solve():
    datos = []
    while True:
        try:
            linea = input()
        except EOFError:
            break
        partes = linea.split()
        i = 0
        while i < len(partes):
            datos.append(partes[i])
            i = i + 1

    if len(datos) == 0:
        return

    n = int(datos[0])
    a = float(datos[1])
    b = float(datos[2])
    c = float(datos[3])

    resultados = []
    idx = 4

    i = 0
    while i < n:
        x = float(datos[idx])
        y = float(datos[idx + 1])
        idx = idx + 2

        termino = math.exp(- (x + a) ** 2 - (y + b) ** 2)

        dx = 2 * (x - a) - 2 * c * (x + a) * termino
        dy = 2 * (y - b) - 2 * c * (y + b) * termino

        angulo = math.atan2(-dy, -dx)
        grados = math.degrees(angulo)

        final = round(grados) % 360

        resultados.append(str(final))
        i = i + 1

    print(" ".join(resultados))


if __name__ == "__main__":
    solve()
