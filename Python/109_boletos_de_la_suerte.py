t = int(input())
resultado = []

i = 0
while i < t:
    partes = input().split()
    n = int(partes[0])
    b = int(partes[1])
    h = n // 2

    formas = [1]
    paso = 0
    while paso < h:
        nuevo = [0] * (len(formas) + b - 1)
        s = 0
        while s < len(formas):
            d = 0
            while d < b:
                nuevo[s + d] = nuevo[s + d] + formas[s]
                d = d + 1
            s = s + 1
        formas = nuevo
        paso = paso + 1

    total = 0
    s = 0
    while s < len(formas):
        total = total + formas[s] * formas[s]
        s = s + 1

    if n % 2 == 1:
        total = total * b

    resultado.append(str(total))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1
print(salida)
