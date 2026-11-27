def raiz_entera(numero):
    if numero < 0:
        raise ValueError("numero negativo")
    if numero == 0:
        return 0
    r = numero
    while r * r > numero:
        r = (r + numero // r) // 2
    return r


datos = []
while len(datos) < 2:
    partes = input().split()
    i = 0
    while i < len(partes):
        datos.append(partes[i])
        i = i + 1

k = int(datos[0])
n = int(datos[1])

R = 10 ** k
D = R
lados = 6

i = 0
while i < n:
    d = D // 2
    h = raiz_entera(R * R - d * d)
    D = raiz_entera(d * d + (R - h) ** 2)
    lados = lados * 2
    i = i + 1

print(lados * D // 2)
