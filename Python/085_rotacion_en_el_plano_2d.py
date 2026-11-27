import math


def rotar(x, y, angulo):
    nuevo_x = round(x * math.cos(angulo) - y * math.sin(angulo))
    nuevo_y = round(x * math.sin(angulo) + y * math.cos(angulo))
    return [nuevo_y, nuevo_x]


def ordenar(lista):
    i = 0
    while i < len(lista):
        j = 0
        while j < len(lista) - 1 - i:
            actual = lista[j]
            siguiente = lista[j + 1]
            cambiar = False
            if actual[0] > siguiente[0]:
                cambiar = True
            elif actual[0] == siguiente[0]:
                if actual[1] > siguiente[1]:
                    cambiar = True
                elif actual[1] == siguiente[1]:
                    if actual[2] > siguiente[2]:
                        cambiar = True
            if cambiar == True:
                lista[j] = siguiente
                lista[j + 1] = actual
            j = j + 1
        i = i + 1


linea = input().split()
n = int(linea[0])
angulo = float(linea[1])
radianes = math.radians(angulo)

estrellas = []
i = 0
while i < n:
    datos = input().split()
    nombre = datos[0]
    x = int(datos[1])
    y = int(datos[2])
    punto = rotar(x, y, radianes)
    estrellas.append([punto[0], punto[1], nombre])
    i = i + 1

ordenar(estrellas)

salida = ""
i = 0
while i < len(estrellas):
    if i > 0:
        salida = salida + " "
    salida = salida + estrellas[i][2]
    i = i + 1
print(salida)
