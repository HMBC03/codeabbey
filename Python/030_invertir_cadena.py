def invertir(cadena):
    i = len(cadena)
    while i > 0:
        print(cadena[i - 1:i])
        i = i - 1


cadena = input()
invertir(cadena)
