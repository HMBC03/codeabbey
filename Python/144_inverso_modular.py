def euclides_extendido(a, b):
    x0 = 1
    x1 = 0
    y0 = 0
    y1 = 1
    while b != 0:
        q = a // b
        r = a % b
        a = b
        b = r
        nuevo_x = x0 - q * x1
        x0 = x1
        x1 = nuevo_x
        nuevo_y = y0 - q * y1
        y0 = y1
        y1 = nuevo_y
    return a, x0, y0


casos = int(input())
resultados = []
i = 0
while i < casos:
    linea = input().split()
    m = int(linea[0])
    a = int(linea[1])
    b = int(linea[2])
    g, a_inv, otro = euclides_extendido(a, m)
    if g != 1:
        resultados.append("-1")
    else:
        x = (-b * a_inv) % m
        resultados.append(str(x))
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1
print(salida)
