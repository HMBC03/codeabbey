t = int(input())

resultado = []
caso = 0
while caso < t:
    s = input().strip().upper()

    candidatos = [s]

    i = 0
    while i < len(s):
        j = i + 1
        while j < len(s):
            nuevo = s[:i] + s[j] + s[i + 1:j] + s[i] + s[j + 1:]

            if nuevo[0] != "0":
                repetido = False
                k = 0
                while k < len(candidatos):
                    if candidatos[k] == nuevo:
                        repetido = True
                    k = k + 1

                if repetido == False:
                    candidatos.append(nuevo)

            j = j + 1
        i = i + 1

    menor = candidatos[0]
    mayor = candidatos[0]

    i = 1
    while i < len(candidatos):
        valor = int(candidatos[i], 16)
        if valor < int(menor, 16):
            menor = candidatos[i]
        if valor > int(mayor, 16):
            mayor = candidatos[i]
        i = i + 1

    resultado.append(menor)
    resultado.append(mayor)
    caso = caso + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1

print(salida)
