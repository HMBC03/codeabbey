alfabeto = "0123456789ABCDEFGHIJKLMNOPQRSTUV"

codigos = {
    ' ': '11', 'e': '101', 't': '1001', 'o': '10001', 'n': '10000',
    'a': '011', 's': '0101', 'i': '01001', 'r': '01000', 'h': '0011',
    'd': '00101', 'l': '001001', '!': '001000', 'u': '00011',
    'c': '000101', 'f': '000100', 'm': '000011', 'p': '0000101',
    'g': '0000100', 'w': '0000011', 'b': '0000010', 'y': '0000001',
    'v': '00000001', 'j': '000000001', 'k': '0000000001',
    'x': '00000000001', 'q': '000000000001', 'z': '000000000000',
}

inverso = {}
for letra in codigos:
    inverso[codigos[letra]] = letra


def leer_linea():
    linea = input().strip()
    while True:
        vale = True
        if len(linea) == 0:
            vale = False
        i = 0
        while i < len(linea):
            if linea[i] not in alfabeto:
                vale = False
            i = i + 1
        if vale:
            return linea
        linea = input().strip()


def a_bits(linea):
    bits = ""
    i = 0
    while i < len(linea):
        valor = alfabeto.index(linea[i])
        k = 16
        while k >= 1:
            if valor >= k:
                bits = bits + "1"
                valor = valor - k
            else:
                bits = bits + "0"
            k = k // 2
        i = i + 1
    return bits


def decodificar(bits):
    resultado = []
    acumulado = ""
    i = 0
    while i < len(bits):
        acumulado = acumulado + bits[i]
        if acumulado in inverso:
            resultado.append(inverso[acumulado])
            acumulado = ""
        i = i + 1

    salida = ""
    i = 0
    while i < len(resultado):
        salida = salida + resultado[i]
        i = i + 1
    return salida


linea = leer_linea()
bits = a_bits(linea)
print(decodificar(bits))
