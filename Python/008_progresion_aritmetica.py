casos = int(input())
i = 0
while i < casos:
    datos = input().split()
    a = int(datos[0])
    b = int(datos[1])
    n = int(datos[2])
    total = 0
    j = 0
    while j < n:
        total = total + a + j * b
        j = j + 1
    print(str(total) + " ")
    i = i + 1
