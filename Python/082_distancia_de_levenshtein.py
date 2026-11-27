def distancia(a, b):
    anterior = []
    j = 0
    while j <= len(b):
        anterior.append(j)
        j = j + 1
    i = 1
    while i <= len(a):
        actual = [i]
        j = 1
        while j <= len(b):
            if a[i - 1] == b[j - 1]:
                costo = 0
            else:
                costo = 1
            borrado = anterior[j] + 1
            insercion = actual[j - 1] + 1
            cambio = anterior[j - 1] + costo
            mejor = borrado
            if insercion < mejor:
                mejor = insercion
            if cambio < mejor:
                mejor = cambio
            actual.append(mejor)
            j = j + 1
        anterior = actual
        i = i + 1
    return anterior[len(b)]


n = int(input())
res = []
caso = 0
while caso < n:
    datos = input().split()
    a = datos[0]
    b = datos[1]
    res.append(str(distancia(a, b)))
    caso = caso + 1
print(" ".join(res))
