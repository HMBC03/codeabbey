filas = int(input())
i = 0
while i < filas:
    datos = input().split()
    menor = int(datos[0])
    j = 0
    while j < len(datos):
        x = int(datos[j])
        if x < menor:
            menor = x
        j = j + 1
    print(str(menor) + " ")
    i = i + 1
