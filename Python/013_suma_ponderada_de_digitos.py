casos = int(input())
datos = input().split()
i = 0
while i < casos:
    numero = int(datos[i])
    digitos = []
    while numero > 0:
        digitos.append(numero % 10)
        numero = numero // 10
    total = 0
    j = len(digitos) - 1
    posicion = 1
    while j >= 0:
        total = total + digitos[j] * posicion
        posicion = posicion + 1
        j = j - 1
    print(total, " ")
    i = i + 1
