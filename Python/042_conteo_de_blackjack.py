def valor_carta(c):
    if c == "A":
        valor = 11
    elif c == "T" or c == "J" or c == "Q" or c == "K":
        valor = 10
    else:
        valor = int(c)
    return valor


def total_mano(cartas):
    total = 0
    ases = 0
    i = 0
    while i < len(cartas):
        total = total + valor_carta(cartas[i])
        if cartas[i] == "A":
            ases = ases + 1
        i = i + 1

    while total > 21 and ases > 0:
        total = total - 10
        ases = ases - 1

    return total


def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


t = int(input())
resultado = []
i = 0
while i < t:
    cartas = input().split()
    total = total_mano(cartas)
    if total > 21:
        resultado.append("Bust")
    else:
        resultado.append(str(total))
    i = i + 1

print(unir_textos(resultado, " "))
