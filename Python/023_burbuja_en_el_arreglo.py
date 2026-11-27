def hacer_pase(a):
    intercambio = 0
    i = 0
    while i < len(a) - 2:
        if a[i] > a[i + 1]:
            t = a[i]
            a[i] = a[i + 1]
            a[i + 1] = t
            intercambio = intercambio + 1
        i = i + 1
    return intercambio


def calcular_checksum(a):
    checksum = 0
    i = 0
    while i < len(a):
        if a[i] != -1:
            checksum = checksum + a[i]
            checksum = checksum % 10000007
            checksum = checksum * 113
            checksum = checksum % 10000007
        i = i + 1
    return checksum


linea = input().split()
a = []
i = 0
while i < len(linea):
    a.append(int(linea[i]))
    i = i + 1

intercambio = hacer_pase(a)
checksum = calcular_checksum(a)

print(intercambio, '', checksum)
