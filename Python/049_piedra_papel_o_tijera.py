def resultado_ronda(ronda):
    p1 = ronda[0]
    p2 = ronda[1]

    if p1 == p2:
        return 0
    if p1 == "R" and p2 == "S":
        return 1
    if p1 == "S" and p2 == "P":
        return 1
    if p1 == "P" and p2 == "R":
        return 1
    return 2


def unir_enteros(lista):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + " "
        salida = salida + str(lista[i])
        i = i + 1
    return salida


n = int(input())
resultados = []
i = 0
while i < n:
    linea = input().split()
    p1_wins = 0
    p2_wins = 0
    j = 0
    while j < len(linea):
        res = resultado_ronda(linea[j])
        if res == 1:
            p1_wins = p1_wins + 1
        elif res == 2:
            p2_wins = p2_wins + 1
        j = j + 1

    if p1_wins > p2_wins:
        resultados.append(1)
    else:
        resultados.append(2)
    i = i + 1

print(unir_enteros(resultados))
