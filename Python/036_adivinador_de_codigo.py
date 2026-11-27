def es_compatible(candidato, intentos, respuestas, largo):
    j = 0
    while j < len(intentos):
        intento = intentos[j]
        respuesta = respuestas[j]
        coincidencias = 0

        k = 0
        while k < largo:
            if candidato[k] == intento[k]:
                coincidencias = coincidencias + 1
            k = k + 1

        if coincidencias != respuesta:
            return False
        j = j + 1

    return True


cantidad = int(input())
intentos = []
respuestas = []

i = 0
while i < cantidad:
    linea = input().split()
    intentos.append(linea[0])
    respuestas.append(int(linea[1]))
    i = i + 1

largo = len(intentos[0])

indices = []
i = 0
while i < largo:
    indices.append(0)
    i = i + 1

encontrado = False
while encontrado == False:
    candidato = ""
    i = 0
    while i < largo:
        candidato = candidato + str(indices[i])
        i = i + 1

    if es_compatible(candidato, intentos, respuestas, largo):
        print(candidato)
        encontrado = True
    else:
        pos = largo - 1
        while pos >= 0:
            indices[pos] = indices[pos] + 1
            if indices[pos] < 10:
                break
            indices[pos] = 0
            pos = pos - 1

        if pos < 0:
            encontrado = True
