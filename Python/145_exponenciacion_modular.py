def potencia_modular(a, b, m):
    resultado = 1
    a = a % m
    while b > 0:
        if b % 2 == 1:
            resultado = resultado * a % m
        a = a * a % m
        b = b // 2
    return resultado


n = int(input())
respuestas = []
i = 0
while i < n:
    linea = input().split()
    a = int(linea[0])
    b = int(linea[1])
    m = int(linea[2])
    valor = potencia_modular(a, b, m)
    respuestas.append(str(valor))
    i = i + 1

salida = ""
i = 0
while i < len(respuestas):
    if i > 0:
        salida = salida + " "
    salida = salida + respuestas[i]
    i = i + 1
print(salida)
