n = int(input())
i = 0
while i < n:
    datos = input().split()
    a = int(datos[0])
    b = int(datos[1])
    if a < b:
        res = datos[0] + " "
    else:
        res = datos[1] + " "
    print(res)
    i = i + 1
