n = int(input())

fib = [1, 2]
i = 0
while i < 300:
    fib.append(fib[len(fib) - 1] + fib[len(fib) - 2])
    i = i + 1

total = [0, 2]
k = 2
while k < len(fib):
    total.append(fib[k] + total[k - 1] + total[k - 2])
    k = k + 1

indice = {}
k = 0
while k < len(fib):
    indice[fib[k]] = k
    k = k + 1

resultado = []
i = 0
while i < n:
    f = int(input())
    k = indice[f]
    valor = total[k] / f
    resultado.append(format(valor, ".2f"))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1

print(salida)
