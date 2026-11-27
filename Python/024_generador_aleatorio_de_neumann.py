def contar_pasos(inicio):
    x = inicio
    vistos = []
    vistos.append(x)
    cont = 0
    listo = False

    while listo == False:
        x = (x * x) // 100 % 10000
        cont = cont + 1

        j = 0
        repetido = False
        while j < len(vistos) and repetido == False:
            if vistos[j] == x:
                repetido = True
            j = j + 1

        if repetido:
            listo = True
        else:
            vistos.append(x)

    return cont


def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


n = int(input())
inicios = input().split()
respuestas = []

i = 0
while i < len(inicios):
    respuestas.append(str(contar_pasos(int(inicios[i]))))
    i = i + 1

print(unir_textos(respuestas, "   "))
