n = int(input())
partes = input().split()
valores = []
i = 0
while i < len(partes):
    valores.append(int(partes[i]))
    i = i + 1
res = []
i = 0
while i < len(valores):
    v = valores[i] & 0xFFFFFFFF
    cont = 0
    while v != 0:
        cont = cont + (v & 1)
        v = v >> 1
    res.append(str(cont))
    i = i + 1
print(" ".join(res))
