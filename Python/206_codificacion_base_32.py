alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"


def convertir_a_bits(valor, cantidad):
    trozo = ""
    i = 0
    while valor > 0 or i < cantidad:
        resto = valor % 2
        if resto == 1:
            trozo = "1" + trozo
        else:
            trozo = "0" + trozo
        valor = valor // 2
        i = i + 1
    return trozo


def leer_bits(trozo):
    valor = 0
    i = 0
    while i < len(trozo):
        valor = valor * 2
        if trozo[i] == "1":
            valor = valor + 1
        i = i + 1
    return valor


def codificar(texto):
    relleno = 5 - len(texto) % 5
    i = 0
    while i < relleno:
        texto = texto + str(relleno)
        i = i + 1

    bits = ""
    i = 0
    while i < len(texto):
        bits = bits + convertir_a_bits(ord(texto[i]), 8)
        i = i + 1

    salida = ""
    i = 0
    while i < len(bits):
        trozo = bits[i:i + 5]
        valor = leer_bits(trozo)
        salida = salida + alfabeto[valor]
        i = i + 5

    return salida


def decodificar(datos):
    bits = ""
    i = 0
    while i < len(datos):
        valor = alfabeto.index(datos[i])
        bits = bits + convertir_a_bits(valor, 5)
        i = i + 1

    texto = ""
    i = 0
    while i + 8 <= len(bits):
        valor = leer_bits(bits[i:i + 8])
        texto = texto + chr(valor)
        i = i + 8

    relleno = int(texto[len(texto) - 1])
    texto = texto[0:len(texto) - relleno]
    return texto


t = int(input())

resultado = []
i = 0
while i < t:
    linea = input().rstrip("\r\n")
    if i % 2 == 0:
        resultado.append(codificar(linea))
    else:
        resultado.append(decodificar(linea.strip()))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1

print(salida)
