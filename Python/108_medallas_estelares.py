cantidad = int(input())
resultados = []

i = 0
while i < cantidad:
    partes = input().split()
    n = int(partes[0])
    t = int(partes[1])

    if t < n - t:
        k = t
    else:
        k = n - t

    resultados.append(str(n * (k - 1)))
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1
print(salida)
