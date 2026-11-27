casos = int(input())

i = 0
while i < casos:
    lados = input().split()
    a = int(lados[0]) ** 2
    b = int(lados[1]) ** 2
    h = int(lados[2]) ** 2

    if a + b == h:
        print("R", ' ')
    else:
        if a + b < h:
            print("O", ' ')
        else:
            print("A", ' ')
    i = i + 1
