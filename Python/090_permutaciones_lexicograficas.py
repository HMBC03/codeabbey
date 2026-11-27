def factorial(numero):
    resultado = 1
    i = 1
    while i <= numero:
        resultado = resultado * i
        i = i + 1
    return resultado


def permutacion(numero):
    letras = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"]
    resultado = ""
    quedan = 12
    while quedan > 0:
        factor = factorial(quedan - 1)
        posicion = numero // factor
        numero = numero % factor
        resultado = resultado + letras[posicion]
        i = posicion
        while i < len(letras) - 1:
            letras[i] = letras[i + 1]
            i = i + 1
        letras.pop()
        quedan = quedan - 1
    return resultado


datos = []
try:
    while True:
        linea = input().split()
        i = 0
        while i < len(linea):
            datos.append(linea[i])
            i = i + 1
except EOFError:
    pass

if len(datos) > 0:
    t = int(datos[0])
else:
    t = 0

respuestas = []
i = 1
while i <= t and i < len(datos):
    respuestas.append(permutacion(int(datos[i])))
    i = i + 1

salida = ""
i = 0
while i < len(respuestas):
    if i > 0:
        salida = salida + " "
    salida = salida + respuestas[i]
    i = i + 1
print(salida)
