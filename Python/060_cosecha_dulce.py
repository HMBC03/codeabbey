cantidad = int(input())
resultados = []

caso = 0
while caso < cantidad:
    linea = input().split()
    islas = []
    i = 0
    while i < len(linea):
        islas.append(int(linea[i]))
        i = i + 1

    n = len(islas)
    nada = float("-inf")
    mejor = []
    i = 0
    while i < n:
        mejor.append(nada)
        i = i + 1
    mejor[0] = islas[0]

    i = 1
    while i < n:
        if i >= 2:
            previo = mejor[i - 2]
        else:
            previo = nada

        if i >= 3:
            otro = mejor[i - 3]
            if otro > previo:
                previo = otro

        if previo != nada:
            mejor[i] = previo + islas[i]
        i = i + 1

    if n >= 2:
        final = mejor[n - 2]
        if mejor[n - 1] > final:
            final = mejor[n - 1]
    else:
        final = mejor[n - 1]

    resultados.append(str(final))
    caso = caso + 1

print(" ".join(resultados))
