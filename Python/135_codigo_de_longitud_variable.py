codigos = {
    ' ': '11', 'e': '101', 't': '1001', 'o': '10001', 'n': '10000',
    'a': '011', 's': '0101', 'i': '01001', 'r': '01000', 'h': '0011',
    'd': '00101', 'l': '001001', '!': '001000', 'u': '00011',
    'c': '000101', 'f': '000100', 'm': '000011', 'p': '0000101',
    'g': '0000100', 'w': '0000011', 'b': '0000010', 'y': '0000001',
    'v': '00000001', 'j': '000000001', 'k': '0000000001',
    'x': '00000000001', 'q': '000000000001', 'z': '000000000000',
}


def codificar(texto):
    bits = ""
    i = 0
    while i < len(texto):
        bits = bits + codigos[texto[i]]
        i = i + 1

    resto = len(bits) % 8
    if resto != 0:
        faltan = 8 - resto
        i = 0
        while i < faltan:
            bits = bits + "0"
            i = i + 1

    digitos = "0123456789ABCDEF"
    resultado = []
    i = 0
    while i < len(bits):
        bloque = bits[i:i + 8]
        valor = int(bloque, 2)
        primero = valor // 16
        segundo = valor % 16
        hexa = digitos[primero] + digitos[segundo]
        resultado.append(hexa)
        i = i + 8
    return resultado


def mostrar(resultado):
    salida = ""
    i = 0
    while i < len(resultado):
        if i > 0:
            salida = salida + " "
        salida = salida + resultado[i]
        i = i + 1
    print(salida)


texto = input()
resultado = codificar(texto)
mostrar(resultado)
