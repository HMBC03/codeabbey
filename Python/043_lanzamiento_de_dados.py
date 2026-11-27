def lanzar_dado(numero):
    numero = float(numero)
    numero = numero * 6
    numero = int(numero)
    numero = numero + 1
    return numero


n = int(input())
i = 0
while i < n:
    texto = input()
    numero = lanzar_dado(texto)
    print(numero, ' ')
    i = i + 1
