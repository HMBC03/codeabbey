t = int(input())
resultados = []

i = 0
while i < t:
    partes = input().split()
    l = int(partes[0])
    b = int(partes[1])
    diff = b - l

    max_p = (l - 1) // 4

    cont = 0
    j = 1
    while j * j <= diff:
        if diff % j == 0:
            p1 = j
            p2 = diff // j

            if p1 <= max_p and (diff // p1) % 2 == 0:
                cont = cont + 1

            if p1 != p2 and p2 <= max_p and (diff // p2) % 2 == 0:
                cont = cont + 1

        j = j + 1

    resultados.append(cont)
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + str(resultados[i])
    i = i + 1
print(salida)
