casos = int(input())
i = 0
while i < casos:
    datos = input().split()
    s = int(datos[0])
    a = int(datos[1])
    b = int(datos[2])
    res = (s * a) / (a + b)
    print("%7f " % res)
    i = i + 1
