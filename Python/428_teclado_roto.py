def arreglar(palabra):
    salida = []
    mayusculas = []
    minusculas = []

    i = 0
    while i < len(palabra):
        c = palabra[i]

        if c == "B":
            if len(mayusculas) > 0:
                posicion = mayusculas[len(mayusculas) - 1]
                mayusculas.pop()
                salida[posicion] = None
        elif c == "b":
            if len(minusculas) > 0:
                posicion = minusculas[len(minusculas) - 1]
                minusculas.pop()
                salida[posicion] = None
        else:
            if c.isupper():
                mayusculas.append(len(salida))
            else:
                minusculas.append(len(salida))
            salida.append(c)

        i = i + 1

    resultado = ""
    i = 0
    while i < len(salida):
        if salida[i] is not None:
            resultado = resultado + salida[i]
        i = i + 1

    return resultado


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
    palabra = datos[i + 1]
    resultado.append(arreglar(palabra))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1

print(salida)
