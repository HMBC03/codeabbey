def factorizar(n):
    factores = []
    p = 2
    while p * p <= n:
        while n % p == 0:
            factores.append(str(p))
            n = n // p
        p = p + 1
    if n > 1:
        factores.append(str(n))

    cadena = ""
    i = 0
    while i < len(factores):
        if i > 0:
            cadena = cadena + "*"
        cadena = cadena + factores[i]
        i = i + 1
    return cadena


cantidad = int(input())
resultados = []
i = 0
while i < cantidad:
    n = int(input())
    resultados.append(factorizar(n))
    i = i + 1

print(" ".join(resultados))
