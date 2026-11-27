casos = int(input())
i = 0
while i < casos:
    datos = input().split()
    mayor = 0
    total = 0
    j = 0
    while j < len(datos):
        x = int(datos[j])
        if x > mayor:
            mayor = x
        total = total + x
        j = j + 1
    total = total - mayor
    if total >= mayor:
        print(1, end=" ")
    else:
        print(0, end=" ")
    i = i + 1
