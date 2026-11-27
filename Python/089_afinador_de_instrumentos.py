import math

sostenido = chr(35)
nombres = ["C", "C" + sostenido, "D", "D" + sostenido, "E", "F", "F" + sostenido, "G", "G" + sostenido, "A", "A" + sostenido, "B"]


def convertir(texto):
    frecuencia = float(texto)
    semitonos = round(12 * math.log2(frecuencia / 440))
    posicion = 57 + semitonos
    nombre = nombres[posicion % 12]
    octava = posicion // 12
    return nombre + str(octava)


linea = input().split()
while len(linea) == 0 or linea[0].isdigit() == False:
    linea = input().split()

cantidad = int(linea[0])
datos = []
i = 1
while i < len(linea):
    datos.append(linea[i])
    i = i + 1

while len(datos) < cantidad:
    linea = input().split()
    i = 0
    while i < len(linea):
        datos.append(linea[i])
        i = i + 1

resultados = []
i = 0
while i < cantidad and i < len(datos):
    resultados.append(convertir(datos[i]))
    i = i + 1

salida = ""
i = 0
while i < len(resultados):
    if i > 0:
        salida = salida + " "
    salida = salida + resultados[i]
    i = i + 1
print(salida)
