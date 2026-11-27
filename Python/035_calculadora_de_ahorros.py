def calcular_anos(s, r, p):
    s = s * 100
    r = r * 100
    anos = 0
    while s < r:
        s = s * (100 + p) // 100
        anos = anos + 1
    return anos


casos = int(input())
resultado = []
i = 0
while i < casos:
    datos = input().split()
    s = int(datos[0])
    r = int(datos[1])
    p = int(datos[2])
    anos = calcular_anos(s, r, p)
    resultado.append(str(anos))
    i = i + 1

salida = ""
i = 0
while i < len(resultado):
    if i > 0:
        salida = salida + " "
    salida = salida + resultado[i]
    i = i + 1
print(salida)
