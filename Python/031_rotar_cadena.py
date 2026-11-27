def cortar(k, cadena):
    if k >= 0:
        temp = cadena[0:k]
        nueva = cadena[k:len(cadena)] + temp
    else:
        temp = cadena[k:len(cadena)]
        nueva = temp + cadena[0:k]
    return nueva


casos = int(input())

i = 0
while i < casos:
    datos = input().split()
    k = int(datos[0])
    cadena = datos[1]

    resultado = cortar(k, cadena)
    print(resultado, ' ')
    i = i + 1
