linea = input().split()
secreto = linea[0]
cantidad = linea[1]
intentos = input().split()

pistas = []
i = 0
while i < len(intentos):
    intento = intentos[i]
    exactos = 0
    j = 0
    while j < len(intento):
        if j < len(secreto) and intento[j] == secreto[j]:
            exactos = exactos + 1
        j = j + 1

    en_comun = 0
    j = 0
    while j < len(intento):
        d = intento[j]
        if d in secreto:
            en_comun = en_comun + 1
        j = j + 1

    vacas = en_comun - exactos
    pistas.append(str(exactos) + "-" + str(vacas))
    i = i + 1

print(" ".join(pistas))
