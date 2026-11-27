casos = int(input())
i = 0
while i < casos:
    datos = input().split()
    a = int(datos[0])
    b = int(datos[1])
    division = a / b
    if division < 0:
        signo = -1
    else:
        signo = 1
    valor = division
    if valor < 0:
        valor = -valor
    entero = int(valor)
    decimal = valor - entero
    if decimal >= 0.5:
        res = signo * (entero + 1)
    else:
        res = signo * entero
    print(res)
    print(" ")
    i = i + 1
