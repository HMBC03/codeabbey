t = int(input())

resultado = []
i = 0
while i < t:
    partes = input().split()
    n = int(partes[0])
    m = int(partes[1])
    x = int(partes[2])

    q = n // m
    r = n % m
    total = m * (q * x + 1000 * q * (q - 1) // 2) + r * (x + 1000 * q)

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
