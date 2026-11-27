def sacar(cola):
    posicion = 0
    i = 1
    while i < len(cola):
        if cola[i][0] > cola[posicion][0]:
            posicion = i
        elif cola[i][0] == cola[posicion][0] and cola[i][1] < cola[posicion][1]:
            posicion = i
        i = i + 1

    tarea = cola[posicion]
    i = posicion
    while i < len(cola) - 1:
        cola[i] = cola[i + 1]
        i = i + 1
    cola.pop()
    return tarea


entrada = input().split()
N = int(entrada[0])
X = int(entrada[1])

A = 445
C = 700001
M = 2097152

cola = []
total = 0
t = 0
while t <= 2 * N:
    if t > 0 and t % 2 == 0 and len(cola) > 0:
        tarea = sacar(cola)
        total = total + tarea[0] * (t - tarea[1])
    if t < N:
        X = (A * X + C) % M
        grado = (X % 999) + 1
        cola.append([grado, t])
    t = t + 1

print(total)
