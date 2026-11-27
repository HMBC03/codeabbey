texto = input().rstrip("\r\n")

posiciones = []
i = 0
while i < len(texto):
    posiciones.append(i)
    i = i + 1

i = 0
while i < len(posiciones):
    mejor = i
    j = i + 1
    while j < len(posiciones):
        if texto[posiciones[j]:] < texto[posiciones[mejor]:]:
            mejor = j
        j = j + 1

    aux = posiciones[i]
    posiciones[i] = posiciones[mejor]
    posiciones[mejor] = aux

    i = i + 1

salida = ""
i = 0
while i < len(posiciones):
    if i > 0:
        salida = salida + " "
    salida = salida + str(posiciones[i])
    i = i + 1

print(salida)
