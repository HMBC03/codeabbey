limite = 3000000
criba = [1] * (limite + 1)
criba[0] = 0
criba[1] = 0

i = 2
while i * i <= limite:
    if criba[i] == 1:
        j = i * i
        while j <= limite:
            criba[j] = 0
            j = j + i
    i = i + 1

primos = []
i = 2
while i <= limite:
    if criba[i] == 1:
        primos.append(i)
    i = i + 1

cantidad = int(input())
resultados = []
caso = 0
while caso < cantidad:
    linea = input().split()
    a = int(linea[0])
    b = int(linea[1])

    lo = 0
    hi = len(primos)
    while lo < hi:
        medio = (lo + hi) // 2
        if primos[medio] < a:
            lo = medio + 1
        else:
            hi = medio
    izquierda = lo

    lo = 0
    hi = len(primos)
    while lo < hi:
        medio = (lo + hi) // 2
        if primos[medio] <= b:
            lo = medio + 1
        else:
            hi = medio
    derecha = lo

    resultados.append(str(derecha - izquierda))
    caso = caso + 1

print(" ".join(resultados))
