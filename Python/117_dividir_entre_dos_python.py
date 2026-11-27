n = int(input())
cociente = 0
resto = 0

while n > 0:
    n = n - 1
    if resto == 1:
        resto = 0
        cociente = cociente + 1
    else:
        resto = 1

print(cociente, resto)
