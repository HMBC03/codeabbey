rondas = int(input())
i = 0
while i < rondas:
    datos = input().split()
    a = int(datos[0])
    b = int(datos[1])
    c = int(datos[2])
    numero = a * b + c
    total = 0
    while True:
        digito = numero % 10
        numero = numero // 10
        total = total + digito
        if numero == 0:
            break
    print(str(total) + " ")
    i = i + 1
