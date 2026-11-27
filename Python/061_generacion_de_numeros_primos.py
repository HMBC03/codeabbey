n = int(input())
linea = input().split()

indices = []
i = 0
while i < len(linea):
    indices.append(int(linea[i]))
    i = i + 1

limite = 2750200
criba = [1] * (limite + 1)
criba[0] = 0
criba[1] = 0

i = 2
while i * i <= limite:
    if criba[i] == 1:
        j = i * i
        while j <= limite:
            criba[j] = 0
            j = j + i
    i = i + 1

primos = []
i = 2
while i <= limite:
    if criba[i] == 1:
        primos.append(i)
    i = i + 1

resultado = []
i = 0
while i < n and i < len(indices):
    k = indices[i]
    resultado.append(str(primos[k - 1]))
    i = i + 1

print(" ".join(resultado))
