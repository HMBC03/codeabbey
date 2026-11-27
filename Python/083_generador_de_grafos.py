datos = input().split()
n = int(datos[0])
x = int(datos[1])


def siguiente():
    global x
    x = (445 * x + 700001) % 2097152
    return x % n + 1


aristas = []
suma = [0] * (n + 1)
i = 1
while i <= n:
    repeticion = 0
    while repeticion < 2:
        v = siguiente()
        d = siguiente()
        if v != i:
            existe = 0
            j = 0
            while j < len(aristas):
                a = aristas[j][0]
                b = aristas[j][1]
                if a == i and b == v:
                    existe = 1
                if a == v and b == i:
                    existe = 1
                j = j + 1
            if existe == 0:
                aristas.append((i, v))
                suma[i] = suma[i] + d
                suma[v] = suma[v] + d
        repeticion = repeticion + 1
    i = i + 1
res = []
i = 1
while i <= n:
    res.append(str(suma[i]))
    i = i + 1
print(" ".join(res))
