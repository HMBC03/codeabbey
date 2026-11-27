def unir_textos(lista, separador):
    salida = ""
    i = 0
    while i < len(lista):
        if i > 0:
            salida = salida + separador
        salida = salida + lista[i]
        i = i + 1
    return salida


def calcular_promedio(lista):
    total = 0.0
    i = 0
    while i < len(lista):
        total = total + lista[i]
        i = i + 1
    return total / len(lista)


def calcular_desviacion(lista, promedio):
    suma = 0.0
    i = 0
    while i < len(lista):
        diferencia = lista[i] - promedio
        suma = suma + diferencia * diferencia
        i = i + 1
    varianza = suma / len(lista)
    return varianza ** 0.5


n = int(input())
resultado = []
i = 0
while i < n:
    partes = input().split()
    nombre = partes[0]
    precios = []
    j = 1
    while j < 15:
        precios.append(float(partes[j]))
        j = j + 1

    promedio = calcular_promedio(precios)
    desviacion = calcular_desviacion(precios, promedio)

    if desviacion >= 0.04 * promedio:
        resultado.append(nombre)
    i = i + 1

print(unir_textos(resultado, " "))
