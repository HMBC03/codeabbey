n = int(input())
datos = input().split()
resultado = 0
i = 0
while i < len(datos):
    x = int(datos[i])
    resultado = resultado + x
    resultado = resultado * 113
    resultado = resultado % 10000007
    i = i + 1
print(resultado)
