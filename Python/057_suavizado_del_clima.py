casos = int(input())
datos = input().split()

i = 0
while i < len(datos):
    datos[i] = float(datos[i])
    i = i + 1

nuevo_dato = []
i = 0
while i < len(datos):
    nuevo_dato.append(datos[i])
    i = i + 1

i = 0
while i < len(datos):
    if i < len(datos) - 2:
        promedio = (datos[i] + datos[i + 1] + datos[i + 2]) / 3
        promedio = round(promedio, 7)
        nuevo_dato[i + 1] = promedio
    i = i + 1

i = 0
while i < len(nuevo_dato):
    print(nuevo_dato[i], ' ')
    i = i + 1
