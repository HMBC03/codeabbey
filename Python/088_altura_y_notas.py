sostenido = chr(35)
nombres = ["C", "C" + sostenido, "D", "D" + sostenido, "E", "F", "F" + sostenido, "G", "G" + sostenido, "A", "A" + sostenido, "B"]


def buscar(nombre):
    i = 0
    while i < len(nombres):
        if nombres[i] == nombre:
            return i
        i = i + 1
    return -1


def calcular(nota):
    octava = int(nota[len(nota) - 1])
    nombre = nota[0:len(nota) - 1]
    posicion = octava * 12 + buscar(nombre)
    frecuencia = 440 * 2 ** ((posicion - 57) / 12)
    return round(frecuencia)


n = int(input())
datos = input().split()

resultados = []
i = 0
while i < len(datos):
    resultados.append(str(calcular(datos[i])))
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1
print(salida)
