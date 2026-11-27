frecuencias = [8.167, 1.492, 2.782, 4.253, 12.702, 2.228, 2.015, 6.094, 6.966,
               0.153, 0.772, 4.025, 2.406, 6.749, 7.507, 1.929, 0.095, 5.987,
               6.327, 9.056, 2.758, 0.978, 2.360, 0.150, 1.974, 0.074]

def descifrar(texto, clave):
    resultado = ""
    i = 0
    while i < len(texto):
        c = texto[i]
        if c == " ":
            resultado = resultado + c
        else:
            valor = ord(c) - 65 - clave
            valor = valor % 26
            valor = valor + 65
            resultado = resultado + chr(valor)
        i = i + 1
    return resultado

def calcular_error(texto):
    contadores = [0] * 26
    total = 0
    i = 0
    while i < len(texto):
        c = texto[i]
        if c != " ":
            posicion = ord(c) - 65
            contadores[posicion] = contadores[posicion] + 1
            total = total + 1
        i = i + 1
    suma = 0.0
    i = 0
    while i < 26:
        observada = 100 * contadores[i] / total
        diferencia = observada - frecuencias[i]
        suma = suma + diferencia * diferencia
        i = i + 1
    return suma

cantidad = int(input())
resultados = []
i = 0
while i < cantidad:
    linea = input()
    mejor = 1
    mejor_error = -1
    clave = 1
    while clave < 26:
        texto = descifrar(linea, clave)
        valor = calcular_error(texto)
        if mejor_error < 0 or valor < mejor_error:
            mejor_error = valor
            mejor = clave
        clave = clave + 1
    texto = descifrar(linea, mejor)
    palabras = texto.split()
    res = ""
    j = 0
    while j < len(palabras) and j < 3:
        if j > 0:
            res = res + " "
        res = res + palabras[j]
        j = j + 1
    res = res + " " + str(mejor)
    resultados.append(res)
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1
print(salida)
