def obtener_mediana(a, b, c):
    if a > b:
        aux = a
        a = b
        b = aux

    if b > c:
        aux = b
        b = c
        c = aux

    if a > b:
        aux = a
        a = b
        b = aux

    return b


rows = int(input())
i = 0
while i < rows:
    linea = input().split()
    a = int(linea[0])
    b = int(linea[1])
    c = int(linea[2])

    mediana = obtener_mediana(a, b, c)
    texto = str(mediana) + " "
    print(texto)
    i = i + 1
