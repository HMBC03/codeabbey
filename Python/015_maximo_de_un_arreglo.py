datos = input().split()
mayor = int(datos[0])
menor = int(datos[0])
i = 0
while i < 299:
    x = int(datos[i])
    if x > mayor:
        mayor = x
    if x < menor:
        menor = x
    i = i + 1
print(str(mayor) + " " + str(menor))
