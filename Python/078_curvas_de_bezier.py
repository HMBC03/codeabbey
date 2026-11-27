linea = input().split()
while len(linea) < 2 or not linea[0].isdigit():
    linea = input().split()
m = int(linea[0])
n = int(linea[1])
numeros = linea[2:]
while len(numeros) < 2 * m:
    numeros = numeros + input().split()
puntos = []
i = 0
while i < m:
    x = float(numeros[2 * i])
    y = float(numeros[2 * i + 1])
    puntos.append((x, y))
    i = i + 1
resultado = []
k = 0
while k < n:
    alfa = k / (n - 1)
    actuales = []
    i = 0
    while i < len(puntos):
        actuales.append(puntos[i])
        i = i + 1
    while len(actuales) > 1:
        nuevos = []
        i = 0
        while i < len(actuales) - 1:
            x1 = actuales[i][0]
            y1 = actuales[i][1]
            x2 = actuales[i + 1][0]
            y2 = actuales[i + 1][1]
            nuevo_x = (1 - alfa) * x1 + alfa * x2
            nuevo_y = (1 - alfa) * y1 + alfa * y2
            nuevos.append((nuevo_x, nuevo_y))
            i = i + 1
        actuales = nuevos
    x = actuales[0][0]
    y = actuales[0][1]
    resultado.append(str(round(x)) + " " + str(round(y)))
    k = k + 1
print(" ".join(resultado))
