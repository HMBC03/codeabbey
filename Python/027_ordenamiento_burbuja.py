def ordenar_burbuja(a, n):
    intercambio = 0
    pases = 0
    continuar = True

    while continuar:
        acc = 0
        i = 0
        while i < n - 1:
            if a[i] > a[i + 1]:
                t = a[i]
                a[i] = a[i + 1]
                a[i + 1] = t
                acc = acc + 1
            i = i + 1

        if acc == 0:
            continuar = False
        pases = pases + 1
        intercambio = intercambio + acc

    res = []
    res.append(pases)
    res.append(intercambio)
    return res


n = int(input())
linea = input().split()
a = []
i = 0
while i < len(linea):
    a.append(int(linea[i]))
    i = i + 1

res = ordenar_burbuja(a, n)
print(res[0], res[1])
