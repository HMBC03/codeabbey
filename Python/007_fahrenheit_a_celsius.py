datos = input().split()
i = 0
while i < len(datos):
    datos[i] = int(datos[i])
    i = i + 1
i = 1
while i < len(datos):
    valor = datos[i] - 32
    valor = valor / 9
    valor = valor * 5
    res = round(valor)
    print(str(res) + " ")
    i = i + 1
