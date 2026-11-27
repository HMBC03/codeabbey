datos = []
while True:
    try:
        linea = input()
    except EOFError:
        break
    partes = linea.split()
    i = 0
    while i < len(partes):
        datos.append(partes[i])
        i = i + 1

t = int(datos[0])

resultado = []
i = 0
while i < t:
    k = int(datos[i + 1])

    suma = 0
    temp = k
    while temp > 0:
        suma = suma + temp % 10
        temp = temp // 10

    d = (-suma) % 10
    valor = k * 10 + d

    resultado.append(str(valor))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1

print(salida)
