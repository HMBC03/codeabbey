casos = int(input())

def heron(x, n):
    r = 1.0
    i = 0
    while i < int(n):
        r = (r + x / r) / 2
        i = i + 1
    print(r, " ")

i = 0
while i < casos:
    datos = input().split()
    x = float(datos[0])
    n = float(datos[1])
    heron(x, n)
    i = i + 1
