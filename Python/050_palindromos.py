def limpiar_frase(frase):
    limpia = ""
    i = 0
    while i < len(frase):
        letra = frase[i]
        if letra.isalpha():
            limpia = limpia + letra
        i = i + 1

    alreves = ""
    i = len(limpia) - 1
    while i >= 0:
        alreves = alreves + limpia[i]
        i = i - 1

    datos = []
    datos.append(limpia)
    datos.append(alreves)
    return datos


casos = int(input())
i = 0
while i < casos:
    frase = input().lower()
    datos = limpiar_frase(frase)
    respuesta = "Y"
    if datos[0] != datos[1]:
        respuesta = "N"
    print(respuesta, ' ')
    i = i + 1
