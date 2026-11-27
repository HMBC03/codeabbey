def pasos_collatz(num):
    contador = 0
    continuar = True
    while continuar:
        contador = contador + 1
        if num % 2 == 0:
            num = num / 2
        else:
            num = 3 * num + 1
        if num == 1:
            continuar = False
    return contador


n = int(input())
numeros = input().split()

i = 0
while i < len(numeros):
    contador = pasos_collatz(int(numeros[i]))
    print(contador, " ")
    i = i + 1
