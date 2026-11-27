casos = int(input())
i = 0
while i < casos:
    datos = input().split()
    total = 0
    j = 0
    while j < len(datos):
        total = total + int(datos[j])
        j = j + 1
    media = round(total / (len(datos) - 1))
    print(media, " ")
    i = i + 1
